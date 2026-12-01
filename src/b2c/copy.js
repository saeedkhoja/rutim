// B2C sahifa (/b2c): uy uchun, donalab xaridorlar. Barcha matnlar shu yerda (o‘zbek, lotin).
// Umumiy matnlar (seriyalar, xususiyatlar, "kimga mos") src/copy.js dan olinadi.
// Uslub: oddiy, og‘zaki o‘zbekcha. "Svet o‘chib-yonadi", "kuchlanish tushib ketadi / ko‘tarilib ketadi" deymiz;
// "svet sakraydi", "tarmoq sakraydi" demaymiz. Tireni faqat kerak joyda ishlatamiz.

export const C = {
  nav: { picker: 'Tanlash', products: 'Modellar', faq: 'Savollar', cta: 'Narxini bilish', b2b: 'Do‘konlar uchun' },

  hero: {
    title1: 'Svet o‘chib‑yonsa,', // ‑ — bo‘linmaydigan defis: "o‘chib-" va "yonsa" alohida qatorga tushmasin
    title2: 'texnikangiz himoyada.',
    lead: 'Kuchlanish tushib ketsa ham, ko‘tarilib ketsa ham RUTIM stabilizatori uydagi tarmoqni 220 V da ushlab turadi. Muzlatgich, kotel va konditsionerni kuyib qolishdan saqlaydi.',
    cta: 'Narxini bilish',
    pick: 'Menga qaysi biri mos?',
    // Jonli demo: foydalanuvchi tarmoqdagi kuchlanishni slayder bilan o‘zgartiradi, qurilma displeyida
    // kirish raqami o‘zgaradi, chiqish esa doim 220 V. Diapazon rasmdagi RRC95-2000VA ning kirishi (95–270 V).
    demo: {
      title: 'Kuchlanishni o‘zgartirib ko‘ring',
      label: 'Tarmoqdagi kuchlanish',
      status: {
        veryLow: 'Juda past. RUTIM baribir 220 V beradi.',
        low: 'Kuchlanish past. RUTIM uni 220 V gacha ko‘taradi.',
        ok: 'Kuchlanish normal. RUTIM 220 V ni ushlab turadi.',
        high: 'Kuchlanish baland. RUTIM uni 220 V gacha tushiradi.',
      },
      safe: 'Uydagi texnika himoyada',
    },
  },

  problem: {
    title: 'Kuchlanish sakrasa, avval nima buziladi?',
    lead: 'Qishda kechqurun kuchlanish tushib ketadi, svet o‘chib-yonganda esa birdan ko‘tariladi. Bunday paytda uydagi texnika birinchi zarar ko‘radi.',
    items: [
      { icon: 'boiler', t: 'Kotel o‘chib qoladi', d: 'Kuchlanish tushsa, kotel platasi xato beradi va kotel to‘xtaydi. Qish kechasi uy soviydi.' },
      { icon: 'fridge', t: 'Muzlatgich kompressori qiziydi', d: 'Past kuchlanishda kompressor qiynalib ishlaydi va tez buziladi.' },
      { icon: 'tv', t: 'Platalar kuyadi', d: 'Svet qaytganda kuchlanish keskin ko‘tariladi. Konditsioner, televizor va kompyuter platasi shundan kuyadi.' },
      { icon: 'wallet', t: 'Ta’mir qimmat', d: 'Kompressor yoki platani almashtirish ko‘pincha stabilizatordan qimmatga tushadi.' },
    ],
    monitorTitle: 'RUTIM qanday ishlaydi',
    monitorText: 'Qizil chiziq tarmoqdagi kuchlanishni, ko‘k chiziq esa RUTIM’dan keyin texnikaga boradigan kuchlanishni ko‘rsatadi.',
  },

  picker: {
    title: 'Uyingizga qaysi stabilizator mos?',
    lead: 'Bir vaqtda ishlaydigan texnikani belgilang. Quvvatni zaxira bilan hisoblab, mos modelni ko‘rsatamiz.',
    presetsLabel: 'Tez tanlash:',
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
    lowHint: 'Qishloq va hovli uylarda ko‘p uchraydi. Bunday joylar uchun RRC45 seriyasi bor, u 45 V dan ishlaydi.',
    empty: 'Uyingizdagi texnikani belgilang',
    emptyText: 'Belgilaganingiz sari mos model shu yerda chiqadi.',
    fit: 'Sizga mos',
    load: 'Texnika quvvati',
    need: 'Zaxira bilan kerak',
    usage: 'Stabilizator yuklamasi',
    over: 'Yuklama juda katta. Bir nechta stabilizator yoki 3 fazali yechim kerak bo‘lishi mumkin, mutaxassis maslahat beradi.',
    lowNote: 'Past kuchlanish uchun RRC45 seriyasi 5 kVA dan boshlanadi.',
    cta: 'Shu model narxini bilish',
    more: 'Batafsil',
    note: 'Hisob taxminiy. Mutaxassis qo‘ng‘iroq qilib, aniq tanlab beradi.',
  },

  why: {
    title: 'Nega aynan RUTIM',
    items: [
      { icon: 'gauge', t: 'LED displey', d: 'Kirish va chiqish kuchlanishini displeyda ko‘rib turasiz.' },
      { icon: 'clock', t: 'Tez ishlaydi', d: 'Rele kuchlanish o‘zgarishiga bir zumda javob beradi.' },
      { icon: 'shield', t: '4 xil himoya', d: 'Yuqori va past kuchlanish, ortiqcha yuklama va qisqa tutashuvdan.' },
      { icon: 'swap', t: 'Bypass rejimi', d: 'Kerak bo‘lsa, texnikani to‘g‘ridan-to‘g‘ri tarmoqqa ulaydi (RRC95).' },
      { icon: 'home', t: 'Past kuchlanishda ham ishlaydi', d: 'RRC45 seriyasi kirishda 45 V gacha ishlaydi. Qishloq va hovli uylar uchun.' },
      { icon: 'wrench', t: 'Servis RUTIM’ning o‘zida', d: 'Kafolat davrida buzilsa, ta’mirni o‘zimiz qilamiz.' },
    ],
  },

  products: {
    title: 'Barcha modellar',
    lead: 'Rasmni bosing, barcha rasm va xususiyatlarni ko‘rasiz.',
    filters: [
      { id: 'all', t: 'Hammasi' },
      { id: 'flat', t: 'Kvartira' },
      { id: 'house', t: 'Hovli uy' },
      { id: 'big', t: 'Katta uy, ustaxona' },
      { id: 'low', t: 'Past kuchlanish' },
    ],
    price: 'Narxi so‘rov bo‘yicha',
    cta: 'Narxini bilish',
    modalNote: 'Narx va yetkazish shartlarini mutaxassis aytadi',
  },

  steps: {
    title: 'Qanday buyurtma qilasiz',
    items: [
      { t: 'Ariza qoldirasiz', d: 'Ismingiz va telefon raqamingizni yozasiz.' },
      { t: 'Mutaxassis qo‘ng‘iroq qiladi', d: 'Uyingizdagi texnikaga qarab mos quvvatni tanlab beradi.' },
      { t: 'Narx va yetkazishni kelishamiz', d: 'Qulay vaqtda buyurtmani rasmiylashtiramiz.' },
    ],
    cta: 'Ariza qoldirish',
  },

  faq: {
    title: 'Ko‘p beriladigan savollar',
    // c — src/config.js dagi CONFIG (warranty, b2cDelivery). Bo‘sh bo‘lsa, javob shu qismsiz chiqadi.
    items: [
      {
        q: 'Menga qaysi quvvat kerak?',
        a: () => 'Bir vaqtda ishlaydigan texnika quvvatini qo‘shing va 25–30% zaxira qoldiring. Yuqoridagi tanlagich buni o‘zi hisoblaydi, mutaxassis esa telefonda aniqlab beradi.',
      },
      {
        q: 'Gaz kotel uchun qaysi biri?',
        a: () => 'Kotelning o‘zi uchun odatda 500–1000 VA yetarli (RRC95-500VA yoki RRC95-1000VA). Kotel bilan birga nasos ham ulansa, kattaroq model kerak bo‘ladi.',
      },
      {
        q: 'Kuchlanish juda past tushsa-chi?',
        a: () => 'RRC45 seriyasi kirishda 45 V gacha ishlaydi. Kuchlanish juda past tushadigan qishloq va hovli uylar uchun shu seriyani tavsiya qilamiz.',
      },
      {
        q: 'Stabilizator ko‘p elektr yeydimi?',
        a: () => 'Yo‘q. Stabilizatorning o‘zi juda kam energiya sarflaydi. Masalan, RRC45 seriyasining FIK 95% dan yuqori.',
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
    about: 'RUTIM electric: bir fazali kuchlanish stabilizatorlari. Uydagi texnikani kuchlanish sakrashidan himoya qiladi.',
    b2b: 'Do‘kon egasimisiz? Diler narxlari',
  },
}
