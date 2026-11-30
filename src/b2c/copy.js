// B2C sahifa (/b2c) — uy uchun, donalab xaridorlar. Barcha matnlar shu yerda (o‘zbek, lotin).
// Umumiy matnlar (seriyalar, xususiyatlar, "kimga mos") — src/copy.js dan olinadi.

export const C = {
  nav: { picker: 'Tanlash', products: 'Modellar', faq: 'Savollar', cta: 'Narxini bilish', b2b: 'Do‘konlar uchun' },

  hero: {
    eyebrow: 'Uyingiz uchun stabilizator',
    title1: 'Svet sakraydi —', //   — tire alohida qatorga tushib qolmasin
    title2: 'texnikangiz omon qoladi.',
    lead: 'RUTIM tarmoqdagi sakrash va pasayishlarni tekislab, uyingizga doim barqaror 220 V beradi. Muzlatgich, kotel va konditsioner kuyib qolmaydi.',
    cta: 'Narxini bilish',
    pick: 'Menga qaysi biri mos?',
    meta: ['18 model', '500 VA – 30 kVA', 'Kafolat servisi RUTIM’da'],
    // Mahsulot ostidagi chiziq: chapda — tarmoq (sakraydi), o‘rtada — RUTIM, o‘ngda — uyingizga boradigan tok
    waveIn: { k: 'Tarmoqda', v: 'sakrash' },
    waveOut: { k: 'Uyingizda', v: '220 V' },
  },

  ticker: ['Muzlatgich himoyada', 'Gaz kotel himoyada', 'Konditsioner himoyada', 'Barqaror 220 V', 'Televizor himoyada', 'Kompyuter himoyada', 'Suv nasosi himoyada'],

  problem: {
    kicker: 'Nega kerak',
    title: 'Kuchlanish sakrashi — uydagi ko‘rinmas xavf',
    lead: 'Qishda tarmoq yuklanadi: kechqurun kuchlanish pasayib ketadi, svet qaytganda esa sakraydi. Birinchi bo‘lib uydagi texnika zarar ko‘radi.',
    items: [
      { icon: 'boiler', t: 'Kotel o‘chib qoladi', d: 'Kuchlanish tushganda kotel platasi xato beradi — qish kechasi uy soviydi.' },
      { icon: 'fridge', t: 'Muzlatgich kompressori qiziydi', d: 'Past kuchlanishda kompressor qiynalib ishlaydi va tez ishdan chiqadi.' },
      { icon: 'tv', t: 'Platalar kuyadi', d: 'Svet qaytgandagi sakrash konditsioner, televizor va kompyuter platasini kuydiradi.' },
      { icon: 'wallet', t: 'Ta’mir qimmatga tushadi', d: 'Kompressor yoki platani almashtirish stabilizatordan ancha qimmat bo‘lishi mumkin.' },
    ],
    monitorTitle: 'RUTIM qanday ishlaydi',
    monitorText: 'Qizil chiziq — tarmoqdagi kuchlanish. Ko‘k chiziq — RUTIM’dan keyin texnikangizga boradigan kuchlanish.',
  },

  picker: {
    kicker: 'Tanlagich',
    title: 'Sizga qaysi stabilizator mos? 30 soniyada bilib oling',
    lead: 'Bir vaqtda ishlaydigan texnikani belgilang — quvvatni zaxira bilan hisoblab, mos modelni ko‘rsatamiz.',
    presetsLabel: 'Tezkor tanlov:',
    presets: [
      { id: 'boiler', t: 'Faqat kotel', items: ['boiler'] },
      { id: 'flat', t: 'Kvartira', items: ['fridge', 'tv', 'laptop', 'washer', 'bulb'] },
      { id: 'house', t: 'Hovli uy', items: ['fridge', 'tv', 'ac', 'washer', 'pump', 'boiler', 'bulb'] },
    ],
    // w — odatiy quvvat (Vt), surge — ishga tushishdagi qo‘shimcha yuklama (VA): kompressor va dvigatelli texnika
    appliances: [
      { id: 'fridge', icon: 'fridge', t: 'Muzlatgich', w: 300, surge: 450 },
      { id: 'boiler', icon: 'boiler', t: 'Gaz kotel', w: 150, surge: 0 },
      { id: 'tv', icon: 'tv', t: 'Televizor', w: 150, surge: 0 },
      { id: 'laptop', icon: 'laptop', t: 'Kompyuter', w: 300, surge: 0 },
      { id: 'ac', icon: 'ac', t: 'Konditsioner', w: 1200, surge: 1200 },
      { id: 'washer', icon: 'washer', t: 'Kir yuvish mashinasi', w: 2000, surge: 400 },
      { id: 'pump', icon: 'drop', t: 'Suv nasosi', w: 750, surge: 1000 },
      { id: 'kettle', icon: 'kettle', t: 'Elektr choynak', w: 2000, surge: 0 },
      { id: 'microwave', icon: 'microwave', t: 'Mikroto‘lqinli pech', w: 1200, surge: 0 },
      { id: 'heater', icon: 'heater', t: 'Elektr isitgich', w: 2000, surge: 0 },
      { id: 'bulb', icon: 'bulb', t: 'Yoritish', w: 200, surge: 0 },
    ],
    low: 'Kuchlanish ko‘pincha 150 V dan pastga tushadi',
    lowHint: 'Qishloq va hovli uylarda ko‘p uchraydi — RRC45 seriyasi 45 V dan ishlaydi.',
    empty: 'Uyingizdagi texnikani belgilang',
    emptyText: 'Tanlaganingiz sari mos model shu yerda paydo bo‘ladi.',
    fit: 'Sizga mos',
    load: 'Texnika quvvati',
    need: 'Zaxira bilan kerak',
    usage: 'Stabilizator yuklamasi',
    over: 'Juda katta yuklama: bir nechta stabilizator yoki 3 fazali yechim kerak bo‘lishi mumkin — mutaxassis maslahat beradi.',
    lowNote: 'Past kuchlanish uchun RRC45 seriyasi 5 kVA dan boshlanadi.',
    cta: 'Shu model narxini bilish',
    more: 'Batafsil',
    note: 'Hisob taxminiy. Mutaxassis qo‘ng‘iroq qilib, aniq tanlab beradi.',
  },

  why: {
    kicker: 'Nega RUTIM',
    title: 'Uyingizning tinch qo‘riqchisi',
    items: [
      { icon: 'gauge', t: 'LED displey', d: 'Kirish va chiqish kuchlanishini har doim ko‘rib turasiz.' },
      { icon: 'clock', t: 'Tez relelik stabilizatsiya', d: 'Sakrashga bir zumda javob beradi — texnika sezmaydi ham.' },
      { icon: 'shield', t: '4 xil himoya', d: 'Yuqori va past kuchlanish, ortiqcha yuklama, qisqa tutashuv.' },
      { icon: 'swap', t: 'Bypass rejimi', d: 'Kerak bo‘lsa, texnikani to‘g‘ridan-to‘g‘ri tarmoqqa ulaydi (RRC95).' },
      { icon: 'home', t: 'Past kuchlanishga chidamli', d: 'RRC45 seriyasi kirishda 45 V gacha ishlaydi — qishloq va hovli uylar uchun.' },
      { icon: 'wrench', t: 'Kafolat servisi RUTIM’da', d: 'Buzilsa, ovora bo‘lmaysiz — servisni o‘zimiz qilamiz.' },
    ],
  },

  products: {
    kicker: 'Modellar',
    title: 'Har bir uyga mos quvvat',
    lead: 'Rasmni bosing — barcha rasmlar va xususiyatlarni ko‘rasiz.',
    filters: [
      { id: 'all', t: 'Hammasi' },
      { id: 'flat', t: 'Kvartira' },
      { id: 'house', t: 'Hovli uy' },
      { id: 'big', t: 'Katta uy, ustaxona' },
      { id: 'low', t: 'Past kuchlanish' },
    ],
    price: 'Narxi — so‘rov bo‘yicha',
    cta: 'Narxini bilish',
    modalNote: 'Narx va yetkazish shartlarini mutaxassis aytadi',
  },

  steps: {
    kicker: 'Qanday buyurtma qilinadi',
    title: 'Uch qadam — va uyingiz himoyada',
    items: [
      { t: 'Ariza qoldiring', d: 'Ism va telefon — 30 soniya.' },
      { t: 'Mutaxassis qo‘ng‘iroq qiladi', d: 'Uyingizdagi texnikaga qarab mos quvvatni tanlab beradi.' },
      { t: 'Narx va yetkazishni kelishamiz', d: 'Qulay vaqtda buyurtmangizni rasmiylashtiramiz.' },
    ],
    cta: 'Ariza qoldirish',
  },

  faq: {
    kicker: 'Savollar',
    title: 'Ko‘p beriladigan savollar',
    // c — src/config.js dagi CONFIG (warranty, b2cDelivery). Bo‘sh bo‘lsa, javob shu qismsiz chiqadi.
    items: [
      {
        q: 'Menga qaysi quvvat kerak?',
        a: () => 'Bir vaqtda ishlaydigan texnika quvvatini qo‘shing va 25–30% zaxira qoldiring. Yuqoridagi tanlagich buni avtomatik hisoblaydi, mutaxassis esa telefonda aniqlab beradi.',
      },
      {
        q: 'Gaz kotel uchun qaysi biri?',
        a: () => 'Kotelning o‘zi uchun odatda 500–1000 VA yetarli (RRC95-500VA yoki RRC95-1000VA). Kotel bilan birga nasos ham ulansa, kattaroq model kerak bo‘ladi.',
      },
      {
        q: 'Kuchlanish juda past tushsa-chi?',
        a: () => 'RRC45 seriyasi kirishda 45 V gacha ishlaydi — kuchlanish juda past tushadigan qishloq va hovli uylar uchun aynan shu seriya.',
      },
      {
        q: 'Stabilizator ko‘p elektr yeydimi?',
        a: () => 'Yo‘q. Stabilizatorning o‘zi juda kam energiya sarflaydi — masalan, RRC45 seriyasining FIK 95% dan yuqori.',
      },
      {
        q: 'Kafolat bormi?',
        a: (c) => (c.warranty ? `${c.warranty} rasmiy kafolat, servisni RUTIM o‘zi qiladi.` : 'Ha, rasmiy kafolat beriladi. Servisni RUTIM o‘zi qiladi.'),
      },
      {
        q: 'Yetkazib berasizmi?',
        a: (c) => (c.b2cDelivery || 'Ha. Yetkazish shartlari va muddatini mutaxassis qo‘ng‘iroqda aytadi.'),
      },
    ],
  },

  lead: {
    title: 'Mos stabilizator va narxini bilib oling',
    sub: 'Mutaxassis qo‘ng‘iroq qilib, bepul maslahat beradi',
    perks: ['Uyingizga mos quvvatni hisoblab beramiz', 'Narx va yetkazish shartlari', 'Ulash bo‘yicha maslahat'],
    media: ['/products/RRC95-1000VA/01-sm.webp', '/products/RRC95-5KVA/01-sm.webp'],
    model: 'Tanlangan model',
    name: 'Ism',
    namePh: 'Masalan, Dilnoza',
    phone: 'Telefon',
    city: 'Shahar / viloyat',
    shopType: 'Nima uchun kerak?',
    shopTypes: ['Kvartira', 'Hovli uy', 'Gaz kotel uchun', 'Konditsioner uchun', 'Muzlatgich uchun', 'Ofis yoki do‘kon', 'Boshqa'],
    choose: 'Tanlang',
    submit: 'Narxini bilish',
    sending: 'Yuborilmoqda…',
    consent: 'Tugmani bosib, siz bilan telefon orqali bog‘lanishimizga rozilik bildirasiz.',
    errName: 'Ismingizni kiriting',
    errPhone: 'Raqamni to‘liq kiriting: +998 XX XXX XX XX',
    errCity: 'Shahar yoki viloyatni tanlang',
    fail: 'Ariza yuborilmadi. Internetni tekshirib, qayta bosing.',
    failCall: 'Yoki qo‘ng‘iroq qiling:',
    okTitle: 'Rahmat! Tez orada bog‘lanamiz.',
    okText: 'Mutaxassis {phone} raqamiga qo‘ng‘iroq qiladi.',
    okAgain: 'Yana ariza qoldirish',
  },

  footer: {
    about: 'RUTIM electric — bir fazali kuchlanish stabilizatorlari. Uyingiz texnikasini kuchlanish sakrashidan himoya qiladi.',
    b2b: 'Do‘kon egasimisiz? Diler narxlari',
  },
}
