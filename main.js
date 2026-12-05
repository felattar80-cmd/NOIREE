import { createScene, createThumbs } from './scene.js';
import { PRODUCTS, FEATURED, HERO_LOOK, COUPONS, SHIPPING, TIERS } from './products.js';
import Lenis from './vendor/lenis.mjs';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = innerWidth < 700 || /Mobi|Android/i.test(navigator.userAgent);
const lowPower = isMobile || (navigator.hardwareConcurrency || 8) <= 4;
const narrow = () => innerWidth < 820;
const egp = n => Math.round(n).toLocaleString('en-US') + ' ج.م';
const GENDER = { men: 'رجالي', women: 'نسائي', unisex: 'يونيسكس' };
const sizesOf = p => p.sizes || [];
const minPrice = p => (sizesOf(p).length ? Math.min(...sizesOf(p).map(z => z.price)) : null);
const priceLabel = p => { const m = minPrice(p); return m == null ? 'السعر قريباً' : (sizesOf(p).length > 1 ? 'من ' : '') + egp(m); };
const badge = p => `<span class="tier-badge t-${p.tier}">${TIERS[p.tier].en}</span>`;
const hasPrices = PRODUCTS.some(p => minPrice(p) != null);

// صور المنتجات: لو images/<id>.jpg موجودة بتظهر، وإلا بنعرض زجاجة 3D
const imgCache = {};
const hasImg = id => imgCache[id] || (imgCache[id] = new Promise(res => { const i = new Image(); i.onload = () => res(true); i.onerror = () => res(false); i.src = `images/${id}.jpg`; }));
let thumbFn = null, thumbTried = false;
function thumbOf(p) { if (!thumbTried) { thumbTried = true; thumbFn = createThumbs({ lowPower }); } return thumbFn ? thumbFn({ id: p.id, ...p.look }) : null; }
function fillThumbs(root = document) {
  $$('.thumb-slot:not([data-done])', root).forEach((el, n) => {
    el.dataset.done = '1';
    const p = byId(el.dataset.id);
    hasImg(p.id).then(ok => {
      if (ok) { el.innerHTML = `<img class="photo" src="images/${p.id}.jpg" alt="${p.brand} ${p.name}" loading="lazy" />`; return; }
      setTimeout(() => {
        let url = null; try { url = thumbOf(p); } catch (e) { url = null; }
        el.innerHTML = url ? `<img class="thumb" src="${url}" alt="${p.brand} ${p.name}" />` : '<div class="thumb-fallback"></div>';
      }, n * 25);
    });
  });
}
const byId = id => PRODUCTS.find(p => p.id === id);

// ---------- المشهد ----------
const scene = createScene($('#scene'), { reduceMotion, lowPower });
if (!scene) document.body.classList.add('no-webgl');
else requestAnimationFrame(() => $('#scene').classList.add('ready'));
const S = scene ? scene.state : {};
const hasGSAP = typeof gsap !== 'undefined';
if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

// ---------- سكرول ناعم ----------
let lenis = null;
if (!reduceMotion && hasGSAP) {
  lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
const toTop = () => { if (lenis) lenis.scrollTo(0, { immediate: true }); else scrollTo(0, 0); };
const scrollToEl = el => { if (lenis) lenis.scrollTo(el, { offset: -60 }); else el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); };

// ---------- السلة ----------
let cart = [];
try { cart = JSON.parse(localStorage.getItem('noire_cart2') || '[]'); } catch (e) { cart = []; }
let coupon = '';
const saveCart = () => { try { localStorage.setItem('noire_cart2', JSON.stringify(cart)); } catch (e) {} updateBadge(); };
const cartCount = () => cart.reduce((a, i) => a + i.qty, 0);
function updateBadge() { const b = $('#bag-count'); if (b) { b.textContent = cartCount(); b.classList.toggle('on', cartCount() > 0); } }
function addToCart(item) {
  const found = cart.find(i => i.key === item.key);
  if (found) found.qty += item.qty; else cart.push(item);
  saveCart(); toast(item.name + ' اتضاف للشنطة');
}
const subtotal = () => cart.reduce((a, i) => a + i.price * i.qty, 0);
const discount = () => subtotal() * (COUPONS[coupon] || 0);
const shipping = () => (cart.length === 0 || (SHIPPING.freeOver && subtotal() - discount() >= SHIPPING.freeOver) ? 0 : SHIPPING.fee);
const total = () => subtotal() - discount() + shipping();

function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toast.id); toast.id = setTimeout(() => t.classList.remove('on'), 2200);
}

// ---------- مكونات HTML ----------
const card = p => `
  <article class="card" data-reveal>
    ${badge(p)}
    <a class="card-link" href="#/product/${p.id}" aria-label="${p.brand} ${p.name}"><div class="thumb-slot" data-id="${p.id}" style="--glow:${p.look.liquid || '#b35f12'}"></div></a>
    <p class="fam">${p.brand}</p>
    <h4>${p.name}</h4><p class="note">${p.character}</p>
    <p class="price${minPrice(p) == null ? ' soon' : ''}">${priceLabel(p)}</p>
    <div class="scent-tip">${p.notes.join(' · ')}</div>
    <button class="quick" type="button" data-qv="${p.id}">Quick View</button>
  </article>`;
const tierTile = k => `<a class="tile tier t-${k}" href="#/collection/${k}" data-reveal><p class="eyebrow">${TIERS[k].en}</p><h3>${TIERS[k].ar}</h3><p class="body sm">${TIERS[k].desc}</p><span class="link">شوفي المجموعة ←</span></a>`;

// ---------- الصفحات ----------
const views = {};

views.home = () => `
  <section id="hero" class="panel">
    <div class="hero-text">
      <p class="eyebrow">Maison de Parfum</p>
      <h2 class="display">Every Scent<br />Has a Story</h2>
      <p class="ar">كل عطر له حكاية</p>
    </div>
    <div class="hero-bottom">
      <a class="btn" href="#/collection">Shop Collection</a>
      <span class="scroll-cue">Scroll</span>
    </div>
  </section>

  <section id="brand" class="panel side">
    <div class="text-block" data-reveal>
      <p class="eyebrow">01 — The House</p>
      <h3>تشكيلة عطور، وحكاية لكل عطر</h3>
      <p class="body">في NOIRÉ عطور نسائية ورجالية ويونيسكس. أسود فحمي، ذهب شامبين، وعنبر دافي، وكل زجاجة وراها حكاية.</p>
      <p class="body en">A dark luxury perfume world, each bottle with a story.</p>
    </div>
  </section>

  <section id="story">
    <div class="story-stage">
      <div class="story-caps">
        <div class="cap" data-cap="0"><p class="eyebrow">Chapter I</p><h3>Open The Story</h3><p class="body">الغطا بيتفتح، والحكاية تبدأ.</p></div>
        <div class="cap" data-cap="1"><p class="eyebrow">Chapter II</p><h3>The First Drops</h3><p class="body">أول قطرات بتنزل بالدهب والعنبر.</p></div>
        <div class="cap" data-cap="2"><p class="eyebrow">Chapter III</p><h3>Layers Of Scent</h3>
          <ul class="notes"><li><b>Top</b> أول انطباع</li><li><b>Heart</b> قلب العطر</li><li><b>Base</b> الأثر اللي بيفضل</li></ul></div>
      </div>
      <div class="progress"><i id="story-bar"></i></div>
    </div>
  </section>

  <section id="bestsellers" class="block">
    <div class="head" data-reveal><p class="eyebrow">02 — Featured</p><h3>عطور مختارة</h3></div>
    <div class="cards">${FEATURED.map(id => card(byId(id))).join('')}</div>
  </section>

  <section id="tiers" class="block">
    <div class="head" data-reveal><p class="eyebrow">03 — Collections</p><h3>اختاري مجموعتك</h3></div>
    <div class="tiers">${Object.keys(TIERS).map(tierTile).join('')}</div>
  </section>

  <section id="collection-teaser" class="block center">
    <div class="head" data-reveal><p class="eyebrow">04 — Discover</p><h3>اكتشفي كل العطور</h3>
      <p class="body">${PRODUCTS.length} عطر نسائي ورجالي ويونيسكس.</p></div>
    <ul class="chips" data-reveal>${PRODUCTS.map(p => `<li><a href="#/product/${p.id}">${p.name}</a></li>`).join('')}</ul>
    <a class="btn" href="#/collection">Shop Collection</a>
  </section>

  <section class="block duo">
    <a class="tile" href="#/discover" data-reveal><p class="eyebrow">Discover Your Scent</p><h3>اختاري العطر المناسب لشخصيتك</h3><span class="link">ابدأ الاختبار ←</span></a>
    <a class="tile" href="#/gifts" data-reveal><p class="eyebrow">Gift Collection</p><h3>هدايا بتفضل في الذاكرة</h3><span class="link">جهزي هديتك ←</span></a>
  </section>`;

const tokens = p => p.character.split(/[،\s]+/).filter(Boolean).map(w => (w.length > 3 && w.startsWith('و') ? w.slice(1) : w));
const topList = (fn, min = 3) => { const m = {}; PRODUCTS.forEach(p => fn(p).forEach(t => { m[t] = (m[t] || 0) + 1; })); return Object.entries(m).filter(([, c]) => c >= min).sort((a, b) => b[1] - a[1]).map(([t]) => t); };
const pillRow = (id, label, items) => `<div class="f-row" id="${id}"><span class="f-label">${label}</span><button type="button" class="pill on" data-v="all">الكل</button>${items.map(([v, l]) => `<button type="button" class="pill" data-v="${v}">${l}</button>`).join('')}</div>`;

views.collection = pre => {
  const brands = [...new Set(PRODUCTS.map(p => p.brand))].sort();
  const maxP = hasPrices ? Math.max(...PRODUCTS.map(p => Math.max(...sizesOf(p).map(z => z.price), 0))) : 0;
  return `
  <section class="block page-head"><p class="eyebrow">Collection</p><h2>مجموعة العطور</h2></section>
  <section class="block filters">
    ${pillRow('f-gender', 'النوع', [['women', 'نسائي'], ['men', 'رجالي'], ['unisex', 'يونيسكس']])}
    ${pillRow('f-tier', 'المجموعة', Object.keys(TIERS).map(k => [k, `${TIERS[k].ar} · ${TIERS[k].en}`]))}
    ${pillRow('f-char', 'الطابع', topList(tokens).map(t => [t, t]))}
    ${pillRow('f-note', 'النوتة', topList(p => p.notes).map(t => [t, t]))}
    <div class="f-row f-range">
      <select id="f-brand" aria-label="الماركة"><option value="all">كل الماركات</option>${brands.map(b => `<option>${b}</option>`).join('')}</select>
      <select id="f-sort" aria-label="ترتيب"><option value="def">الترتيب</option>${hasPrices ? '<option value="asc">السعر: الأقل</option><option value="desc">السعر: الأعلى</option>' : ''}<option value="az">الاسم</option></select>
      ${hasPrices ? `<label for="f-price">السعر لحد <b id="f-price-v">${egp(maxP)}</b></label><input id="f-price" type="range" min="0" max="${maxP}" step="50" value="${maxP}" />` : ''}
      <span class="count" id="f-count"></span>
    </div>
  </section>
  <section class="block"><div class="cards grid" id="grid"></div><p class="empty" id="empty" hidden>مفيش عطور بالفلاتر دي. جربي تغيري الاختيارات.</p></section>`;
};

views.product = id => {
  const p = byId(id); if (!p) return views.collection();
  const sz = sizesOf(p);
  return `
  <section class="product" style="--liquid:${p.look.liquid || '#b35f12'}">
    <div class="viewer-wrap">
      <div class="viewer" id="viewer" aria-label="زجاجة ${p.name}"></div>
      <div class="viewer-ctrl">
        <button type="button" id="z-out" aria-label="تصغير">−</button>
        <input id="z-range" type="range" min="0.6" max="1.6" step="0.05" value="1" aria-label="تكبير وتصغير" />
        <button type="button" id="z-in" aria-label="تكبير">+</button>
        <button type="button" id="z-reset">Reset</button>
      </div>
      <p class="hint" id="hint">اسحبي الزجاجة بصباعك أو الماوس عشان تلفيها</p>
    </div>
    <div class="info">
      ${badge(p)}
      <p class="eyebrow">${p.brand} · ${GENDER[p.gender]}</p>
      <h2>${p.name}</h2>
      <p class="ar-sub">${p.character}</p>
      <p class="label">النوتات</p>
      <ul class="notes inline">${p.notes.map(n => `<li>${n}</li>`).join('')}</ul>
      <p class="label">الحجم</p>
      <div class="f-row" id="sizes">${sz.length ? sz.map((z, i) => `<button type="button" class="pill${i ? '' : ' on'}" data-i="${i}">${z.ml} ml</button>`).join('') : '<span class="soon">الأحجام قريباً</span>'}</div>
      <p class="big-price${sz.length ? '' : ' soon'}" id="p-price">${sz.length ? egp(sz[0].price) : 'السعر قريباً'}</p>
      <div class="buy">
        <div class="qty"><button type="button" id="q-minus" aria-label="أقل">−</button><span id="q-val">1</span><button type="button" id="q-plus" aria-label="أكتر">+</button></div>
        <button type="button" class="btn solid" id="add" ${sz.length ? '' : 'disabled'}>${sz.length ? 'ADD TO BAG' : 'السعر قريباً'}</button>
      </div>
    </div>
  </section>
  <section class="block"><div class="head"><h3>ممكن يعجبك كمان</h3></div>
    <div class="cards">${PRODUCTS.filter(o => o.id !== p.id && (o.tier === p.tier || o.gender === p.gender)).slice(0, 4).map(card).join('')}</div></section>`;
};

const QUIZ = [
  { q: 'العطر لمين؟', key: 'gender', a: [['women', 'ليا (نسائي)'], ['men', 'رجالي'], ['all', 'أي حاجة']] },
  { q: 'أنهي طابع بتحبيه؟', a: [['حلو', 'حلو وكريمي', ['حلو', 'سكري', 'كريمي']], ['منعش', 'منعش', ['منعش']], ['فخم', 'فخم وأنيق', ['فخم', 'فاخر', 'أنيق', 'راق']], ['دافئ', 'دافئ وشرقي', ['دافئ', 'شرقي']], ['جريء', 'جريء ومميز', ['جريء', 'مميز', 'قوي']]] },
  { q: 'أنهي نوتة بتشدك؟', a: [['v', 'فانيليا وحلويات', ['الفانيليا', 'البرالين', 'التونكا', 'الكراميل', 'العسل', 'السكر']], ['f', 'زهور', ['الياسمين', 'الورد', 'زهر البرتقال', 'الإيريس', 'اللافندر']], ['a', 'عنبر وتوابل', ['العنبر', 'القرفة', 'الزعفران', 'الهيل', 'الفلفل', 'التبغ']], ['fr', 'فواكه وحمضيات', ['الفواكه', 'التفاح', 'الكمثرى', 'البرغموت', 'الكشمش']], ['w', 'مسك وأخشاب', ['المسك', 'الأخشاب', 'خشب', 'الجلد', 'الباتشولي']]] }
];
views.discover = () => `
  <section class="block quiz-wrap">
    <p class="eyebrow">Discover Your Scent</p><h2>اكتشفي رائحتك</h2>
    <div class="quiz" id="quiz"></div>
  </section>`;

const WRAPS = ['شريطة دهبي', 'حرير عاجي', 'أسود مطفي'];
views.gifts = () => `
  <section class="block page-head"><p class="eyebrow">Gift Collection</p><h2>الهدايا</h2>
    <p class="body">اختاري العطر، التغليف، وكتبي كلمتك على كارت الإهداء.</p></section>
  <section class="block"><div class="gift-builder card" id="gift">
    <div class="box"><i class="lid"></i><i class="ribbon"></i></div>
    <label class="lbl">العطر<select id="g-perfume">${PRODUCTS.map(p => `<option value="${p.id}">${p.brand} - ${p.name}</option>`).join('')}</select></label>
    <label class="lbl" id="g-size-wrap" hidden>الحجم<select id="g-size"></select></label>
    <label class="lbl">التغليف<select id="g-wrap">${WRAPS.map(w => `<option>${w}</option>`).join('')}</select></label>
    <label class="lbl">كارت الإهداء<textarea id="g-msg" rows="2" maxlength="80" placeholder="اكتبي كلمتك هنا"></textarea></label>
    <p class="price" id="g-price"></p>
    <button type="button" class="btn solid" id="g-add">ADD TO BAG</button>
  </div></section>`;

views.story = () => `
  <section class="block page-head"><p class="eyebrow">Our Story</p><h2>حكاية NOIRÉ</h2></section>
  <section class="block story-page">
    <div class="chapter" data-reveal><p class="eyebrow">البداية</p><h3>عطر لكل حكاية</h3>
      <p class="body">بدأت NOIRÉ بفكرة بسيطة: عالم عطور بتصميم فاخر، وكل عطر ليه حكايته. اخترنا الأسود الفحمي عشان الريحة هي اللي تتكلم، والدهب الشامبين عشان كل لحظة تلمع.</p></div>
    <div class="chapter" data-reveal><p class="eyebrow">الفلسفة</p><h3>الريحة ذاكرة</h3>
      <p class="body">بنؤمن إن العطر بيتحول لذكرى. عشان كده بنعرض لكل عطر نوتاته وطابعه، عشان تختاري اللي يشبهك.</p></div>
    <div class="chapter" data-reveal><p class="eyebrow">الهوية</p><h3>أسود وذهب وعنبر</h3>
      <p class="body">أسود فحمي، ذهبي شامبين، عاجي كريمي، ولمسات عنبرية. تجربة بتبهرك قبل ما تشوفي أول عطر.</p></div>
    <a class="btn" href="#/collection">Explore Collection</a>
  </section>`;

views.cart = () => {
  if (!cart.length) return `<section class="block page-head center"><h2>شنطتك فاضية</h2><p class="body">ابدأي بإضافة عطر.</p><a class="btn" href="#/collection">Shop Collection</a></section>`;
  return `
  <section class="block page-head"><p class="eyebrow">Your Bag</p><h2>السلة</h2></section>
  <section class="block cart-grid">
    <div class="lines">${cart.map((i, n) => `
      <div class="line"><div class="l-info"><h4>${i.name}</h4><p class="note">${i.meta}</p></div>
        <div class="qty"><button type="button" data-q="${n}" data-d="-1" aria-label="أقل">−</button><span>${i.qty}</span><button type="button" data-q="${n}" data-d="1" aria-label="أكتر">+</button></div>
        <p class="price">${egp(i.price * i.qty)}</p><button type="button" class="rm" data-rm="${n}" aria-label="حذف">✕</button></div>`).join('')}</div>
    ${summaryHTML(true)}
  </section>`;
};
const hasCoupons = Object.keys(COUPONS).length > 0;
function summaryHTML(withBtn) {
  return `<aside class="summary">
    ${hasCoupons ? `<div class="coupon"><input id="coupon" placeholder="كود الخصم" value="${coupon}" autocomplete="off" /><button type="button" id="apply" class="pill">تطبيق</button></div>` : ''}
    <dl><dt>المجموع</dt><dd>${egp(subtotal())}</dd>
    ${discount() ? `<dt>خصم (${coupon})</dt><dd>- ${egp(discount())}</dd>` : ''}
    <dt>الشحن</dt><dd>${shipping() ? egp(shipping()) : 'مجاني'}</dd>
    <dt class="tot">الإجمالي</dt><dd class="tot">${egp(total())}</dd></dl>
    ${withBtn ? '<a class="btn solid" href="#/checkout">CHECKOUT</a>' : ''}
  </aside>`;
}

views.checkout = () => {
  if (!cart.length) return views.cart();
  return `
  <section class="block page-head"><p class="eyebrow">Checkout</p><h2>أكملي طلبك</h2><p class="fine">نسخة استعراضية: مفيش دفع حقيقي ولا بيانات بتتبعت لأي مكان.</p></section>
  <section class="block cart-grid">
    <form id="co" class="form">
      <h4>بيانات العميل</h4>
      <input required name="name" placeholder="الاسم بالكامل" autocomplete="name" />
      <input required name="phone" type="tel" placeholder="رقم الموبايل" autocomplete="tel" />
      <input name="email" type="email" placeholder="الإيميل (اختياري)" autocomplete="email" />
      <h4>عنوان التوصيل</h4>
      <input required name="city" placeholder="المدينة" />
      <input required name="addr" placeholder="العنوان بالتفصيل" />
      <h4>الدفع</h4>
      <label class="radio"><input type="radio" name="pay" value="cod" checked /> الدفع عند الاستلام</label>
      <label class="radio"><input type="radio" name="pay" value="online" /> دفع إلكتروني</label>
      <div id="card-box" hidden><input placeholder="رقم الكارت" inputmode="numeric" maxlength="19" /><div class="two"><input placeholder="MM/YY" maxlength="5" /><input placeholder="CVV" maxlength="3" inputmode="numeric" /></div></div>
      <button class="btn solid" type="submit">PLACE ORDER</button>
    </form>
    ${summaryHTML(false)}
  </section>`;
};

views.done = () => {
  const n = 'NR-' + Math.floor(10000 + Math.random() * 89999);
  return `<section class="block page-head center done"><p class="eyebrow">Order Confirmed</p><h2>تم تأكيد طلبك</h2>
    <p class="order-no">${n}</p>
    <p class="body">شكراً ليكي! ده طلب استعراضي، ومفيش حاجة اتشحنت أو اتدفعت.</p>
    <a class="btn" href="#/">Back To Home</a></section>`;
};

// ---------- الحركة والتفاعل لكل صفحة ----------
const inits = {};

function resetScene(show, pOpacity) {
  if (!scene) return;
  scene.setViewer(null); scene.reset();
  Object.assign(S, { cap: 0, drop: 0, layer: 0, spinExtra: 0, mouse: true });
  S.pOpacity = pOpacity;
  if (hasGSAP) gsap.to(S, { show, duration: 0.6 });
  else S.show = show;
}

inits.home = () => {
  fillThumbs();
  if (!scene) return;
  resetScene(1, 0.85);
  scene.setBottle(HERO_LOOK);
  const nr = narrow(); const xSide = nr ? 0 : 3.0;
  Object.assign(S, { scale: nr ? 0.8 : 0.8, x: 0, y: nr ? -1.2 : -0.8 });
  if (!hasGSAP) return;
  const mk = (trigger, start, end, vars) => gsap.to(S, { ...vars, ease: 'none', scrollTrigger: { trigger, start, end, scrub: true } });
  mk('#brand', 'top bottom', 'top 25%', { x: xSide, y: nr ? -0.6 : -0.1, scale: nr ? 0.7 : 0.95 });
  const caps = $$('.cap'), bar = $('#story-bar');
  const tl = gsap.timeline({ scrollTrigger: { trigger: '#story', start: 'top top', end: 'bottom bottom', scrub: true,
    onUpdate: self => {
      const p = self.progress; bar.style.width = (p * 100) + '%';
      caps[0].classList.toggle('on', p > 0.1 && p < 0.4);
      caps[1].classList.toggle('on', p >= 0.4 && p < 0.65);
      caps[2].classList.toggle('on', p >= 0.65);
    } } });
  tl.to(S, { scale: nr ? 0.85 : 1.2, y: nr ? 0.05 : 0, x: xSide, spinExtra: 0.5, duration: 0.2, ease: 'none' })
    .to(S, { cap: 1, duration: 0.2, ease: 'none' })
    .to(S, { drop: 1, duration: 0.25, ease: 'none' })
    .to(S, { layer: 1, duration: 0.3, ease: 'none' })
    .to(S, { duration: 0.05 });
  mk('#bestsellers', 'top bottom', 'top 35%', { show: 0, layer: 0 });
};

inits.collection = pre => {
  resetScene(0, 0.5);
  const f = { gender: 'all', tier: TIERS[pre] ? pre : 'all', char: 'all', note: 'all', brand: 'all', max: Infinity, sort: 'def' };
  const grid = $('#grid');
  const draw = () => {
    let list = PRODUCTS.filter(p => (f.gender === 'all' || p.gender === f.gender) && (f.tier === 'all' || p.tier === f.tier)
      && (f.char === 'all' || tokens(p).includes(f.char)) && (f.note === 'all' || p.notes.includes(f.note))
      && (f.brand === 'all' || p.brand === f.brand) && (f.max === Infinity || minPrice(p) == null || minPrice(p) <= f.max));
    if (f.sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name));
    if (f.sort === 'asc' || f.sort === 'desc') list.sort((a, b) => { const x = minPrice(a), y = minPrice(b); if (x == null) return 1; if (y == null) return -1; return f.sort === 'asc' ? x - y : y - x; });
    grid.innerHTML = list.map(card).join(''); $('#empty').hidden = list.length > 0;
    $('#f-count').textContent = list.length + ' عطر';
    $$('[data-reveal]', grid).forEach(e => e.classList.add('in'));
    fillThumbs(grid);
  };
  const pills = (id, key) => { const el = $(id); el.addEventListener('click', e => {
    const b = e.target.closest('.pill'); if (!b) return;
    $$('.pill', el).forEach(x => x.classList.toggle('on', x === b)); f[key] = b.dataset.v; draw();
  }); };
  pills('#f-gender', 'gender'); pills('#f-tier', 'tier'); pills('#f-char', 'char'); pills('#f-note', 'note');
  if (f.tier !== 'all') $$('#f-tier .pill').forEach(x => x.classList.toggle('on', x.dataset.v === f.tier));
  $('#f-brand').addEventListener('change', e => { f.brand = e.target.value; draw(); });
  $('#f-sort').addEventListener('change', e => { f.sort = e.target.value; draw(); });
  const fp = $('#f-price'); if (fp) fp.addEventListener('input', e => { f.max = +e.target.value; $('#f-price-v').textContent = egp(f.max); draw(); });
  draw();
};

inits.product = async id => {
  const p = byId(id); if (!p) return;
  const sz = sizesOf(p); let cur = 0, qty = 1;
  const v = $('#viewer'); const zr = $('#z-range');
  const photo = await hasImg(p.id);
  if ($('#viewer') !== v) return;
  if (photo) {
    resetScene(0, 0.5);
    v.innerHTML = `<img class="photo big" src="images/${p.id}.jpg" alt="${p.brand} ${p.name}" />`;
    $('#hint').textContent = '';
    const img = $('img', v);
    const setZ = z => { z = Math.min(1.6, Math.max(0.6, z)); zr.value = z; img.style.transform = `scale(${z})`; };
    zr.addEventListener('input', () => setZ(+zr.value));
    $('#z-in').onclick = () => setZ(+zr.value + 0.15); $('#z-out').onclick = () => setZ(+zr.value - 0.15); $('#z-reset').onclick = () => setZ(1);
  } else if (scene) {
    resetScene(1, 0.6); scene.setBottle({ id: p.id, ...p.look });
    S.mouse = false; S.cap = 0;
    scene.setViewer(v);
    let down = false, lx = 0;
    v.addEventListener('pointerdown', e => { down = true; lx = e.clientX; v.setPointerCapture(e.pointerId); v.classList.add('grab'); });
    v.addEventListener('pointermove', e => { if (down) { scene.drag(e.clientX - lx); lx = e.clientX; } });
    const up = () => { down = false; v.classList.remove('grab'); };
    v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up);
    const setZ = z => { zr.value = scene.setZoom(z); };
    zr.addEventListener('input', () => setZ(+zr.value));
    $('#z-in').onclick = () => setZ(scene.getZoom() + 0.15);
    $('#z-out').onclick = () => setZ(scene.getZoom() - 0.15);
    $('#z-reset').onclick = () => { scene.reset(); zr.value = 1; };
  } else resetScene(0, 0.5);
  fillThumbs();
  const show = () => { if (sz.length) $('#p-price').textContent = egp(sz[cur].price * qty); };
  $('#sizes').addEventListener('click', e => { const b = e.target.closest('.pill'); if (!b) return; $$('#sizes .pill').forEach(x => x.classList.toggle('on', x === b)); cur = +b.dataset.i; show(); });
  const setQ = n => { qty = Math.max(1, Math.min(9, n)); $('#q-val').textContent = qty; show(); };
  $('#q-minus').onclick = () => setQ(qty - 1); $('#q-plus').onclick = () => setQ(qty + 1);
  $('#add').onclick = () => { if (!sz.length) return; addToCart({ key: p.id + sz[cur].ml, type: 'perfume', id: p.id, name: `${p.brand} ${p.name}`, meta: sz[cur].ml + ' ml', price: sz[cur].price, qty }); };
};

inits.discover = () => {
  resetScene(0, 0.6);
  const box = $('#quiz'); let step = 0; const ans = { gender: 'all', words: [] };
  const show = () => {
    if (step >= QUIZ.length) {
      let pool = PRODUCTS.filter(p => ans.gender === 'all' || p.gender === ans.gender || p.gender === 'unisex');
      const score = pool.map(p => { const hay = p.character + ' ' + p.notes.join(' '); return { p, s: ans.words.reduce((a, w) => a + (hay.includes(w) ? 1 : 0), 0) }; }).sort((a, b) => b.s - a.s);
      const best = score[0].p, alt = score.slice(1, 3).map(x => x.p);
      box.innerHTML = `<div class="result"><p class="eyebrow">عطرك المناسب</p>
        <div class="thumb-slot sm" data-id="${best.id}"></div>
        <p class="fam">${best.brand}</p><h3>${best.name}</h3><p class="note">${best.character}</p>
        <p class="body">النوتات: <b>${best.notes.join('، ')}</b></p>
        <a class="btn solid" href="#/product/${best.id}">شوفي العطر</a>
        <p class="body sm">كمان ممكن يعجبك: ${alt.map(a => `<a class="inl" href="#/product/${a.id}">${a.name}</a>`).join(' · ')}</p>
        <button class="pill" id="again" type="button">أعيدي الاختبار</button></div>`;
      fillThumbs(box);
      $('#again').onclick = () => { step = 0; ans.gender = 'all'; ans.words = []; show(); };
      return;
    }
    const q = QUIZ[step];
    box.innerHTML = `<p class="step">${step + 1} / ${QUIZ.length}</p><h3>${q.q}</h3>
      <div class="opts">${q.a.map(([v, l]) => `<button type="button" class="opt" data-v="${v}">${l}</button>`).join('')}</div>`;
    $$('.opt', box).forEach((b, i) => b.onclick = () => {
      if (q.key === 'gender') ans.gender = b.dataset.v; else ans.words.push(...q.a[i][2]);
      step++; show();
    });
  };
  show();
};

inits.gifts = () => {
  resetScene(0, 0.6);
  const sel = $('#g-perfume'), sizeSel = $('#g-size'), btn = $('#g-add'), pr = $('#g-price');
  const refresh = () => {
    const p = byId(sel.value), sz = sizesOf(p);
    $('#g-size-wrap').hidden = !sz.length;
    sizeSel.innerHTML = sz.map((z, i) => `<option value="${i}">${z.ml} ml</option>`).join('');
    if (sz.length) { const z = sz[+sizeSel.value || 0]; pr.textContent = egp(z.price); pr.classList.remove('soon'); btn.disabled = false; btn.textContent = 'ADD TO BAG'; }
    else { pr.textContent = 'السعر قريباً'; pr.classList.add('soon'); btn.disabled = true; btn.textContent = 'السعر قريباً'; }
  };
  sel.onchange = refresh; sizeSel.onchange = refresh; refresh();
  btn.onclick = () => {
    const p = byId(sel.value), sz = sizesOf(p); if (!sz.length) return;
    const z = sz[+sizeSel.value || 0], wrap = $('#g-wrap').value, msg = $('#g-msg').value.trim();
    addToCart({ key: 'gift' + p.id + z.ml + wrap + msg, type: 'gift', id: p.id, name: `هدية: ${p.brand} ${p.name}`, meta: `${z.ml} ml · ${wrap}` + (msg ? ' · كارت: ' + msg : ''), price: z.price, qty: 1 });
  };
};
inits.story = () => resetScene(0, 0.85);

inits.cart = () => {
  resetScene(0, 0.5);
  const redraw = () => { $('#view').innerHTML = views.cart(); inits.cart(); revealAll(); };
  $$('[data-q]').forEach(b => b.onclick = () => { const i = cart[+b.dataset.q]; i.qty = Math.max(1, Math.min(9, i.qty + +b.dataset.d)); saveCart(); redraw(); });
  $$('[data-rm]').forEach(b => b.onclick = () => { cart.splice(+b.dataset.rm, 1); saveCart(); redraw(); });
  const ap = $('#apply'); if (ap) ap.onclick = () => {
    const c = $('#coupon').value.trim().toUpperCase();
    if (!c) { coupon = ''; redraw(); return; }
    if (COUPONS[c]) { coupon = c; toast('تم تطبيق الكود ' + c); } else { coupon = ''; toast('الكود غير صحيح'); }
    redraw();
  };
};

inits.checkout = () => {
  resetScene(0, 0.5);
  const ap = $('#apply'); if (ap) ap.onclick = () => {
    const c = $('#coupon').value.trim().toUpperCase();
    coupon = COUPONS[c] ? c : ''; toast(coupon ? 'تم تطبيق الكود ' + c : 'الكود غير صحيح');
    $('#view').innerHTML = views.checkout(); inits.checkout(); revealAll();
  };
  const form = $('#co'); if (!form) return;
  form.addEventListener('change', () => { $('#card-box').hidden = form.pay.value !== 'online'; });
  form.addEventListener('submit', e => {
    e.preventDefault(); cart = []; coupon = ''; saveCart(); location.hash = '#/done';
  });
};
inits.done = () => resetScene(0, 0.85);

// ---------- الراوتر ----------
function revealAll() {
  if (reduceMotion || !('IntersectionObserver' in window)) { $$('[data-reveal]').forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
  $$('[data-reveal]').forEach(e => io.observe(e));
}

let started = false;
function route() {
  if (!started) return;
  const [name = '', arg] = location.hash.replace(/^#\/?/, '').split('/');
  const key = name || 'home';
  const fn = views[key] ? key : 'home';
  if (hasGSAP) ScrollTrigger.getAll().forEach(t => t.kill());
  $('#view').innerHTML = views[fn](arg);
  $('#view').dataset.page = fn;
  toTop();
  $$('#nav nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#/' + (fn === 'home' ? '' : fn) || (fn === 'product' && a.getAttribute('href') === '#/collection')));
  $('#nav').classList.remove('open');
  inits[fn](arg);
  revealAll();
  if (hasGSAP) setTimeout(() => ScrollTrigger.refresh(), 50);
}
addEventListener('hashchange', route);

// quick view
document.addEventListener('click', e => {
  const q = e.target.closest('[data-qv]');
  if (q) {
    const p = byId(q.dataset.qv); const d = $('#qv');
    const sz = sizesOf(p);
    $('#qv-body').innerHTML = `<div class="qv-in"><div class="thumb-slot sm" data-id="${p.id}"></div><div>${badge(p)}<p class="fam">${p.brand}</p><h3>${p.name}</h3><p class="note">${p.character}</p>
      <p class="body sm">النوتات: ${p.notes.join('، ')}</p>
      <p class="price${sz.length ? '' : ' soon'}">${priceLabel(p)}</p>
      <a class="btn solid" href="#/product/${p.id}" id="qv-go">شوفي التفاصيل</a>
      ${sz.length ? '<button type="button" class="pill" id="qv-add">أضيفي للشنطة</button>' : ''}</div></div>`;
    fillThumbs($('#qv-body'));
    $('#qv-go').onclick = () => d.close();
    const qa = $('#qv-add'); if (qa) qa.onclick = () => { addToCart({ key: p.id + sz[0].ml, type: 'perfume', id: p.id, name: `${p.brand} ${p.name}`, meta: sz[0].ml + ' ml', price: sz[0].price, qty: 1 }); d.close(); };
    d.showModal();
  }
  if (e.target.closest('#qv-close') || e.target === $('#qv')) $('#qv').close();
  if (e.target.closest('#menu')) $('#nav').classList.toggle('open');
});
// ميلان البطاقات 3D
document.addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.card'); if (!c || reduceMotion) return;
  const m = $('.thumb-slot', c); if (!m) return; const r = c.getBoundingClientRect();
  m.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 30 + 'deg');
  m.style.setProperty('--rx', -((e.clientY - r.top) / r.height - 0.5) * 20 + 'deg');
});
document.addEventListener('pointerout', e => { const c = e.target.closest && e.target.closest('.card'); if (c && !c.contains(e.relatedTarget)) { const m = $('.thumb-slot', c); if (m) { m.style.setProperty('--ry', '0deg'); m.style.setProperty('--rx', '0deg'); } } });

// ---------- الدخول ----------
updateBadge();
$('#enter').addEventListener('click', () => {
  $('#intro').classList.add('leaving');
  document.body.classList.remove('locked');
  if (lenis) lenis.start();
  started = true;
  location.hash = '#/';
  route();
  setTimeout(() => { $('#intro').style.display = 'none'; }, 1300);
});
// أول تحميل: الصفحة الرئيسية ورا شاشة الدخول
if (scene) { Object.assign(S, { show: 1, scale: 0.8, x: 0, y: narrow() ? -1.2 : -0.8 }); }
location.hash = '#/';
