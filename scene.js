import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';

function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
function block(w, h, d, r, bevel) {
  const g = new THREE.ExtrudeGeometry(roundedRectShape(w, h, r), {
    depth: d - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 8
  });
  g.translate(0, 0, -(d - bevel * 2) / 2);
  return g;
}


// ---------- ملفات المقاطع (للزجاجات الدائرية) ----------
const sphereProfile = () => { const p = [[0, -1.2]]; for (let i = 1; i <= 14; i++) { const t = (i / 14) * 2.5; p.push([Math.sin(t) * 1.2, -Math.cos(t) * 1.2]); } return p; };
const PROF = {
  oval:   { pts: [[0, -1.2], [0.7, -1.15], [1.0, -0.5], [1.0, 0.3], [0.7, 1.0], [0.45, 1.2]], seg: 48 },
  sphere: { pts: sphereProfile(), seg: 48 },
  flask:  { pts: [[0, -1.3], [1.1, -1.3], [1.15, -1.0], [0.9, 0.3], [0.55, 1.0], [0.4, 1.2]], seg: 48 },
  trap:   { pts: [[0, -1.3], [1.15, -1.3], [1.2, -1.15], [0.95, 0.4], [0.6, 1.0], [0.4, 1.2]], seg: 48 },
  round:  { pts: [[0, -1.3], [0.95, -1.3], [1.0, -1.2], [1.0, 0.9], [0.9, 1.15], [0.45, 1.25]], seg: 48 },
  pebble: { pts: [[0, -1.2], [0.9, -1.15], [1.25, -0.4], [1.2, 0.3], [0.8, 0.95], [0.45, 1.15]], seg: 48 },
  torsoF: { pts: [[0, -1.5], [0.95, -1.45], [1.05, -1.0], [0.8, -0.3], [0.68, 0.0], [0.95, 0.55], [0.8, 1.0], [0.38, 1.3]], seg: 40 },
  torsoM: { pts: [[0, -1.5], [0.8, -1.45], [0.88, -1.0], [0.72, -0.2], [0.68, 0.1], [1.0, 0.6], [0.95, 1.0], [0.42, 1.3]], seg: 40 }
};
function roundBox(w, h, d, r, bevel) { return block(w, h, d, Math.min(r, w / 2 - 0.02, h / 2 - 0.02), bevel); }

function makeCap(c, metal) {
  const g = new THREE.Group(); const w = c.w || 0.46, h = c.h || 0.95, d = c.d || w;
  let mesh, height = h;
  switch (c.style) {
    case 'box': mesh = new THREE.Mesh(roundBox(w * 2, h, d * 2, 0.08, 0.04), metal); break;
    case 'sphere': mesh = new THREE.Mesh(new THREE.SphereGeometry(w, 32, 24), metal); height = w * 2; break;
    case 'cone': mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, w, h, 32), metal); break;
    case 'pyramid': mesh = new THREE.Mesh(new THREE.ConeGeometry(w, h, 4), metal); mesh.rotation.y = Math.PI / 4; break;
    case 'dome': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(w, w, h * 0.35, 40), metal); base.position.y = -h * 0.325;
      const top = new THREE.Mesh(new THREE.SphereGeometry(w, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), metal); top.position.y = -h * 0.15; top.scale.y = (h * 0.65) / w;
      g.add(base, top); height = h; break; }
    case 'swoosh': {
      const glassy = new THREE.MeshPhysicalMaterial({ color: c.color || 0xf4e6ea, roughness: 0.05, transparent: true, opacity: 0.75, clearcoat: 1, envMapIntensity: 2 });
      mesh = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.13, 16, 40, Math.PI * 1.6), glassy); mesh.rotation.z = -0.6; height = 1.2; break; }
    default: mesh = new THREE.Mesh(new THREE.CylinderGeometry(w, w, h, 48), metal);
  }
  if (mesh) g.add(mesh);
  return { group: g, h: height };
}

export function buildBottle(look) {
  const metal = new THREE.MeshStandardMaterial({ color: look.metal || '#d9bf8c', metalness: 1, roughness: look.rough ?? 0.22, envMapIntensity: 1.8 });
  const capMat = look.capColor ? new THREE.MeshStandardMaterial({ color: look.capColor, metalness: look.capMetal ?? 0.7, roughness: 0.18, envMapIntensity: 1.6 }) : metal;
  const glass = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(look.glass || '#cdb98f'), metalness: 0, roughness: 0.03, transparent: true,
    opacity: look.glassOp ?? 0.16, envMapIntensity: 0.7, clearcoat: 1, clearcoatRoughness: 0.03, depthWrite: false, side: THREE.DoubleSide });
  const lc = new THREE.Color(look.liquid || '#b35f12');
  const liquidMat = new THREE.MeshPhysicalMaterial({ color: lc, metalness: 0.1, roughness: 0.2, transparent: true, opacity: 0.95,
    emissive: lc.clone().multiplyScalar(0.35), emissiveIntensity: 0.9, envMapIntensity: 0.5 });
  const inner = new THREE.Group();
  const B = look.body; const fill = look.fill ?? 0.78;
  let top, bodyW = 1.8, bodyH, bodyD = 1;
  const bodyMat = look.solid ? metal : glass;
  if (B.type === 'box') {
    const [w, h, d, r, b = 0.07] = B.dims; bodyW = w; bodyH = h; bodyD = d;
    inner.add(new THREE.Mesh(roundBox(w, h, d, r, b), bodyMat));
    if (!look.solid) {
      const liq = new THREE.Mesh(roundBox(w * 0.84, h * fill, d * 0.72, r * 0.8, b * 0.7), liquidMat);
      liq.position.y = -h / 2 + 0.07 * h + (h * fill) / 2; inner.add(liq);
    }
    top = h / 2 + b;
    if (look.thickBase) { const tb = new THREE.Mesh(roundBox(w * 0.98, h * 0.14, d * 0.98, 0.02, 0.02), glass.clone()); tb.material.opacity = 0.45; tb.position.y = -h / 2 + h * 0.07; inner.add(tb); }
  } else {
    const L = PROF[B.prof];
    const pts = L.pts.map(([r, y]) => new THREE.Vector2(r, y));
    const body = new THREE.Mesh(new THREE.LatheGeometry(pts, L.seg), bodyMat);
    const ys = L.pts.map(p => p[1]); const minY = Math.min(...ys), maxY = Math.max(...ys);
    const level = minY + fill * (maxY - minY);
    const lp = []; let lastR = 0;
    L.pts.forEach(([r, y]) => { if (y <= level) { lp.push(new THREE.Vector2(r * 0.84, y + (y === minY ? 0.1 : 0))); lastR = r * 0.84; } });
    lp.push(new THREE.Vector2(lastR, level)); lp.push(new THREE.Vector2(0, level));
    const liq = new THREE.Mesh(new THREE.LatheGeometry(lp, L.seg), liquidMat);
    if (B.zs) { body.scale.z = B.zs; liq.scale.z = B.zs; }
    inner.add(body); if (!look.solid) inner.add(liq);
    top = maxY; bodyH = maxY - minY; bodyW = 2.1; bodyD = 2 * (B.zs || 1);
  }
  const capSpec = look.cap || { style: 'cylinder' };
  const neckR = Math.min(0.3, (capSpec.w || 0.46) * 0.6);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(neckR * 0.9, neckR, 0.3, 32), metal);
  neck.position.y = top + 0.1;
  const cap = makeCap(capSpec, capMat);
  const capBaseY = top + 0.25 + cap.h / 2 - 0.02;
  cap.group.position.y = capBaseY;
  inner.add(neck, cap.group);

  // إضافات تفصيلية (من غير أي شعارات)
  (look.extra || []).forEach(x => {
    if (x === 'heel') {
      const heel = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.04, 1.1, 16), metal);
      heel.position.set(0, -bodyH / 2 - 0.4, -bodyD * 0.3);
      const toe = new THREE.Mesh(roundBox(bodyW * 0.8, 0.3, bodyD * 0.6, 0.1, 0.05), metal); toe.position.set(0, -bodyH / 2 - 0.05, bodyD * 0.15);
      inner.add(heel, toe);
    } else if (x === 'framed') {
      [1, -1].forEach(sg => { const f = new THREE.Mesh(roundBox(bodyW + 0.08, bodyH * 0.14, bodyD + 0.08, 0.1, 0.03), metal); f.position.y = sg * (bodyH / 2 - bodyH * 0.07); inner.add(f); });
    } else if (x === 'band') {
      const f = new THREE.Mesh(roundBox(bodyW + 0.05, 0.14, bodyD + 0.05, 0.03, 0.02), metal); f.position.y = bodyH * 0.15; inner.add(f);
    } else if (x === 'tassel') {
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2;
        const t = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.03, 1.2, 6), new THREE.MeshStandardMaterial({ color: '#f1b8cc', roughness: 0.5 }));
        t.position.set(Math.cos(a) * 0.3, top - 0.4, Math.sin(a) * 0.3); t.rotation.set(Math.sin(a) * 0.15, 0, -Math.cos(a) * 0.15); inner.add(t);
      }
    } else if (x === 'studs') {
      for (let i = 0; i < 6; i++) { const st = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.16, 4), metal); st.position.set((i % 3 - 1) * 0.5, top - 0.25 - Math.floor(i / 3) * 0.4, bodyD / 2 + 0.05); st.rotation.x = Math.PI / 2; inner.add(st); }
    }
  });

  const box = new THREE.Box3().setFromObject(inner);
  const height = box.max.y - box.min.y;
  const norm = 3.6 / height;
  const cy = (box.max.y + box.min.y) / 2;
  inner.position.y = -cy;
  const holder = new THREE.Group(); holder.add(inner); holder.scale.setScalar(norm);
  return { holder, cap: cap.group, capBaseY, norm, neckY: (top + 0.25 - cy) * norm, liquidMat };
}

// صور مصغرة لكروت المنتجات (بتتعمل من نفس الزجاجات 3D)
export function createThumbs({ lowPower }) {
  let r, scene, cam, cache = {};
  try {
    const cv = document.createElement('canvas');
    r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true });
  } catch (e) { return null; }
  const W = lowPower ? 240 : 360, H = lowPower ? 300 : 450;
  r.setSize(W, H, false); r.setPixelRatio(1);
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.1;
  scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture;
  cam = new THREE.PerspectiveCamera(35, W / H, 0.1, 50); cam.position.set(0, 0.1, 7.3);
  scene.add(new THREE.AmbientLight(0xffffff, 0.2));
  const k = new THREE.PointLight(0xffe2ad, 70, 40); k.position.set(4, 3, 5);
  const a = new THREE.PointLight(0xc27a2c, 45, 40); a.position.set(-4, -1, 3);
  const rim = new THREE.PointLight(0xffffff, 30, 40); rim.position.set(0, 4, -4);
  scene.add(k, a, rim);
  return function thumb(look) {
    if (cache[look.id]) return cache[look.id];
    const b = buildBottle(look);
    const g = new THREE.Group(); g.add(b.holder); g.rotation.y = 0.55; g.rotation.x = 0.04;
    scene.add(g); r.render(scene, cam);
    const url = r.domElement.toDataURL('image/png');
    scene.remove(g);
    b.holder.traverse(o => { if (o.geometry) o.geometry.dispose(); });
    cache[look.id] = url; return url;
  };
}

export function createScene(canvas, { reduceMotion, lowPower }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowPower, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return null; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, lowPower ? 1.25 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
  camera.position.set(0, 0.2, 12);

  scene.add(new THREE.AmbientLight(0xffffff, 0.15));
  const keyLight = new THREE.PointLight(0xffe2ad, 60, 40); keyLight.position.set(4, 3, 5);
  const amberLight = new THREE.PointLight(0xc27a2c, 45, 40); amberLight.position.set(-4, -1, 3);
  const rimLight = new THREE.PointLight(0xffffff, 30, 40); rimLight.position.set(0, 4, -4);
  scene.add(keyLight, amberLight, rimLight);

  // الحالة اللي بيتحكم فيها السكرول والصفحات
  const state = { show: 1, scale: 0.85, x: 0, y: -1.2, cap: 0, drop: 0, layer: 0, spinExtra: 0, pOpacity: 0.85, mouse: true };
  let viewerEl = null, yawDrag = 0, yawVel = 0, zoom = 1;

  const rig = new THREE.Group();
  const fx = new THREE.Group();
  rig.add(fx);
  scene.add(rig);

  // قطرات
  const dropMat = new THREE.MeshStandardMaterial({ color: 0xd9942f, emissive: 0x6a3a08, emissiveIntensity: 1, metalness: 0.3, roughness: 0.2 });
  const drops = [];
  for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), dropMat); m.scale.y = 1.5; m.visible = false; fx.add(m); drops.push(m); }
  // طبقات المكونات
  const ringCols = [0xf0dca8, 0xd98aa0, 0xc27a2c];
  const rings = ringCols.map((c, k) => {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.6, metalness: 0.4, roughness: 0.3 });
    const n = lowPower ? 10 : 18;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.07 + (i % 3) * 0.02, 12, 10), mat);
      m.position.set(Math.cos(a), 0, Math.sin(a)); g.add(m);
    }
    g.position.y = (1 - k) * 1.0; g.visible = false; fx.add(g); return g;
  });

  // الذرات
  const count = lowPower ? 220 : 650;
  const pos = new Float32Array(count * 3), speed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 18; pos[i * 3 + 1] = (Math.random() - 0.5) * 11; pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
    speed[i] = 0.1 + Math.random() * 0.35;
  }
  const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const sp = document.createElement('canvas'); sp.width = sp.height = 64;
  const sc = sp.getContext('2d'); const gr = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,240,205,1)'); gr.addColorStop(0.3, 'rgba(230,190,120,0.55)'); gr.addColorStop(1, 'rgba(230,190,120,0)');
  sc.fillStyle = gr; sc.fillRect(0, 0, 64, 64);
  const pMat = new THREE.PointsMaterial({ map: new THREE.CanvasTexture(sp), size: 0.16, transparent: true, opacity: 0.85,
    depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffd9a0 });
  scene.add(new THREE.Points(pGeo, pMat));

  // البقاء على الزجاجات (بتتبني أول مرة بس)
  const cache = {}; let current = null;
  function setBottle(sp) {
    const id = sp.id;
    if (!cache[id]) cache[id] = buildBottle(sp);
    if (current) rig.remove(current.holder);
    current = cache[id]; current.id = id;
    rig.add(current.holder);
    fx.children.forEach(() => {});
  }
  setBottle({ id: 'hero', body: { type: 'box', dims: [1.9, 2.5, 1.3, 0.22] }, glass: '#cdb98f', glassOp: 0.16, liquid: '#b35f12', metal: '#d9bf8c', cap: { style: 'cylinder' } });

  function size() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w / h < 0.8 ? 15 : 12;
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', size); size();

  const target = { x: 0, y: 0 }, m = { x: 0, y: 0 };
  addEventListener('pointermove', e => { target.x = (e.clientX / innerWidth - 0.5) * 2; target.y = (e.clientY / innerHeight - 0.5) * 2; });

  let running = true, last = performance.now(), t = 0, spin = 0.4;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const visH = () => 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360);

  function frame() {
    if (!running) return;
    requestAnimationFrame(frame);
    const now = performance.now(); const dt = Math.min((now - last) / 1000, 0.05); last = now; t += dt;

    if (!reduceMotion) spin += dt * 0.35; else spin = 0.5;
    if (!viewerEl) { yawVel *= 0.9; } else if (!reduceMotion) { yawDrag += yawVel; yawVel *= 0.92; }
    m.x += (target.x - m.x) * 0.05; m.y += (target.y - m.y) * 0.05;

    let x = state.x, y = state.y, s = state.scale;
    if (viewerEl) {
      const r = viewerEl.getBoundingClientRect();
      const vh = visH(), vw = vh * camera.aspect;
      x = ((r.left + r.width / 2) / innerWidth - 0.5) * vw;
      y = -((r.top + r.height / 2) / innerHeight - 0.5) * vh;
      s = (0.72 * r.height / innerHeight * vh / 3.6) * zoom;
    }
    const vis = state.show > 0.01;
    rig.visible = vis;
    if (vis) {
      rig.scale.setScalar(Math.max(s * state.show, 0.001));
      rig.position.set(x, y + (reduceMotion ? 0 : Math.sin(t * 0.9) * 0.1), 0);
      rig.rotation.y = spin + yawDrag + state.spinExtra * Math.PI * 2 + (state.mouse && !viewerEl ? m.x * 0.5 : 0);
      rig.rotation.x = state.mouse && !viewerEl ? m.y * 0.2 : 0;

      const c = current;
      c.cap.position.y = c.capBaseY + (state.cap * 1.8) / c.norm;
      c.cap.rotation.z = state.cap * 0.5;
      const neck = c.neckY;
      drops.forEach((d, i) => {
        const p = clamp(state.drop * 1.7 - i * 0.14, 0, 1);
        d.visible = p > 0 && p < 1;
        d.position.set((i - 2) * 0.1 * p, neck + 0.3 - p * (neck + 2.2), 0.05 * (i % 2 ? 1 : -1));
        d.scale.setScalar(0.6 + p * 0.5); d.scale.y *= 1.5;
      });
      rings.forEach((g, k) => {
        const p = clamp(state.layer * 3 - k, 0, 1);
        g.visible = p > 0.01;
        g.scale.setScalar(Math.max(p * (1.7 + k * 0.35), 0.001));
        g.rotation.y = t * (0.5 + k * 0.2) * (k % 2 ? -1 : 1);
        g.rotation.z = (k - 1) * 0.12;
      });
    }
    if (!reduceMotion) {
      keyLight.position.x = Math.cos(t * 0.6) * 5; keyLight.position.z = 4 + Math.sin(t * 0.6) * 2;
      amberLight.intensity = 40 + Math.sin(t * 1.3) * 15;
      const p = pGeo.attributes.position.array;
      for (let i = 0; i < count; i++) {
        p[i * 3 + 1] += speed[i] * dt; p[i * 3] += Math.sin(t * 0.5 + i) * 0.002;
        if (p[i * 3 + 1] > 5.5) p[i * 3 + 1] = -5.5;
      }
      pGeo.attributes.position.needsUpdate = true;
    }
    pMat.opacity += (state.pOpacity - pMat.opacity) * 0.05;
    renderer.render(scene, camera);
  }
  frame();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) running = false; else if (!running) { running = true; last = performance.now(); frame(); }
  });

  return {
    state, setBottle,
    setViewer(el) { viewerEl = el; yawDrag = 0; yawVel = 0; zoom = 1; },
    drag(dx) { yawVel = dx * 0.01; yawDrag += dx * 0.01; },
    setZoom(z) { zoom = clamp(z, 0.6, 1.6); return zoom; },
    getZoom: () => zoom,
    reset() { yawDrag = 0; yawVel = 0; zoom = 1; }
  };
}
