// بيانات العطور والهدايا (تصورات إبداعية، مش تركيبات حقيقية)
export const PRODUCTS = [
  { id: 'noir-oud', name: 'NOIR OUD', ar: 'عود شرقي', gender: 'unisex', family: 'Oriental', price: 1850,
    liquid: '#7a3b10', metal: '#d9bf8c', shape: 'slab', cap: 'cylinder', tags: ['bold', 'night', 'woody', 'strong'],
    top: 'زعفران', heart: 'عود', base: 'عنبر ومسك أسود',
    desc: 'عود شرقي غامق ودافي، للسهرات اللي بتفضل في الذاكرة.' },
  { id: 'rose-veil', name: 'ROSE VEIL', ar: 'ورود ناعمة', gender: 'women', family: 'Floral', price: 1650,
    liquid: '#c0607a', metal: '#e0a58f', shape: 'oval', cap: 'sphere', tags: ['romantic', 'day', 'floral', 'soft'],
    top: 'بتلات الورد', heart: 'ياسمين', base: 'مسك ناعم',
    desc: 'ورد ناعم زي طرحة حرير، رقيق وأنثوي.' },
  { id: 'golden-hour', name: 'GOLDEN HOUR', ar: 'فانيليا وعنبر', gender: 'unisex', family: 'Oriental', price: 1750,
    liquid: '#e0a030', metal: '#d9bf8c', shape: 'sphere', cap: 'dome', tags: ['romantic', 'night', 'sweet', 'soft'],
    top: 'برتقال مسكر', heart: 'فانيليا', base: 'عنبر دافي',
    desc: 'دفا وقت الغروب، حلو من غير تقل.' },
  { id: 'midnight', name: 'MIDNIGHT', ar: 'خشبي منعش', gender: 'men', family: 'Woody', price: 1550,
    liquid: '#2f5a63', metal: '#cfd3d8', shape: 'tall', cap: 'cube', tags: ['calm', 'night', 'woody', 'strong'],
    top: 'نعناع', heart: 'أخشاب', base: 'فيتيفر',
    desc: 'خشب بارد ومنعش، هدوء الليل بشخصية.' },
  { id: 'pure-skin', name: 'PURE SKIN', ar: 'مسك نظيف', gender: 'unisex', family: 'Musk', price: 1250,
    liquid: '#efe0c4', metal: '#e9dfca', shape: 'cube', cap: 'cylinder', tags: ['calm', 'day', 'musk', 'soft'],
    top: 'قطن نضيف', heart: 'مسك أبيض', base: 'خشب فاتح',
    desc: 'مسك نضيف زي ريحة البشرة بعد الدش.' },
  { id: 'vert', name: 'VERT', ar: 'حمضيات وأعشاب', gender: 'unisex', family: 'Fresh', price: 1350,
    liquid: '#6fa04a', metal: '#b8924f', shape: 'hex', cap: 'cylinder', tags: ['fresh', 'day', 'citrus', 'soft'],
    top: 'ليمون', heart: 'أعشاب خضرا', base: 'طحلب',
    desc: 'انتعاش أخضر لأيام الصيف والصبح بدري.' },
  { id: 'velvet', name: 'VELVET', ar: 'فاكهي دافئ', gender: 'women', family: 'Fruity', price: 1700,
    liquid: '#8a2540', metal: '#e0a58f', shape: 'flask', cap: 'sphere', tags: ['romantic', 'night', 'sweet', 'strong'],
    top: 'توت', heart: 'برقوق', base: 'فانيليا وباتشولي',
    desc: 'فاكهة غامقة ومخمل، حضور ناعم وقوي.' },
  { id: 'smoke', name: 'SMOKE', ar: 'جلد وتوابل', gender: 'men', family: 'Woody', price: 1600,
    liquid: '#4a3322', metal: '#8f6b2e', shape: 'faceted', cap: 'cone', tags: ['bold', 'night', 'woody', 'strong'],
    top: 'فلفل أسود', heart: 'جلد', base: 'دخان وخشب',
    desc: 'جلد وتوابل ودخان خفيف، لشخصية جريئة.' },
  { id: 'crystal', name: 'CRYSTAL', ar: 'زهري منعش', gender: 'women', family: 'Floral', price: 1450,
    liquid: '#cbb8e6', metal: '#cfd3d8', shape: 'diamond', cap: 'sphere', tags: ['fresh', 'day', 'floral', 'soft'],
    top: 'كمثرى', heart: 'زنبق', base: 'مسك شفاف',
    desc: 'زهور شفافة زي الكريستال، خفيف ولامع.' }
];

export const GIFTS = [
  { id: 'g-night', name: 'Night Box', ar: 'بوكس الليل', price: 2400, items: ['NOIR OUD 30ml', 'MIDNIGHT 30ml'], liquid: '#7a3b10',
    desc: 'عطرين للسهرة في علبة سودا مبطنة بالدهب.' },
  { id: 'g-rose', name: 'Rose Edit', ar: 'بوكس الورد', price: 2200, items: ['ROSE VEIL 30ml', 'CRYSTAL 30ml', 'كيس مخمل'], liquid: '#c0607a',
    desc: 'هدية رقيقة للمناسبات الحلوة.' },
  { id: 'g-trio', name: 'Discovery Trio', ar: 'تريو الاكتشاف', price: 1500, items: ['GOLDEN HOUR 10ml', 'VERT 10ml', 'PURE SKIN 10ml'], liquid: '#e0a030',
    desc: 'ثلاث عينات تجربي بيهم وتختاري المفضل.' }
];

export const SIZES = [
  { ml: 30, mult: 0.7 },
  { ml: 50, mult: 1 },
  { ml: 100, mult: 1.6 }
];

export const COUPONS = { NOIRE10: 0.10, WELCOME15: 0.15 };
export const FAMILIES = ['Woody', 'Floral', 'Fresh', 'Oriental', 'Fruity', 'Musk'];
