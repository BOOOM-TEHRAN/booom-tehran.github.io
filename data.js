// deploy marker: 2026-11-06 15:34
/*
  داده‌های فهرست قیمت بوم
  ─────────────────────────
  • قیمت‌ها عدد لاتین و به «میلیون تومان» نوشته شوند (مثلاً 118). سایت خودش فارسی‌شان می‌کند.
  • برای کالای فروخته‌شده:  sold: true
  • برای کالایی که قیمتش اعلام نمی‌شود:  price: null   (روی سایت «استعلام در غرفه» می‌آید)
  • قیمت دلاری یا متن دلخواه:  price: null, priceText: ["۶٬۰۰۰", "دلار"]   (به جمع تومانی اضافه نمی‌شود)
  • code هر کالا باید یکتا باشد؛ «لیست من» با همین کد کار می‌کند و فروشنده هم با همین کد کالا را پیدا می‌کند.
    صفحه‌ی هر کالا هم با همین کد باز می‌شود:  booom-tehran.github.io/#item-A14
  • group: هر جا عوض شود، بالای کالاها یک عنوان گروه می‌آید.

  فیلدهای صفحه‌ی جزئیات (همه اختیاری‌اند؛ فیلدی که نباشد یا خالی باشد نمایش داده نمی‌شود)
  ─────────────────────────
    title      در بخش آثار هنری (kind: "art") نام هنرمند است؛ در بقیه‌ی بخش‌ها نام کالا
    name       نام اثر                        مثلاً "پوستر تئاتر جهان سوم"
    sub        زیرعنوان کوتاه (رنگ، مدل، …)    مثلاً "آبی"
    type       نوع                            مثلاً "پوستر" یا "چاپ دستی"
    medium     تکنیک / مدیوم                  مثلاً "سیلک‌اسکرین" یا "رنگ روغن روی بوم"
    signature  امضا                           مثلاً "امضاشده توسط هنرمند"
    edition    ادیشن                          مثلاً "۳" یا "۲ از ۱۰"
    size       ابعاد                          مثلاً "۷۶ × ۵۶ سانتی‌متر"
    framed     قاب                            true = «با قاب»، false = «بدون قاب»، یا متن دلخواه
    year       سال تولید                      مثلاً "۱۴۰۴"
    age        قدمت                           مثلاً "۳۵ سال" یا "نوبافت"
    material   جنس                            مثلاً "استیل ضد زنگ"
    designer   طراح
    condition  وضعیت                          مثلاً "نو" یا "در حد نو"
    cert       گواهی اصالت                    true = «دارد»، یا متن دلخواه
    details    نکته‌های بیشتر؛ یک متن یا فهرستی از متن‌ها:  ["…", "…"]
    desc       یک پاراگراف توضیح
    imgs       عکس‌های بیشتر:  ["img/art/a14-2.jpg", "img/art/a14-3.jpg"]
    specs      (روش قدیمی) فهرست مشخصات کوتاه؛ هنوز کار می‌کند:  ["۱۸ × ۶ سانتی‌متر", "چوب راش"]

  هویت هر بخش:  accent (رنگ)، motif (paint | rug | steel | dots | wood)، tagline (یک خط معرفی کارت بالای صفحه)
*/
window.CATALOG = {
  sections: [
    {
      id: "art",
      kind: "art",
      accent: "#b8322a", motif: "paint", tagline: "آثار هنرمندان ایرانی",
      nav: "آثار هنری",
      title: "آثار هنری",
      brand: "هایا استودیو",
      logo: "img/brand/haya.png", logoW: 430, logoH: 240,
      note: "آثار هنری",
      unit: "اثر",
      layout: "grid",
      items: [
        { code: "A1",  title: "نیکزاد نجومی",  size: "۴۴ × ۶۰ سانتی‌متر",  price: 110, img: "img/art/a01.jpg", w: 683, h: 900 },
        { code: "A2",  title: "فریدون آو",     size: "۳۸ × ۵۷ سانتی‌متر",  price: 150, img: "img/art/a02.jpg", w: 900, h: 600, sold: true },
        { code: "A3",  title: "نیکزاد نجومی",  size: "۴۴ × ۶۰ سانتی‌متر",  price: 80,  img: "img/art/a03.jpg", w: 600, h: 900 },
        { code: "A4",  title: "نیکزاد نجومی",  size: "۴۴ × ۶۰ سانتی‌متر",  price: 110, img: "img/art/a04.jpg", w: 900, h: 600 },
        { code: "A5",  title: "نیکزاد نجومی",  size: "۴۴ × ۶۰ سانتی‌متر",  price: 110, img: "img/art/a05.jpg", w: 737, h: 900 },
        { code: "A6",  title: "نیکزاد نجومی",  size: "۷۶ × ۵۶ سانتی‌متر",  price: 500, img: "img/art/a06.jpg", w: 655, h: 900 },
        { code: "A7",  title: "داریوش حسینی",  size: "۷۵ × ۵۶ سانتی‌متر",  price: 70,  img: "img/art/a07.jpg", w: 447, h: 603, sold: true },
        { code: "A8",  title: "فرشید ملکی",    size: "۷۶ × ۵۷ سانتی‌متر",  price: 70,  img: "img/art/a08.jpg", w: 900, h: 676 },
        { code: "A9",  title: "فرشید ملکی",    size: "۷۶ × ۵۷ سانتی‌متر",  price: 70,  img: "img/art/a09.jpg", w: 900, h: 671 },
        { code: "A10", title: "فریدون آو",     size: "۷۶ × ۵۷ سانتی‌متر",  price: 320, img: "img/art/a10.jpg", w: 900, h: 673 },
        { code: "A11", title: "فریدون آو",     size: "۷۶ × ۵۷ سانتی‌متر",  price: 320, img: "img/art/a11.jpg", w: 900, h: 669 },
        { code: "A12", title: "مسلمیان",       size: "۷۶ × ۵۶ سانتی‌متر",  price: 140, img: "img/art/a12.jpg", w: 670, h: 900 },
        { code: "A13", title: "علی نصیر",      size: "۷۶ × ۵۶ سانتی‌متر",  price: 90,  img: "img/art/a13.jpg", w: 599, h: 900 },
        { code: "A14", title: "قباد شیوا",     name: "پوستر تئاتر جهان سوم",     size: "۷۶ × ۵۶ سانتی‌متر",  price: 100, img: "img/art/a14.jpg", w: 642, h: 900 },
        { code: "A15", title: "نیکزاد نجومی",  size: "۵۰ × ۷۰ سانتی‌متر",  price: 150, img: "img/art/a15.jpg", w: 645, h: 900 },
        { code: "A16", title: "فرشید مثقالی",  name: "پوستر فیلم دار",           size: "۱۰۰ × ۷۰ سانتی‌متر", price: 180, img: "img/art/a16.jpg", w: 625, h: 900 },
        { code: "A17", title: "آیدین آغداشلو", name: "پوستر فیلم تیغ و ابریشم",  size: "۵۰ × ۷۰ سانتی‌متر",  price: 90,  img: "img/art/a17.jpg", w: 635, h: 900 },
        { code: "A18", title: "بهشتی",         name: "پوستر فیلم صادق کرده",     size: "۵۰ × ۷۰ سانتی‌متر",  price: 40,  img: "img/art/a18.jpg", w: 640, h: 900 },
        { code: "A19", title: "مرتضی ممیز",    name: "پوستر فیلم اجاره‌نشین‌ها", size: "۵۰ × ۷۰ سانتی‌متر",  price: 50,  img: "img/art/a19.jpg", w: 599, h: 900 },
        { code: "A20", title: "آیدین آغداشلو",   size: "۵۶ × ۷۶ سانتی‌متر",   price: 900, img: "img/art/a20.jpg", w: 476, h: 640 },
        { code: "A21", title: "هبال تاژاندره",   size: "۱۶۰ × ۱۹۰ سانتی‌متر", price: 200, img: "img/art/a21.jpg", w: 512, h: 640 },
        { code: "A22", title: "یاسمن عطایی",     size: "۱۸۰ × ۱۲۰ سانتی‌متر", price: 140, img: "img/art/a22.jpg", w: 640, h: 461 },
        { code: "A23", title: "میلاد شفائی",     size: "۱۰۰ × ۷۰ سانتی‌متر",  price: 20,  img: "img/art/a23.jpg", w: 471, h: 640, sold: true },
        { code: "F1", title: "فرامرز (هشوار)", size: "A4", year: "۱۴۰۴",                   price: 20,  img: "img/art/f1.jpg", w: 769, h: 1000 },
        { code: "F2", title: "فرامرز (هشوار)", size: "A4", year: "۱۴۰۴",                   price: 20,  img: "img/art/f2.jpg", w: 761, h: 1000 },
        { code: "F3", title: "فرامرز (هشوار)", size: "۴۰ × ۳۰ سانتی‌متر", year: "۱۴۰۴",   price: 32,  img: "img/art/f3.jpg", w: 784, h: 1000 },
        { code: "F4", title: "فرامرز (هشوار)", size: "۱۳۰ × ۲۰۰ سانتی‌متر", year: "۲۰۲۱", price: 160, img: "img/art/f4.jpg", w: 660, h: 1000 },
        { code: "A37", title: "محمد فاسونکی", size: "۵۵ × ۷۵ سانتی‌متر", year: "۱۳۷۵", price: 250, img: "img/art/a37.jpg", w: 689, h: 1000 },
        { code: "A38", title: "مهدی حسینی", edition: "۳۷ از ۹۹", year: "۲۰۱۵", price: 18, img: "img/art/a38.jpg", w: 887, h: 1000 },
        { code: "A24", group: "کالکشن زمستان سرگردان", title: "بیتا فیاضی",       size: "۲۷ × ۲۰ سانتی‌متر", price: 18, img: "img/art/a24.jpg", w: 640, h: 427 },
        { code: "A25", group: "کالکشن زمستان سرگردان", title: "فریدون آو",        size: "۲۷ × ۲۰ سانتی‌متر", price: 30, img: "img/art/a25.jpg", w: 1000, h: 715 },
        { code: "A26", group: "کالکشن زمستان سرگردان", title: "بهزاد حاتم",       size: "۲۰ × ۲۷ سانتی‌متر", price: 15, img: "img/art/a26.jpg", w: 462, h: 640 },
        { code: "A27", group: "کالکشن زمستان سرگردان", title: "آیدین آغداشلو",    size: "۲۰ × ۲۷ سانتی‌متر", price: 70, img: "img/art/a27.jpg", w: 441, h: 640 },
        { code: "A28", group: "کالکشن زمستان سرگردان", title: "پارسا پورابراهیم", size: "۲۰ × ۲۷ سانتی‌متر", price: 7,  img: "img/art/a28b.jpg", w: 767, h: 1000 },
        { code: "A29", group: "کالکشن زمستان سرگردان", title: "مرتضی پورحسینی",   size: "۲۰ × ۲۷ سانتی‌متر", price: 10, img: "img/art/a29.jpg", w: 452, h: 640 },
        { code: "A30", group: "کالکشن زمستان سرگردان", title: "محسن احمدوند",     size: "۲۰ × ۲۷ سانتی‌متر", price: 9,  img: "img/art/a30.jpg", w: 422, h: 573 },
        { code: "A31", group: "کالکشن زمستان سرگردان", title: "شایا شهرستانی",    size: "۲۰ × ۲۷ سانتی‌متر", price: 9,  img: "img/art/a31.jpg", w: 480, h: 640 },
        { code: "A32", group: "کالکشن زمستان سرگردان", title: "امیر فرهاد",       size: "۲۰ × ۲۷ سانتی‌متر", price: 9,  img: "img/art/a32.jpg", w: 480, h: 640 },
        { code: "A33", group: "کالکشن زمستان سرگردان", title: "امیر فرهاد",       size: "۲۰ × ۲۷ سانتی‌متر", price: 9,  img: "img/art/a33.jpg", w: 480, h: 640 },
        { code: "A34", group: "کالکشن زمستان سرگردان", title: "پریوش گنجی",       size: "۲۰ × ۲۷ سانتی‌متر", price: 18, img: "img/art/a34.jpg", w: 465, h: 640 },
        { code: "A35", group: "کالکشن زمستان سرگردان", title: "بهناز قاسمی",      size: "۲۷ × ۲۰ سانتی‌متر", price: 9,  img: "img/art/a35.jpg", w: 560, h: 427 },
        { code: "A36", group: "کالکشن زمستان سرگردان", title: "ناهید بهبودیان",   size: "۲۷ × ۲۰ سانتی‌متر", price: 9,  img: "img/art/a36.jpg", w: 640, h: 480 },
        { code: "Z1", group: "علیرضا عزیزی · DAR BE DAR", title: "علیرضا عزیزی", sub: "DBD-P03-A01", size: "۵۰ × ۵۰ سانتی‌متر", medium: "سیلک‌اسکرین", edition: "۳", price: 45, img: "img/azizi/z1.jpg", w: 1000, h: 991 },
        { code: "Z2", group: "علیرضا عزیزی · DAR BE DAR", title: "علیرضا عزیزی", sub: "DBD-P03-A02", size: "۵۰ × ۵۰ سانتی‌متر", medium: "سیلک‌اسکرین", edition: "۵", price: 75, img: "img/azizi/z2.jpg", w: 1000, h: 1000 },
        { code: "Z3", group: "علیرضا عزیزی · DAR BE DAR", title: "علیرضا عزیزی", sub: "DBD-P03-A03", size: "۵۰ × ۵۰ سانتی‌متر", medium: "سیلک‌اسکرین", edition: "۴", price: 60, img: "img/azizi/z3.jpg", w: 1000, h: 995 },
        { code: "Z4", group: "علیرضا عزیزی · DAR BE DAR", title: "علیرضا عزیزی", sub: "DBD-P03-A04", size: "۵۰ × ۵۰ سانتی‌متر", medium: "سیلک‌اسکرین", edition: "۴", price: 80, img: "img/azizi/z4.jpg", w: 1000, h: 998 }
      ]
    },
    {
      id: "rugs",
      accent: "#8c4a22", motif: "rug", tagline: "گبه و سفره‌ی دست‌باف",
      nav: "فرش",
      title: "فرش",
      brand: "مجموعه‌ی ذوالفقاری ۱۳۵۰",
      note: "گبه و سره",
      logo: "img/brand/zolfaghari.png", logoW: 351, logoH: 200,
      layout: "wide",
      items: [
        { code: "R1", title: "گبه شیراز چله پشم",            age: "۳۵ سال", size: "۱۰۶ × ۱۳۹", price: 118, img: "img/rugs/r01.jpg", w: 640, h: 427 },
        { code: "R2", title: "گبه شیراز ترنج خطی",           age: "۵۰ سال", size: "۱۰۰ × ۱۹۰", price: 150, img: "img/rugs/r02.jpg", w: 640, h: 427 },
        { code: "R3", title: "گبه قشقایی لاکی",              age: "نوبافت", size: "۱۷۴ × ۲۱۲",      price: 162, img: "img/rugs/r03.jpg", w: 640, h: 427 },
        { code: "R4", title: "گبه شیراز ۲ ترنج",             age: "۷۰ سال", size: "۱۱۰ × ۱۷۰", price: 250, img: "img/rugs/r04.jpg", w: 640, h: 427 },
        { code: "R5", title: "گبه شیراز نقش محرمات رنگی",    age: "۴۰ سال", size: "۱۶۰ × ۱۰۰", price: 137, img: "img/rugs/r05.jpg", w: 640, h: 427 },
        { code: "R6", title: "گبه شیراز خشتی ریز",           age: "۷۰ سال", size: "۱۰۲ × ۱۴۶", price: 240, img: "img/rugs/r06.jpg", w: 640, h: 427 },
        { code: "R7", title: "گبه نوبافت قشقایی طرح شیر سنگی", age: "نوبافت", size: "۱۵۰ × ۱۰۰",    price: 80,  img: "img/rugs/r07.jpg", w: 640, h: 427, sold: true },
        { code: "R8", title: "سفره کامو نقش محرمات",          age: "۸۰ سال", size: "۱۲۰ × ۱۱۰", price: 250, img: "img/rugs/r08.jpg", w: 640, h: 427 }
      ]
    },
    {
      id: "added",
      accent: "#3f5a70", motif: "steel", tagline: "آبجکت‌های استیل",
      nav: "ادد",
      title: "ادد",
      brand: "ادد · تیم طراحی بوم",
      note: "کالکشن جدید آبجکت‌های استیل",
      logo: "img/brand/added.png", logoW: 1087, logoH: 221,
      layout: "grid sq",
      items: [
        { code: "D1",  title: "NEW SOFA",                 specs: ["۱۴۶ × ۷۵ · ارتفاع ۵۰"],                                           price: 210, img: "img/added/d01.jpg", w: 1000, h: 667 },
        { code: "D2",  title: "4-LEVEL STAND",            specs: ["۱۲۰ × ۳۰ · ارتفاع ۸۵", "استیل ضد زنگ"],                            price: 85,  img: "img/added/d02.jpg", w: 1000, h: 1000 },
        { code: "D7",  title: "CYLINDER COFFEE",          specs: ["۷۸ × ۳۰", "استیل ضد زنگ"],                                         price: 95,  img: "img/added/d07.jpg", w: 1000, h: 667 },
        { code: "D10", title: "HANGING MIRROR OBJECT",    specs: ["۹۰ × ۳۰", "استیل ضد زنگ"],                                         price: 60,  img: "img/added/d10.jpg", w: 667,  h: 1000 },
        { code: "D11", title: "CUBE TV CONSOLE",          specs: ["۲۱۳ × ۴۰ × ۳۵", "استیل ضد زنگ"],                                   price: 145, img: "img/added/d11.jpg", w: 1000, h: 750 },
        { code: "D12", title: "CURVED MIRROR",            specs: ["استیل ضد زنگ"],                                                   price: 98,  img: "img/added/d12.jpg", w: 750,  h: 1000 },
        { code: "D14", title: "MIRROR / MATTE PARTITION", specs: ["استیل ضد زنگ"],                                                   price: 355, img: "img/added/d14.jpg", w: 908,  h: 1000 },
        { code: "D15", title: "CONE SIDE",                specs: ["استیل ضد زنگ"],                                                   price: 95,  img: "img/added/d15.jpg", w: 800,  h: 1000 },
        { code: "D16", title: "CONE DINING",              specs: ["استیل ضد زنگ"],                                                   price: 190, img: "img/added/d16.jpg", w: 914,  h: 1000 },
        { code: "D17", title: "ADDED PLAY TIC TAC TOE",   specs: [],                                                                 price: 45,  img: "img/added/d17.jpg", w: 750,  h: 1000 },
        { code: "D18", title: "STRIPED SEAT",             specs: ["۱۸۰ × ۴۵ · ارتفاع ۵۰", "فلز آبکاری‌شده"],                          price: 120, img: "img/added/d18.jpg", w: 1000, h: 750 },
        { code: "D19", title: "ADDED PLAY PING",          specs: ["۱۸۶ × ۹۰", "استیل ضد زنگ"],                                        price: 195, img: "img/added/d19.jpg", w: 1000, h: 667 },
        { code: "D23", title: "BOOK HOLDER",              specs: ["۲۵ × ۲۵ · ارتفاع ۲۲", "استیل"],                                    price: 6,   img: "img/added/d23b.jpg", w: 1000, h: 1000 },
        { code: "D20", group: "WASSILY CHAIR FAMILY", title: "ARMCHAIR",    specs: ["رنگ‌ها: مشکی و نارنجی"], price: 85,  img: "img/added/d20.jpg", w: 1000, h: 667 },
        { code: "D21", group: "WASSILY CHAIR FAMILY", title: "TABLE CHAIR", specs: ["رنگ‌ها: مشکی و نارنجی"], price: 80,  img: "img/added/d21.jpg", w: 914,  h: 1000 },
        { code: "D22", group: "WASSILY CHAIR FAMILY", title: "THE WASSILY", specs: ["رنگ‌ها: مشکی و نارنجی"], price: 110, img: "img/added/d22.jpg", w: 667,  h: 1000 },

        // ── از کاتالوگ ADDED OCTOBER (آذر ۱۴۰۵) ──
        // سری وایرفریم: قیمت کارت برای نسخه‌ی کروم است (همان که در عکس است)؛ قیمت رنگی در مشخصات آمده
        { code: "D25", group: "WIREFRAME SERIES", title: "STANDARD-M",      specs: ["۳۵ × ۳۵ · ارتفاع ۳۵", "کروم", "رنگی: ۸٬۹۰۰٬۰۰۰ تومان"],   details: ["رنگ‌ها: کرم، کبالتی، آبی ابری، مشکی، قرمز، کروم"], price: 9.9,  img: "img/added/d25.jpg", w: 1000, h: 1000 },
        { code: "D26", group: "WIREFRAME SERIES", title: "STANDARD-L",      specs: ["۷۰ × ۳۵ · ارتفاع ۳۵", "کروم", "رنگی: ۱۲٬۹۰۰٬۰۰۰ تومان"],  details: ["رنگ‌ها: کرم، کبالتی، آبی ابری، مشکی، قرمز، کروم"], price: 14.5, img: "img/added/d26.jpg", w: 1000, h: 1000 },
        { code: "D27", group: "WIREFRAME SERIES", title: "STANDARD-M-HALF", specs: ["۳۵ × ۳۵ · ارتفاع ۱۷٫۵", "کروم", "رنگی: ۷٬۹۰۰٬۰۰۰ تومان"], details: ["رنگ‌ها: کرم، کبالتی، آبی ابری، مشکی، قرمز، کروم"], price: 8.9,  img: "img/added/d27.jpg", w: 1000, h: 1000 },
        { code: "D28", group: "WIREFRAME SERIES", title: "SLIM-L",          specs: ["۷۰ × ۲۷ · ارتفاع ۱۷٫۵", "کروم", "رنگی: ۹٬۱۰۰٬۰۰۰ تومان"], details: ["مناسب نصب روی دیوار", "رنگ‌ها: کرم، کبالتی، آبی ابری، مشکی، قرمز، کروم"], price: 10.1, img: "img/added/d28.jpg", w: 1000, h: 1000 },
        { code: "D29", group: "WIREFRAME SERIES", title: "SLIM-L-HALF",     specs: ["۳۵ × ۲۷ · ارتفاع ۱۷٫۵", "کروم", "رنگی: ۷٬۳۰۰٬۰۰۰ تومان"], details: ["مناسب نصب روی دیوار", "رنگ‌ها: کرم، کبالتی، آبی ابری، مشکی، قرمز، کروم"], price: 8.3,  img: "img/added/d29.jpg", w: 1000, h: 1000 },

        { code: "D30", group: "COSMOS FAMILY", title: "COSMOS STOOL", sub: "رنگی", specs: ["۴۳ × ۲۷ · ارتفاع ۴۶", "لوله‌ی آهنی با رنگ الکترواستاتیک"],  details: ["رنگ‌ها: کرم، مشکی، کبالتی، قرمز، سبز تیره، آبی ابری، زیتونی، نارنجی"], price: 11.1, img: "img/added/d30.jpg", w: 1000, h: 1000 },
        { code: "D31", group: "COSMOS FAMILY", title: "COSMOS STOOL", sub: "استیل", specs: ["۴۳ × ۲۷ · ارتفاع ۴۶", "استیل"],                                 price: 32,   img: "img/added/d31.jpg", w: 1000, h: 1000 },
        { code: "D32", group: "COSMOS FAMILY", title: "COSMOS BENCH", sub: "رنگی", specs: ["۱۱۴ × ۲۷ · ارتفاع ۴۶", "لوله‌ی آهنی با رنگ الکترواستاتیک"], details: ["رنگ‌ها: کرم، مشکی، کبالتی، قرمز، سبز تیره، آبی ابری، زیتونی، نارنجی"], price: 15.9, img: "img/added/d32.jpg", w: 1000, h: 1000 },
        { code: "D33", group: "COSMOS FAMILY", title: "COSMOS BENCH", sub: "استیل", specs: ["۱۱۴ × ۲۷ · ارتفاع ۴۶", "استیل"],                                price: null, img: "img/added/d33.jpg", w: 1000, h: 1000 },

        { code: "D34", group: "STOOL · STORAGE · STRUCTURE", title: "TANK STOOL",       specs: ["۳۰ × ۳۵ · ارتفاع ۴۵", "آهن با رنگ الکترواستاتیک", "نسخه‌ی استیل: ۳۶٬۰۰۰٬۰۰۰ تومان"], details: ["رنگ‌ها: کبالتی، مشکی، کرم، قرمز، نارنجی، زیتونی"], price: 12.1, img: "img/added/d34.jpg", w: 823, h: 1000 },
        { code: "D35", group: "STOOL · STORAGE · STRUCTURE", title: "MAGAZINE RACK",    specs: ["۳۳ × ۳۳ · ارتفاع ۴۰", "آهن با رنگ الکترواستاتیک"],                                   details: ["رنگ‌ها: کبالتی، مشکی، کرم، قرمز، نارنجی، زیتونی"], price: 13.5, img: "img/added/d35.jpg", w: 823, h: 1000 },
        { code: "D36", group: "STOOL · STORAGE · STRUCTURE", title: "A-B-C SIDE TABLE", specs: ["۶۰ × ۳۵ · ارتفاع ۲۵", "آهن با رنگ الکترواستاتیک و استیل ضد زنگ"],                     details: ["رنگ‌ها: کرم، کبالتی، نارنجی، زرد لیمویی"], price: null, img: "img/added/d36.jpg", w: 823, h: 1000 },

        { code: "D37", group: "INFINITY MIRROR", title: "INFINITY MIRROR", sub: "PETITE", specs: ["ارتفاع ۲۷ · عرض ۵۷", "تخته‌چندلایی رنگ‌شده"],  details: ["رنگ‌ها: کرم، مشکی، کبالتی، قرمز، سبز، زرد، نارنجی"], price: 10.9, img: "img/added/d37.jpg", w: 1000, h: 1000 },
        { code: "D38", group: "INFINITY MIRROR", title: "INFINITY MIRROR", sub: "MEDIUM", specs: ["ارتفاع ۴۰ · عرض ۷۰", "تخته‌چندلایی رنگ‌شده"],  details: ["رنگ‌ها: کرم، مشکی، کبالتی، قرمز، سبز، زرد، نارنجی"], price: 15.5, img: "img/added/d38.jpg", w: 1000, h: 1000 },
        { code: "D39", group: "INFINITY MIRROR", title: "INFINITY MIRROR", sub: "PUFF",   specs: ["ارتفاع ۶۰ · عرض ۱۰۰", "تخته‌چندلایی رنگ‌شده"], details: ["رنگ‌ها: کرم، مشکی، کبالتی، قرمز، سبز، زرد، نارنجی"], price: 18.5, img: "img/added/d39.jpg", w: 1000, h: 1000 },

        { code: "D40", group: "TRIO / DUO STAND", title: "TRIO STAND", specs: ["۴۰ × ۳۰ · ارتفاع ۸۲", "استیل ضد زنگ"], price: 35.9, img: "img/added/d40.jpg", w: 1000, h: 1000 },
        { code: "D41", group: "TRIO / DUO STAND", title: "DUO STAND",  specs: ["۴۰ × ۳۰ · ارتفاع ۴۲", "استیل ضد زنگ"], price: 24.9, img: "img/added/d41.jpg", w: 1000, h: 1000 },

        { code: "D42", group: "ST-FRAME FAMILY", title: "ST SIDE TABLE",     specs: ["۳۰ × ۳۰ · ارتفاع ۳۰", "استیل ضد زنگ"],   price: 33.9, img: "img/added/d42.jpg", w: 1000, h: 1000 },
        { code: "D43", group: "ST-FRAME FAMILY", title: "ST COFFEE TABLE-S", specs: ["۱۰۰ × ۱۰۰ · ارتفاع ۳۰", "استیل ضد زنگ"], price: 99.9, img: "img/added/d43.jpg", w: 1000, h: 1000 },
        { code: "D44", group: "ST-FRAME FAMILY", title: "ST COFFEE TABLE-R", specs: ["۱۲۴ × ۵۰ · ارتفاع ۳۰", "استیل ضد زنگ"],  price: 93.9, img: "img/added/d44.jpg", w: 1000, h: 1000 },

        { code: "D45", group: "JOINT FAMILY", title: "JOINT DINING", specs: ["۲۲۰ × ۱۰۰ × ۷۵", "استیل ضد زنگ"], price: 210, img: "img/added/d09.jpg", w: 1000, h: 667 },
        { code: "D9",  group: "JOINT FAMILY", title: "JOINT DINING", specs: ["۲۰۰ × ۱۰۰ × ۷۵", "استیل ضد زنگ"], price: 195, img: "img/added/d09.jpg", w: 1000, h: 667 },
        { code: "D8",  group: "JOINT FAMILY", title: "JOINT COFFEE", specs: ["۱۰۰ × ۱۰۰ × ۳۰", "استیل ضد زنگ"], price: 120, img: "img/added/d08.jpg", w: 1000, h: 667 },
        { code: "D46", group: "JOINT FAMILY", title: "JOINT BOX",    specs: ["۴۶ × ۴۱ · ارتفاع ۸۳", "استیل ضد زنگ"], price: 85, img: "img/added/d46.jpg", w: 1000, h: 1000 },

        // قفسه‌ی دیواری ماژولار: D3 تا D6 ترکیب‌های آماده‌اند؛ D47 تا D52 قطعه‌های جدا طبق کاتالوگ
        { code: "D3",  group: "MODULAR WALL SHELF", title: "MODULAR SHELF", specs: ["استیل ضد زنگ"],                                                price: 210, img: "img/added/d03.jpg", w: 750,  h: 1000 },
        { code: "D4",  group: "MODULAR WALL SHELF", title: "MODULAR SHELF", specs: ["طبقه‌ها: ۱ × ۱۵۶، ۱ × ۲۳۰، ۴ × ۸۲ سانتی‌متر", "استیل ضد زنگ"], price: 154, img: "img/added/d04.jpg", w: 1000, h: 1000 },
        { code: "D5",  group: "MODULAR WALL SHELF", title: "MODULAR SHELF", specs: ["طبقه‌ها: ۳ × ۸۲، ۱ × ۲۳۰، ۲ × ۱۵۶ سانتی‌متر", "استیل ضد زنگ"], price: 162, img: "img/added/d05.jpg", w: 1000, h: 1000 },
        { code: "D6",  group: "MODULAR WALL SHELF", title: "MODULAR SHELF", specs: ["طبقه‌ها: ۲ × ۱۲۰، ۱ × ۶۴ سانتی‌متر", "استیل ضد زنگ"],           price: 64,  img: "img/added/d06.jpg", w: 1000, h: 667 },
        { code: "D47", group: "MODULAR WALL SHELF", title: "S6 BRACKET",   specs: ["ارتفاع ۲۳", "قیمت هر عدد"],                    desc: "قیمت نهایی قفسه = جمع قیمت طبقه‌های انتخابی + براکت‌های طبقه‌ی اول. براکت فقط برای طبقه‌ی اول حساب می‌شود.", price: 0.9,  img: "img/added/d03.jpg", w: 750, h: 1000 },
        { code: "D48", group: "MODULAR WALL SHELF", title: "S6-64 SHELF",  specs: ["طول ۶۴ · عمق ۲۶", "استیل ضد زنگ"], details: ["براکت لازم برای طبقه‌ی اول: ۲"], desc: "قیمت نهایی قفسه = جمع قیمت طبقه‌های انتخابی + براکت‌های طبقه‌ی اول.", price: 17.9, img: "img/added/d03.jpg", w: 750, h: 1000 },
        { code: "D49", group: "MODULAR WALL SHELF", title: "S6-82 SHELF",  specs: ["طول ۸۲ · عمق ۲۶", "استیل ضد زنگ"], details: ["براکت لازم برای طبقه‌ی اول: ۲"], desc: "قیمت نهایی قفسه = جمع قیمت طبقه‌های انتخابی + براکت‌های طبقه‌ی اول.", price: 20.9, img: "img/added/d03.jpg", w: 750, h: 1000 },
        { code: "D50", group: "MODULAR WALL SHELF", title: "S6-120 SHELF", specs: ["طول ۱۲۰ · عمق ۲۶", "استیل ضد زنگ"], details: ["براکت لازم برای طبقه‌ی اول: ۳"], desc: "قیمت نهایی قفسه = جمع قیمت طبقه‌های انتخابی + براکت‌های طبقه‌ی اول.", price: 21.9, img: "img/added/d03.jpg", w: 750, h: 1000 },
        { code: "D51", group: "MODULAR WALL SHELF", title: "S6-156 SHELF", specs: ["طول ۱۵۶ · عمق ۲۶", "استیل ضد زنگ"], details: ["براکت لازم برای طبقه‌ی اول: ۳"], desc: "قیمت نهایی قفسه = جمع قیمت طبقه‌های انتخابی + براکت‌های طبقه‌ی اول.", price: 28.5, img: "img/added/d03.jpg", w: 750, h: 1000 },
        { code: "D52", group: "MODULAR WALL SHELF", title: "S6-230 SHELF", specs: ["طول ۲۳۰ · عمق ۲۶", "استیل ضد زنگ"], details: ["براکت لازم برای طبقه‌ی اول: ۴"], desc: "قیمت نهایی قفسه = جمع قیمت طبقه‌های انتخابی + براکت‌های طبقه‌ی اول.", price: 39.5, img: "img/added/d03.jpg", w: 750, h: 1000 },

        { code: "D53", group: "COLLABORATIONS", title: "JOOJE", type: "ابزار نوشتن / آبجکت", specs: ["بدنه ۴٫۸ سانتی‌متر · پایه ۷ × ۷ × ۳", "بدنه‌ی آلومینیوم، پایه‌ی چوبی"], designer: "وحید گودرزی", year: "۲۰۲۵", details: ["همکاری مفهومی: Art Researcher", "تولید: ادد"], price: 12.3, img: "img/added/d53.jpg", w: 823, h: 1000 },
        { code: "D24", group: "COLLABORATIONS", title: "LIOR COMB", specs: ["۱۰ × ۶ سانتی‌متر · ضخامت ۳ میلی‌متر", "استیل ضد زنگ"], details: ["همکاری با Juniper"], price: 4.2, img: "img/added/d24.jpg", w: 750, h: 1000 }
      ]
    },
    {
      id: "maghaaze",
      accent: "#d6336c", motif: "dots", tagline: "پاپ‌آرت Seletti",
      nav: "مغازه",
      title: "مغازه",
      brand: "مغازه · MAGHAAZE",
      logo: "img/brand/maghaaze.png", logoW: 268, logoH: 240,
      note: "آبجکت‌های Seletti با زبان بصری پاپ‌آرت",
      layout: "grid sq",
      items: [
        { code: "M1",  title: "Seletti x Toilet Paper Plate",                 specs: ["قیمت هر عدد"],            price: 10,  img: "img/maghaaze/m01.jpg", w: 800,  h: 800 },
        { code: "M2",  title: "Seletti x Toilet Paper Bowl",                  specs: ["قیمت هر عدد"],            price: 10,  img: "img/maghaaze/m02.jpg", w: 1000, h: 1000 },
        { code: "M3",  title: "Ceramic Moka Pot",                             specs: [],                         price: 16,  img: "img/maghaaze/m03.jpg", w: 1000, h: 973 },
        { code: "M4",  title: "Kitchen Towel",                                specs: ["قیمت هر عدد"],            price: 5,   img: "img/maghaaze/m04.jpg", w: 640,  h: 548 },
        { code: "M5",  title: "Seletti x Diesel Machine Collection Plate Large",  specs: ["قیمت هر عدد"],        price: 15,  img: "img/maghaaze/m05.jpg", w: 590,  h: 590 },
        { code: "M6",  title: "Seletti x Diesel Machine Collection Plate Medium", specs: ["قیمت هر عدد"],        price: 15,  img: "img/maghaaze/m05.jpg", w: 590,  h: 590 },
        { code: "M7",  title: "Seletti x Diesel Machine Collection Plate Small",  specs: ["قیمت هر عدد"],        price: 13,  img: "img/maghaaze/m05.jpg", w: 590,  h: 590 },
        { code: "M8",  title: "Seletti x Diesel Machine Collection Plate",    specs: ["قیمت هر عدد"],            price: 15,  img: "img/maghaaze/m08.jpg", w: 1000, h: 1000 },
        { code: "M9",  title: "Seletti Pie Plate Medium",                     specs: ["قیمت هر عدد"],            price: 15,  img: "img/maghaaze/m09.jpg", w: 841,  h: 1000 },
        { code: "M10", title: "Seletti Pie Plate Small",                      specs: ["قیمت هر عدد"],            price: 13,  img: "img/maghaaze/m09.jpg", w: 841,  h: 1000 },
        { code: "M11", title: "Seletti x Diesel Machine Collection Decorative Jar Large", specs: [],             price: 16,  img: "img/maghaaze/m11.jpg", w: 224,  h: 224 },
        { code: "M12", title: "Seletti x Diesel Machine Collection Decorative Jar Small", specs: [],             price: 13,  img: "img/maghaaze/m12.jpg", w: 1000, h: 1000 },
        { code: "M13", title: "Seletti Hybrid Soup Plate",                    specs: [],                         price: 16,  img: "img/maghaaze/m13.jpg", w: 1000, h: 500 },
        { code: "M14", title: "Seletti x Toilet Paper China Plate",           specs: [],                         price: 16,  img: "img/maghaaze/m14.jpg", w: 1000, h: 500 },
        { code: "M15", title: "Seletti x Pantone Magazine Holder",            specs: [],                         price: 16,  img: "img/maghaaze/m15.jpg", w: 640,  h: 640 },
        { code: "M16", title: "Seletti Plate Mat",                            specs: [],                         price: 10,  img: "img/maghaaze/m16.jpg", w: 447,  h: 447 },
        { code: "M17", title: "Seletti Decorative Spaceship",                 specs: [],                         price: 42,  img: "img/maghaaze/m17.jpg", w: 1000, h: 1000 },
        { code: "M18", title: "Seletti Egg Lighting",                         specs: [],                         price: 30,  img: "img/maghaaze/m18.jpg", w: 1000, h: 500 },
        { code: "M19", title: "Seletti Ceramic Lighting",                     specs: ["قیمت هر عدد"], price: 40,  img: "img/maghaaze/m19.jpg", w: 814,  h: 1000 },
        { code: "M20", title: "Seletti Vibrant Lamp Wire",                    specs: ["۵ متری", "قیمت هر عدد"],  price: 7.5, img: "img/maghaaze/m20.jpg", w: 791,  h: 1000 },
        { code: "M21", title: "Crystal Candle Holder",                        specs: ["قیمت هر عدد"],            price: 30,  img: "img/maghaaze/m21.jpg", w: 1000, h: 500 },
        { code: "M22", title: "Seletti Ceiling Lighting",                     specs: [],                         price: 40,  img: "img/maghaaze/m22.jpg", w: 616,  h: 462 },
        { code: "M23", title: "Seletti Table Lamp",                           specs: [],                         price: 40,  img: "img/maghaaze/m23.jpg", w: 334,  h: 552 },
        { code: "M24", title: "آرش نظری", sub: "بدون عنوان", specs: ["۱۰۰ × ۱۷۰ سانتی‌متر", "چاپ دیجیتال روی استیل ضد زنگ", "سال تولید ۲۰۱۱"], price: null, priceText: ["۶٬۰۰۰", "دلار"], img: "img/maghaaze/m24.jpg", w: 1000, h: 588 },
        { code: "M25", title: "Devialet Phantom I 108 dB Gold", specs: ["Devialet", "Contemporary"], price: null, priceText: ["۲٬۰۰۰", "دلار"], img: "img/maghaaze/m25.jpg", w: 979, h: 800 }
      ]
    },
    {
      id: "cooh",
      accent: "#9a6a2e", motif: "wood", tagline: "چوب راش و فلز",
      nav: "کووه",
      title: "کووه",
      brand: "کووه · COOH",
      note: "آبجکت‌های چوب راش و فلز",
      logo: "img/brand/cooh.png", logoW: 943, logoH: 221,
      layout: "grid sq",
      items: [
        { code: "C1",  title: "DONUT",                         specs: ["۱۸ × ۶ سانتی‌متر", "چوب راش"],                  price: 7.8,  img: "img/cooh/c01.jpg", w: 750, h: 1000 },
        { code: "C2",  title: "DONUT", sub: "آبی",             specs: ["۱۸ × ۶ سانتی‌متر", "چوب راش و رنگ پوششی"],      price: 9.8,  img: "img/cooh/c02.jpg", w: 752, h: 1000 },
        { code: "C3",  title: "DONUT", sub: "نارنجی",          specs: ["۱۸ × ۶ سانتی‌متر", "چوب راش و رنگ پوششی"],      price: 9.8,  img: "img/cooh/c03.jpg", w: 751, h: 1000 },
        { code: "C4",  title: "DONUT", sub: "کرم",             specs: ["۱۸ × ۶ سانتی‌متر", "چوب راش و رنگ پوششی"],      price: 9.8,  img: "img/cooh/c04.jpg", w: 750, h: 1000 },
        { code: "C5",  title: "DONUT",                         specs: ["۱۸ × ۶ سانتی‌متر", "آلومینیوم سالید"],          price: 39,   img: "img/cooh/c05.jpg", w: 752, h: 1000 },
        { code: "C6",  title: "1/8 BOOKEND",                   specs: ["۷ × ۷ سانتی‌متر", "آلومینیوم سالید"],           price: 16,   img: "img/cooh/c06.jpg", w: 750, h: 1000 },
        { code: "C7",  title: "1/8 BOOKEND", sub: "نارنجی",    specs: ["۷ × ۷ سانتی‌متر", "چوب راش و رنگ پوششی"],       price: 4.9,  img: "img/cooh/c10.jpg", w: 750, h: 1000 },
        { code: "C8",  title: "1/4 BOOKEND",                   specs: ["۱۴ × ۷ سانتی‌متر", "چوب راش"],                  price: 4.9,  img: "img/cooh/c07.jpg", w: 750, h: 1000 },
        { code: "C9",  title: "1/4 BOOKEND", sub: "قرمز",      specs: ["۱۴ × ۷ سانتی‌متر", "چوب راش و رنگ پوششی"],      price: 6.9,  img: "img/cooh/c08.jpg", w: 750, h: 1000 },
        { code: "C10", title: "1/4 BOOKEND", sub: "سفید",      specs: ["۱۴ × ۷ سانتی‌متر", "چوب راش و رنگ پوششی"],      price: 6.9,  img: "img/cooh/c09.jpg", w: 750, h: 1000 },
        { code: "C15", title: "1/4 BOOKEND", sub: "آبی",       specs: ["۱۴ × ۷ سانتی‌متر", "چوب راش و رنگ پوششی"],      price: 6.9,  img: "img/cooh/c14.jpg", w: 750, h: 1000 },
        { code: "C11", title: "LOLLIPOP KEYCHAINS", sub: "رنگی", specs: [],                                            price: 0.69, img: "img/cooh/c11.jpg", w: 750, h: 1000 },
        { code: "C12", title: "LOLLIPOP KEYCHAINS", sub: "کروم", specs: [],                                            price: 0.82, img: "img/cooh/c15.jpg", w: 750, h: 1000 },
        { code: "C13", title: "SEED-2 Aluminum",               specs: ["طول ۷ سانتی‌متر", "آلومینیوم"],                 price: 4.8,  img: "img/cooh/c12.jpg", w: 787, h: 1000 },
        { code: "C14", title: "UFO",                           specs: ["استیل ضد زنگ"],                                 price: 3.8,  img: "img/cooh/c13.jpg", w: 800, h: 1000 }
      ]
    }
  ],

  // برندهای بوم (بخش «برندهای بوم» پایین صفحه): [نام فارسی، نام لاتین، توضیح]
  participants: [
    ["ادد", "ADDED", "کالکشن جدید آبجکت‌های استیل"],
    ["مغازه", "MAGHAAZE", "آبجکت‌های Seletti"],
    ["کووه", "COOH", "آبجکت‌های چوب راش و فلز"],
    ["هایا استودیو", "Haya Studio", "آثار هنری"],
    ["علیرضا عزیزی", "Alireza Azizi", "آثار چاپی"],
    ["ذوالفقاری ۱۳۵۰", "Zolfaghari 1350", "فرش"],
    ["هشتاد و چهار", "84", "پوشاک"],          // املای فارسی منتظر تأیید
    ["د موک", "TheMoak", "عینک"],              // املای فارسی منتظر تأیید
    ["استودیو واریته", "Studio Variété", "پذیرایی"] // املای فارسی منتظر تأیید
  ]
};
