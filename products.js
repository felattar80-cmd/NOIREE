// =====================================================================
//  ملف المنتجات (ده الملف الوحيد اللي هتعدلي فيه الأسعار)
//  ⚠ الأسعار هنا أسعار تجريبية للعرض فقط (مشروع Portfolio)، غيريها براحتك.
//
//  لإضافة سعر: افتحي المنتج وغيري  sizes: []  لـ
//      sizes: [ { ml: 100, price: 4200 } ]
//  ولو فيه أكتر من حجم:
//      sizes: [ { ml: 50, price: 3000 }, { ml: 100, price: 4200 } ]
//  (السعر بالجنيه، أرقام بس من غير فاصلة أو علامة)
//  طول ما sizes فاضية، الموقع بيكتب "السعر قريباً" ومش بيظهر سعر.
//
//  للصورة: حطي صورة الزجاجة جوه فولدر images باسم المنتج بالظبط
//  (الاسم مكتوب جنب كل منتج في id) وامتداد jpg، مثال: images/good-girl.jpg
//  لو مفيش صورة، الموقع بيعرض زجاجة 3D بديلة بلون مناسب.
// =====================================================================

export const PRODUCTS = [
  // ---------------- نسائي ----------------
  { id: 'good-girl', brand: 'Carolina Herrera', name: 'Good Girl', gender: 'women',
    notes: ['الياسمين', 'التونكا', 'الكاكاو', 'القهوة'], character: 'حلو، أنثوي وجذاب', sizes: [ { ml: 50, price: 2600 }, { ml: 100, price: 3900 } ],
    tier: 'premium',
    look: { body: { type: 'box', dims: [1.6, 2.2, 1.3, 0.3] }, glass: '#14233f', glassOp: 0.78, liquid: '#2a3f78', metal: '#d9bf8c', cap: { style: 'dome', w: 0.5, h: 0.8 }, extra: ['heel'] } },
  { id: 'libre-edp', brand: 'Yves Saint Laurent', name: 'Libre EDP', gender: 'women',
    notes: ['اللافندر', 'زهر البرتقال', 'الفانيليا'], character: 'راقٍ وجريء', sizes: [ { ml: 50, price: 2800 }, { ml: 100, price: 4200 } ],
    tier: 'premium',
    look: { body: { type: 'box', dims: [1.5, 2.9, 0.8, 0.12] }, glass: '#e9d9b8', glassOp: 0.2, liquid: '#e9c9a0', metal: '#d9bf8c', cap: { style: 'box', w: 0.6, h: 0.5, d: 0.35 }, extra: ['band'] } },
  { id: 'la-vie-est-belle', brand: 'Lancôme', name: 'La Vie Est Belle', gender: 'women',
    notes: ['الإيريس', 'البرالين', 'الفانيليا', 'الباتشولي'], character: 'سكري ودافئ', sizes: [ { ml: 50, price: 3000 }, { ml: 100, price: 4500 } ],
    tier: 'premium',
    look: { body: { type: 'lathe', prof: 'trap', zs: 0.75 }, glass: '#f3d6d8', glassOp: 0.25, liquid: '#eab6bc', metal: '#e0b4a0', cap: { style: 'swoosh', color: '#f6e4e8' } } },
  { id: 'donna-born-in-roma', brand: 'Valentino', name: 'Donna Born in Roma', gender: 'women',
    notes: ['الفانيليا', 'الياسمين', 'الكشمش الأسود'], character: 'عصري وناعم', sizes: [ { ml: 50, price: 3200 }, { ml: 100, price: 4800 } ],
    tier: 'premium',
    look: { body: { type: 'box', dims: [1.7, 2.2, 1.0, 0.3] }, glass: '#dfa0bc', glassOp: 0.4, liquid: '#e8aac6', metal: '#d9bf8c', cap: { style: 'pyramid', w: 0.7, h: 0.6 }, extra: ['studs'] } },
  { id: 'yara', brand: 'Lattafa', name: 'Yara', gender: 'women',
    notes: ['الفواكه الاستوائية', 'الفانيليا', 'المسك'], character: 'كريمي وحلو', sizes: [ { ml: 50, price: 1100 }, { ml: 100, price: 1650 } ],
    tier: 'everyday',
    look: { body: { type: 'lathe', prof: 'round' }, glass: '#e6a0b8', glassOp: 0.5, liquid: '#e9aac0', metal: '#f2c0d2', cap: { style: 'sphere', w: 0.5 }, extra: ['tassel'] } },
  { id: 'paradoxe', brand: 'Prada', name: 'Paradoxe', gender: 'women',
    notes: ['زهر البرتقال', 'العنبر', 'الفانيليا'], character: 'أنيق وعصري', sizes: [ { ml: 50, price: 3400 }, { ml: 100, price: 5100 } ],
    tier: 'premium',
    look: { body: { type: 'lathe', prof: 'pebble', zs: 0.55 }, glass: '#f4ead8', glassOp: 0.2, liquid: '#f1d3a4', metal: '#e8dcc6', cap: { style: 'dome', w: 0.85, h: 0.7 } } },
  { id: 'la-belle-le-parfum', brand: 'Jean Paul Gaultier', name: 'La Belle Le Parfum', gender: 'women',
    notes: ['الكمثرى', 'الفانيليا', 'التونكا'], character: 'حلو وفخم', sizes: [ { ml: 50, price: 3600 }, { ml: 100, price: 5400 } ],
    tier: 'premium',
    look: { body: { type: 'lathe', prof: 'torsoF', zs: 0.62 }, glass: '#1f5a3e', glassOp: 0.6, liquid: '#2f8a58', metal: '#d9bf8c', cap: { style: 'cylinder', w: 0.28, h: 0.5 } } },
  { id: 'for-her-edp', brand: 'Narciso Rodriguez', name: 'For Her EDP', gender: 'women',
    notes: ['المسك', 'الورد', 'العنبر', 'الباتشولي'], character: 'ناعم وراقي', sizes: [ { ml: 50, price: 2600 }, { ml: 100, price: 3900 } ],
    tier: 'premium',
    look: { body: { type: 'box', dims: [1.4, 2.6, 0.6, 0.1] }, glass: '#f2d2d2', glassOp: 0.22, liquid: '#f1c6ca', metal: '#cfd3d8', capColor: '#16161a', cap: { style: 'box', w: 0.5, h: 0.75, d: 0.3 } } },

  // ---------------- رجالي ----------------
  { id: 'sauvage-edp', brand: 'Dior', name: 'Sauvage EDP', gender: 'men',
    notes: ['البرغموت', 'الفلفل', 'الفانيليا'], character: 'منعش وقوي', sizes: [ { ml: 50, price: 2800 }, { ml: 100, price: 4200 } ],
    tier: 'premium',
    look: { body: { type: 'box', dims: [1.7, 2.6, 0.9, 0.14] }, glass: '#0f2036', glassOp: 0.72, liquid: '#1d3f6c', metal: '#cfd3d8', capColor: '#141418', cap: { style: 'cylinder', w: 0.62, h: 0.8 } } },
  // ⚠ الماركة هنا مؤقتة (Emporio Armani) لحد ما فاطمة تأكدها
  { id: 'stronger-with-you-intensely', brand: 'Emporio Armani', name: 'Stronger With You Intensely', gender: 'men',
    notes: ['الفانيليا', 'التونكا', 'القرفة'], character: 'دافئ وحلو', sizes: [ { ml: 50, price: 3000 }, { ml: 100, price: 4500 } ],
    tier: 'premium',
    look: { body: { type: 'box', dims: [1.6, 2.2, 1.0, 0.5] }, glass: '#4a1a14', glassOp: 0.55, liquid: '#8f3a1a', metal: '#c9ccd0', capColor: '#5a3a2a', cap: { style: 'cylinder', w: 0.45, h: 0.5 } } },
  { id: 'eros-edp', brand: 'Versace', name: 'Eros EDP', gender: 'men',
    notes: ['النعناع', 'التفاح الأخضر', 'الفانيليا'], character: 'شبابي ومنعش', sizes: [ { ml: 50, price: 3200 }, { ml: 100, price: 4800 } ],
    tier: 'premium',
    look: { body: { type: 'box', dims: [1.7, 2.3, 1.2, 0.08, 0.1] }, glass: '#1f5a80', glassOp: 0.55, liquid: '#2f6f94', metal: '#d9bf8c', cap: { style: 'box', w: 0.55, h: 0.75, d: 0.45 }, extra: ['band'] } },
  { id: 'le-male-elixir', brand: 'Jean Paul Gaultier', name: 'Le Male Elixir', gender: 'men',
    notes: ['العسل', 'التونكا', 'التبغ'], character: 'دافئ وفخم', sizes: [ { ml: 50, price: 3400 }, { ml: 100, price: 5100 } ],
    tier: 'premium',
    look: { body: { type: 'lathe', prof: 'torsoM', zs: 0.62 }, glass: '#6a4a1a', glassOp: 0.6, liquid: '#c88a2a', metal: '#d9bf8c', capColor: '#2a2018', cap: { style: 'cylinder', w: 0.32, h: 0.55 } } },
  { id: 'y-edp', brand: 'Yves Saint Laurent', name: 'Y EDP', gender: 'men',
    notes: ['التفاح', 'المريمية', 'خشب الأرز'], character: 'منعش وعملي', sizes: [ { ml: 50, price: 3600 }, { ml: 100, price: 5400 } ],
    tier: 'premium',
    look: { body: { type: 'box', dims: [1.4, 2.8, 0.8, 0.1] }, glass: '#18284a', glassOp: 0.75, liquid: '#26407a', metal: '#cfd3d8', cap: { style: 'box', w: 0.62, h: 0.6, d: 0.38 } } },
  { id: 'the-most-wanted-parfum', brand: 'Azzaro', name: 'The Most Wanted Parfum', gender: 'men',
    notes: ['الهيل', 'الكراميل', 'العنبر'], character: 'حلو وجذاب', sizes: [ { ml: 50, price: 2600 }, { ml: 100, price: 3900 } ],
    tier: 'premium',
    look: { body: { type: 'box', dims: [1.8, 2.4, 1.0, 0.12] }, glass: '#b86a14', glassOp: 0.5, liquid: '#e0901c', metal: '#d9a84c', cap: { style: 'cylinder', w: 0.7, h: 0.45 }, extra: ['band'] } },
  { id: '1-million-parfum', brand: 'Rabanne', name: '1 Million Parfum', gender: 'men',
    notes: ['مسك الروم', 'العنبر', 'الجلد'], character: 'جريء ومميز', sizes: [ { ml: 50, price: 2800 }, { ml: 100, price: 4200 } ],
    tier: 'premium',
    look: { body: { type: 'box', dims: [1.7, 2.4, 1.0, 0.08] }, solid: true, metal: '#e2b83c', rough: 0.18, cap: { style: 'box', w: 0.6, h: 0.35, d: 0.4 } } },
  { id: 'hawas-for-him', brand: 'Rasasi', name: 'Hawas For Him', gender: 'men',
    notes: ['التفاح', 'البرغموت', 'القرفة', 'العنبر'], character: 'منعش وفواح', sizes: [ { ml: 50, price: 1200 }, { ml: 100, price: 1800 } ],
    tier: 'everyday',
    look: { body: { type: 'box', dims: [1.9, 2.2, 1.0, 0.6] }, glass: '#2a7a98', glassOp: 0.5, liquid: '#3a8aa6', metal: '#d8dce0', cap: { style: 'cylinder', w: 0.36, h: 0.45 } } },

  // ---------------- يونيسكس ----------------
  { id: 'khamrah', brand: 'Lattafa', name: 'Khamrah', gender: 'unisex',
    notes: ['القرفة', 'التمر', 'الفانيليا', 'البرالين'], character: 'شرقي وسكري', sizes: [ { ml: 50, price: 1300 }, { ml: 100, price: 1950 } ],
    tier: 'everyday',
    look: { body: { type: 'box', dims: [1.5, 2.8, 1.2, 0.45] }, glass: '#24160e', glassOp: 0.8, liquid: '#7a3b10', metal: '#d9bf8c', cap: { style: 'dome', w: 0.7, h: 0.7 }, extra: ['framed'] } },
  { id: 'vanilla-28', brand: 'Kayali', name: 'Vanilla 28', gender: 'unisex',
    notes: ['الفانيليا', 'السكر البني', 'العنبر'], character: 'دافئ وحلو', sizes: [ { ml: 50, price: 3000 }, { ml: 100, price: 4500 } ],
    tier: 'premium',
    look: { body: { type: 'box', dims: [2.0, 2.2, 0.9, 0.5] }, glass: '#e8d6b8', glassOp: 0.35, liquid: '#ead29e', metal: '#c9a260', cap: { style: 'cylinder', w: 0.6, h: 0.4 } } },
  { id: 'instant-crush', brand: 'Mancera', name: 'Instant Crush', gender: 'unisex',
    notes: ['الزعفران', 'الورد', 'الفانيليا', 'العنبر'], character: 'شرقي وفخم', sizes: [ { ml: 50, price: 5200 }, { ml: 100, price: 7800 } ],
    tier: 'luxury',
    look: { body: { type: 'box', dims: [1.5, 2.5, 1.1, 0.1] }, glass: '#a03a60', glassOp: 0.5, liquid: '#c44a7a', metal: '#d9bf8c', cap: { style: 'cylinder', w: 0.7, h: 0.55 }, extra: ['framed'] } },
  { id: 'baccarat-rouge-540', brand: 'Maison Francis Kurkdjian', name: 'Baccarat Rouge 540', gender: 'unisex',
    notes: ['الزعفران', 'الياسمين', 'العنبر', 'الأخشاب'], character: 'فاخر ومميز', sizes: [ { ml: 50, price: 6800 }, { ml: 100, price: 10200 } ],
    tier: 'luxury',
    look: { body: { type: 'box', dims: [1.5, 3.0, 1.0, 0.06, 0.04] }, glass: '#f4ead8', glassOp: 0.14, liquid: '#e9b998', fill: 0.7, thickBase: true, metal: '#d9bf8c', cap: { style: 'box', w: 0.5, h: 0.7, d: 0.45 } } },
  // ---------------- مجموعة NOIRÉ الخاصة (أسماء وصفية، من غير ماركات) ----------------
  { id: 'noire-amber-oud', brand: 'NOIRÉ', name: 'Amber Oud', gender: 'unisex',
    notes: ['العود', 'العنبر', 'الزعفران'], character: 'شرقي وفاخر', sizes: [ { ml: 50, price: 7200 }, { ml: 100, price: 10800 } ], tier: 'luxury',
    look: { body: { type: 'box', dims: [1.6, 2.7, 1.1, 0.2] }, glass: '#1c140d', glassOp: 0.8, liquid: '#8a4a14', metal: '#d9bf8c', cap: { style: 'cylinder', w: 0.65, h: 0.7 }, extra: ['framed'] } },
  { id: 'noire-rose-musk', brand: 'NOIRÉ', name: 'Rose Musk', gender: 'women',
    notes: ['الورد', 'المسك الأبيض', 'الفانيليا'], character: 'ناعم ورومانسي', sizes: [ { ml: 50, price: 2700 }, { ml: 100, price: 4050 } ], tier: 'premium',
    look: { body: { type: 'lathe', prof: 'oval' }, glass: '#e6b4be', glassOp: 0.4, liquid: '#d98aa0', metal: '#e0b4a0', cap: { style: 'dome', w: 0.55, h: 0.7 } } },
  { id: 'noire-citrus-cedar', brand: 'NOIRÉ', name: 'Citrus Cedar', gender: 'men',
    notes: ['الحمضيات', 'خشب الأرز', 'المسك'], character: 'منعش وأنيق', sizes: [ { ml: 50, price: 1250 }, { ml: 100, price: 1900 } ], tier: 'everyday',
    look: { body: { type: 'box', dims: [1.5, 2.5, 0.9, 0.12] }, glass: '#3a5a48', glassOp: 0.5, liquid: '#7a9a50', metal: '#d9bf8c', cap: { style: 'box', w: 0.55, h: 0.6, d: 0.4 }, extra: ['band'] } },
  { id: 'noire-midnight-vanilla', brand: 'NOIRÉ', name: 'Midnight Vanilla', gender: 'unisex',
    notes: ['الفانيليا', 'العنبر', 'التونكا'], character: 'دافئ وناعم', sizes: [ { ml: 50, price: 1150 }, { ml: 100, price: 1750 } ], tier: 'everyday',
    look: { body: { type: 'lathe', prof: 'round' }, glass: '#2a2018', glassOp: 0.7, liquid: '#c9985a', metal: '#d9bf8c', cap: { style: 'sphere', w: 0.5 } } }
];

// المنتجات اللي بتظهر في الصفحة الرئيسية
export const FEATURED = ['good-girl', 'sauvage-edp', 'baccarat-rouge-540'];

// الشكل الافتراضي لزجاجة الصفحة الرئيسية
export const HERO_LOOK = { id: 'hero', body: { type: 'box', dims: [1.9, 2.5, 1.3, 0.22] }, glass: '#cdb98f', glassOp: 0.16, liquid: '#b35f12', metal: '#d9bf8c', cap: { style: 'cylinder' } };

// كوبونات الخصم (DEMO10 تجريبي). مثال لإضافة كوبون خصم 10%:  NOIRE10: 0.10
export const COUPONS = { DEMO10: 0.10 };

// الشحن: fee = سعر الشحن بالجنيه (0 = مجاني)، freeOver = الشحن مجاني لو الطلب فوق المبلغ ده (0 = مفيش)
export const SHIPPING = { fee: 60, freeOver: 3000 };

// الفئات السعرية (غيري tier في أي منتج لـ: 'everyday' أو 'premium' أو 'luxury')
export const TIERS = {
  everyday: { en: 'Everyday Luxury', ar: 'الفخامة اليومية', desc: 'عطور بأسعار مناسبة وحضور قوي' },
  premium: { en: 'Premium Collection', ar: 'المجموعة المميزة', desc: 'ماركات عالمية معروفة' },
  luxury: { en: 'Luxury Collection', ar: 'مجموعة الفخامة', desc: 'عطور فاخرة ونادرة' }
};
