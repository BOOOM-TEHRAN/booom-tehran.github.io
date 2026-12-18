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
      id: "honareseda",
      accent: "#21476A", motif: "none", tagline: "سیستم‌های صوتی وینتیج",
      nav: "هنر صدا",
      title: "هنر صدا",
      brand: "هنر صدا · Stereo Honare Seda",
      logo: "img/brand/honareseda.png", logoW: 296, logoH: 400,
      note: "برند مهمان رویداد Then again · سیستم‌های صوتی",
      layout: "grid sq",
      items: [
        { code: "H1", title: "Bang & Olufsen SC80", type: "کنسول صوتی", designer: "منسوب به ژاکوب ینسن", material: "روکش چوب Rosewood و سازه‌ی فلزی", size: "عرض ۱۲۳ · ارتفاع ۷۶ · عمق ۴۰ سانتی‌متر", year: "اواخر دهه‌ی ۱۹۷۰ تا اوایل دهه‌ی ۱۹۸۰", specs: ["دانمارک"],
          desc: "یکی از مبلمان صوتی شاخص B&O که برای همراهی با سیستم رده‌بالای Beolab 8000 طراحی شده و از نمونه‌های جذاب مبلمان صوتی اروپایی در دوره‌ی طلایی های‌فای است. سبک طراحی آن به‌وضوح به جریان Mid-Century Modern در دهه‌ی ۱۹۷۰ و ۱۹۸۰ نزدیک است. این وسیله صرفاً یک میز نگهدارنده‌ی تجهیزات صوتی نیست؛ طراحی آن به‌عنوان یک مرکز موسیقی خانگی انجام شده که رادیو، گرامافون و آرشیو صفحه‌های گرام را در یک مجموعه‌ی واحد جای می‌دهد.",
          details: ["مدل SC 80 · شماره مدل ۲۰۵۶ (طبق کاتالوگ رسمی B&O سال ۱۹۸۳)", "فینیش اصلی: Rosewood", "طراحی‌شده برای سیستم پرچم‌دار Beolab 8000: Beomaster 8000، Beogram 8000، Beocord 8000 و بلندگوهای Beovox MS 150"],
          price: null, priceText: ["۲٬۰۰۰", "یورو"], img: "img/honareseda/h01.jpg", w: 1200, h: 800 },
        { code: "H2", title: "Bang & Olufsen Beogram 1202", type: "گرامافون تمام‌اتوماتیک", designer: "ژاکوب ینسن", size: "۴۴۰ × ۱۲۰ × ۳۳۰ میلی‌متر", year: "۱۹۷۲ تا ۱۹۷۴", specs: ["دانمارک"],
          desc: "یکی از گرامافون‌های زیبای کلاسیک و دانمارکی B&O که در اوایل دهه‌ی ۷۰ میلادی تولید شد. طراحی مینیمال ژاکوب ینسن، مکانیزم تمام‌اتوماتیک و سیستم خاص نگهداری صفحه، جایگاه جالبی در میان گرامافون‌های وینتیج این برند به آن داده است. صفحه‌گردان آلومینیومی آن با پایه‌های کوچک، صفحه‌ی وینیل را بدون نیاز به مت معمولی نگه می‌دارد. انتخاب اندازه‌ی صفحه و سرعت چرخش خودکار انجام می‌شود و بازوی دستگاه هم عملکرد اتوماتیک دارد. طراحی ساده، استفاده از چوب و آلومینیوم و تناسبات ظاهری، امضای طراحی ژاکوب ینسن است.",
          details: ["سرعت چرخش: ۳۳⅓ و ۴۵ دور", "انتقال نیرو: ترکیبی تسمه و هرزگرد", "موتور: AC سنکرون", "کارتریج: B&O SP14A", "نیروی عمودی سوزن: ۲ گرم", "تنظیم Anti-skating: داخلی", "وزن: حدود ۹ کیلوگرم", "مصرف برق: ۱۰ وات"],
          price: 260, img: "img/honareseda/h02.jpg", w: 1170, h: 811, imgs: ["img/honareseda/h02b.jpg", "img/honareseda/h02c.jpg", "img/honareseda/h02d.jpg"] },
        { code: "H3", title: "Telefunken Hymnus HiFi 5050", type: "رسیور استریو", size: "۶۱۸ × ۱۱۸ × ۳۰۰ میلی‌متر", year: "۱۹۷۳ تا ۱۹۷۶", specs: ["آلمان"],
          desc: "سری Hymnus از محصولات کلاسیک شرکت آلمانی Telefunken است. این دستگاه‌ها در دسته‌ی سیستم‌های صوتی یکپارچه و کنسولی قرار می‌گیرند و علاوه بر عملکرد صوتی، طراحی مبلمان‌مانند و زیبایی خاصی دارند. Hymnus 5050 در رده‌ی محصولات میان‌رده رو به بالای Telefunken در اوایل دهه‌ی ۷۰ قرار می‌گیرد.",
          details: ["نوع مدار: ترانزیستوری", "توان خروجی واقعی: ۳۰ وات × ۲ در ۴ اهم", "توان موسیقی: ۵۰ وات × ۲", "اعوجاج هارمونیک: کمتر از ۰٫۵٪", "پاسخ فرکانسی: ۲۰ هرتز تا ۱۰۰ کیلوهرتز", "وزن: حدود ۸ کیلوگرم", "تیونر استریو FM، MW، LW و SW", "هفت حافظه‌ی ایستگاه رادیویی FM", "ورودی فونو برای کارتریج MM", "ورودی Tape", "خروجی هدفون با دو اتصال", "امکان اتصال سه جفت اسپیکر", "کنترل مستقل Bass، Treble، Balance و Volume", "فیلترهای High و Low"],
          price: 180, img: "img/honareseda/h03.jpg", w: 1200, h: 800, imgs: ["img/honareseda/h03b.jpg", "img/honareseda/h03c.jpg", "img/honareseda/h03d.jpg", "img/honareseda/h03e.jpg"] },
        { code: "H4", title: "Canton GLE 470.2", sub: "یک جفت", type: "اسپیکر ایستاده", size: "ارتفاع ۹۶ · عرض ۱۹ · عمق ۲۹ سانتی‌متر", year: "۲۰۱۰ تا ۲۰۱۲", specs: ["ساخت آلمان"],
          desc: "از اسپیکرهای ایستاده‌ی سری GLE کانتون که بین سال‌های ۲۰۱۰ تا ۲۰۱۲ تولید شده و ساخت آلمان است. این مدل با هدف ارائه‌ی صدایی قدرتمند و متعادل در ابعاد نسبتاً جمع‌وجور طراحی شده است.",
          details: ["ساختار: ۲٫۵ راهه Bass Reflex", "ووفر: ۱۸۰ میلی‌متر آلومینیومی", "میدرنج: ۱۸۰ میلی‌متر آلومینیومی", "توییتر: ۲۵ میلی‌متر پارچه‌ای", "توان اسمی: ۱۱۰ وات · توان موسیقی: ۱۷۰ وات", "حساسیت: ۸۹٫۵ دسی‌بل · امپدانس: ۴ تا ۸ اهم", "پاسخ فرکانسی اعلامی: ۲۵ تا ۳۰٬۰۰۰ هرتز", "فرکانس کراس‌اوور: ۳۰۰ و ۳۲۰۰ هرتز", "وزن: ۱۴٫۹ کیلوگرم (هر عدد)", "بیس: نسبتاً عمیق، پرانرژی و مناسب موسیقی‌های ریتمیک", "میدرنج: شفاف و نسبتاً دقیق", "فرکانس بالا: جزئیات مناسب با توییتر پارچه‌ای", "داینامیک: توانایی مناسب در پخش موسیقی‌های پرتحرک", "صدای کلی: متمایل به صدای شفاف و پرانرژی با جزئیات خوب"],
          price: 220, img: "img/honareseda/h04b.jpg", w: 1200, h: 1200, imgs: ["img/honareseda/h04.jpg", "img/honareseda/h04c.jpg"] },
        { code: "H5", title: "Akai GX-266 MKII", type: "ریل‌به‌ریل خانگی", size: "۴۴۰ × ۴۷۰ × ۲۵۰ میلی‌متر", specs: ["ساخت ژاپن"],
          desc: "یکی از دستگاه‌های بسیار کمیاب ریل‌به‌ریل خانگی آکایی در نسل دستگاه‌های مجهز به هدهای کریستالی Glass & Crystal. این دستگاه برای علاقه‌مندان به صدای آنالوگ، ضبط و پخش نوارهای مغناطیسی و آرشیو موسیقی طراحی شده است. نکته‌ی مهم این مدل، استفاده از فناوری هدهای اختصاصی GX آکایی است که به دوام بالا و مقاومت در برابر سایش شهرت دارند.",
          details: ["سیستم ضبط: ۴ ترک، ۲ کانال استریو", "هدها: ۶ هد · نوع هد: GX Glass & Crystal", "تعداد موتور: ۳ موتور", "سرعت نوار: ۳¾ و ۷½ IPS", "حداکثر سایز حلقه: ۷ اینچ", "پاسخ فرکانسی: 30Hz تا 26kHz", "نسبت سیگنال به نویز: 62dB", "Wow & Flutter: 0.03% در سرعت ۷½", "قابلیت Auto Reverse در ضبط و پخش", "وزن: حدود ۱۸٫۷ کیلوگرم"],
          price: 450, img: "img/honareseda/h05.jpg", w: 1024, h: 1024 },
        { code: "H6", title: "Pioneer A-616", type: "آمپلی‌فایر استریو ترانزیستوری", size: "۴۲۰ × ۱۶۲ × ۴۳۵ میلی‌متر", year: "حدود ۱۹۸۷ تا ۱۹۹۲", specs: ["ژاپن"],
          desc: "یک آمپلی‌فایر استریوی ترانزیستوری از خانواده‌ی آمپلی‌فایرهای یکپارچه‌ی پایونیر که با طراحی کلاسیک ژاپنی و امکانات مناسب برای سیستم‌های Hi-Fi خانگی عرضه شده و در رده‌ی آمپلی‌فایرهای میان‌رده رو به بالای پایونیر در اواخر دهه‌ی ۸۰ میلادی قرار می‌گیرد. آمپلی‌فایر ژاپنی ارزشمند و قابل‌توجهی برای علاقه‌مندان به Hi-Fi و تجهیزات وینتیج، به‌خصوص به دلیل پشتیبانی از فونو MC و توان خروجی مناسب.",
          details: ["نوع مدار: ترانزیستوری، Class AB", "توان در ۸ اهم: ۷۰ وات × ۲ · در ۴ اهم: ۹۵ وات × ۲", "اعوجاج: THD ۰٫۰۰۵٪", "ضریب دمپینگ: ۲۰۰ در ۱ کیلوهرتز", "وزن: ۱۴ کیلوگرم", "ورودی فونو با پشتیبانی از کارتریج‌های MM و MC", "ورودی‌های CD، Tuner، Line و Tape", "خروجی هدفون", "پشتیبانی از دو جفت اسپیکر A و B", "مدار Direct برای مسیر سیگنال کوتاه‌تر", "کنترل Bass و Treble", "مدار Non-Switching Type II", "شاسی Honeycomb برای استحکام بیشتر و دفع حرارت"],
          price: 190, img: "img/honareseda/h06f.jpg", w: 1024, h: 1024, imgs: ["img/honareseda/h06g.webp", "img/honareseda/h06.jpg"] },
        { code: "H7", title: "Bose 901 Continental", sub: "یک جفت", type: "اسپیکر Direct / Reflecting", year: "حدود ۱۹۷۴ تا ۱۹۷۶", specs: ["آمریکا", "Series II"],
          desc: "یکی از خاص‌ترین و متفاوت‌ترین اسپیکرهای تاریخ کمپانی آمریکایی Bose که در دهه‌ی ۱۹۷۰ با طراحی آکوستیکی منحصربه‌فرد و ظاهر بسیار خاص Continental معرفی شد. این مدل صرفاً یک اسپیکر وینتیج معمولی نیست؛ بلکه یکی از مهم‌ترین تجربه‌های طراحی آکوستیکی در تاریخ Hi-Fi محسوب می‌شود. یک درایور در قسمت جلو و هشت درایور در قسمت پشت و زوایای کابینت قرار دارند؛ حدود ۱۱ درصد صدا به‌صورت مستقیم و ۸۹ درصد از طریق بازتاب از دیوارها به شنونده می‌رسد. هدف Bose ایجاد فضایی شبیه تجربه‌ی شنیدن موسیقی در سالن کنسرت بوده است.",
          details: ["سال معرفی سری 901: ۱۹۶۸ · مدل Continental: حدود ۱۹۷۴", "تعداد درایورها: ۹ عدد Full Range در هر کابینت", "قطر درایورها: ۴٫۵ اینچ", "امپدانس: ۸ اهم", "پاسخ فرکانسی: حدود 35Hz تا 20kHz", "حساسیت: حدود 90dB", "حداکثر توان اعلامی: ۱۰۰ وات", "وزن: حدود ۱۶ کیلوگرم", "صحنه‌ی صوتی بسیار گسترده", "حس حضور و فضای زنده‌ی موسیقی", "انتشار صدای متفاوت نسبت به اسپیکرهای متداول", "طراحی بسیار خاص و چشمگیر", "تجربه‌ی شنیداری جذاب برای موسیقی ارکسترال و اجرای زنده"],
          price: 400, img: "img/honareseda/h07f.jpg", w: 1024, h: 1024, imgs: ["img/honareseda/h07g.jpg", "img/honareseda/h07h.jpg", "img/honareseda/h07i.jpg", "img/honareseda/h07.jpg"] },
        { code: "H8", title: "Sansui AU-70", type: "آمپلی‌فایر لامپی", specs: ["سال معرفی ۱۹۶۴"],
          desc: "یکی از آمپلی‌فایرهای ارزشمند و خاص تاریخ کمپانی سنسویی که به‌واسطه‌ی طراحی لامپی، ساختار کلاسیک و جایگاهش در نسل اولیه‌ی تجهیزات Hi-Fi این شرکت اهمیت دارد. ارزش AU-70 صرفاً به توان خروجی محدود نمی‌شود؛ طراحی مهندسی، ترانسفورماتورهای اختصاصی و معماری لامپی آن، این مدل را به یکی از محصولات جذاب دوران طلایی Sansui تبدیل کرده است. برای استفاده‌ی امروزی، جفت کردن آن با اسپیکرهای حساسیت بالا و امپدانس مناسب پیشنهاد می‌شود؛ ۲۵ وات لامپی در صورت انتخاب درست اسپیکر می‌تواند عملکرد بسیار خوبی داشته باشد.",
          details: ["توان خروجی: ۲۵ وات × ۲", "امپدانس خروجی: ۸ و ۱۶ اهم", "پاسخ فرکانسی: 10Hz تا 80kHz", "وزن: ۱۳٫۷ کیلوگرم", "لامپ‌ها: ۴ عدد 7189 (خروجی)، ۳ عدد 12AX7، ۲ عدد 6AN8", "آرایش Push-Pull با لامپ‌های خروجی 7189 و بایاس Fixed Bias", "ترانسفورماتورهای خروجی اختصاصی Sansui", "مدار فیدبک منفی با مقدار کلی 26dB", "ورودی فونو با اکولایزر RIAA", "کنترل مستقل Bass و Treble برای هر کانال", "قابلیت Tone Defeat برای حذف مدار کنترل تُن", "دو نشانگر آنالوگ سطح خروجی صدا", "کنترل Blend برای تنظیم گستردگی تصویر استریو"],
          price: 370, img: "img/honareseda/h08.jpg", w: 1024, h: 1024, imgs: ["img/honareseda/h08b.jpg", "img/honareseda/h08c.jpg", "img/honareseda/h08d.jpg"] },
        { code: "H9", title: "Thorens TD-125 MKII", type: "گرامافون دستی", specs: ["دهه‌ی ۱۹۷۰"],
          desc: "یکی از گرامافون‌های شاخص و جدی کمپانی تورنس که در دهه‌ی ۱۹۷۰ با هدف ارائه‌ی پخش آنالوگ دقیق و کم‌نویز طراحی شد. این دستگاه از نظر مهندسی، تعلیق شاسی و امکانات کنترل سرعت، یکی از محصولات مهم و ارزشمند تاریخ این کمپانی محسوب می‌شود. ترکیب مهندسی دقیق، شاسی معلق، کنترل الکترونیکی سرعت و قابلیت نصب بازوهای حرفه‌ای، آن را به دستگاهی فراتر از یک گرامافون معمولی وینتیج تبدیل کرده است.",
          details: ["Floating Sub-Chassis: شاسی معلق با سیستم تعلیق فنری برای کاهش انتقال لرزش‌های محیط و موتور به صفحه و بازو", "Electronic Speed Control: کنترل الکترونیکی سرعت و امکان تنظیم دقیق دور موتور", "Heavy Platter: صفحه‌گردان سنگین و بالانس‌شده برای پایداری بهتر چرخش", "انتقال نیرو: Belt Drive · موتور: 16-Pole Synchronous", "سرعت چرخش: ۱۶⅔، ۳۳⅓ و ۴۵ دور", "تنظیم سرعت: ±۲ درصد · استروبوسکوپ روشن‌شونده", "صفحه‌گردان: آلیاژ غیرمغناطیسی روی، قطر ۳۰ سانتی‌متر، حدود ۳٫۲ کیلوگرم", "Wow & Flutter: حدود 0.06%", "وزن دستگاه: حدود ۱۴٫۵ کیلوگرم"],
          price: 390, img: "img/honareseda/h09.jpg", w: 1024, h: 1024, imgs: ["img/honareseda/h09b.jpg", "img/honareseda/h09c.jpg"] },
        { code: "H10", title: "Sansui SP-1700", sub: "یک جفت", type: "اسپیکر ۳ راهه", material: "کابینت چوب گردوی طبیعی", size: "۶۴۰ × ۴۲۵ × ۲۷۵ میلی‌متر", year: "اوایل دهه‌ی ۱۹۷۰", specs: ["ژاپن"],
          desc: "یکی از اسپیکرهای محبوب وینتیج سانسویی است که در اوایل دهه‌ی ۱۹۷۰ در ژاپن تولید شد. این مدل به دلیل کابینت چوب گردوی طبیعی، گریل مشبک چوبی زیبا به سبک Kumiko و حساسیت بالا، همچنان بین علاقه‌مندان سیستم‌های کلاسیک طرفداران زیادی دارد. صدایی گرم، پرحجم و موزیکال دارد و برای موسیقی‌های کلاسیک، جاز، بلوز و راک قدیمی بسیار دلنشین است. میدرنج زنده و وکال جذاب از نقاط قوت آن است. باس آن کنترل‌شده و طبیعی است، هرچند به اندازه‌ی برخی اسپیکرهای مدرن عمیق نیست.",
          details: ["کابینت از چوب گردوی طبیعی با کیفیت بالا", "گریل چوبی منحنی با طراحی سنتی ژاپنی", "تنظیم‌کننده‌ی سطح صدای میدرنج و توییتر در پشت اسپیکر: Soft / Natural / Clear", "بازدهی بالا؛ حتی با آمپلی‌فایرهای کم‌توان نیز به‌راحتی صدای بلندی تولید می‌کند", "ساختار: ۳ راهه، ۵ درایور · طراحی کابینت: Bass Reflex", "ووفر: ۱ عدد ۱۲ اینچ، ۳۰۰ میلی‌متر", "میدرنج: ۲ عدد ۴ اینچ، ۱۰۰ میلی‌متر", "توییتر: ۲ عدد ۲ اینچ، ۵۰ میلی‌متر", "پاسخ فرکانسی: 30Hz تا 20kHz", "امپدانس: ۸ اهم", "توان قابل تحمل: ۳۵ وات مداوم · ۷۰ وات موسیقی", "حساسیت: حدود 93dB؛ برخی منابع تا 100dB ذکر کرده‌اند", "فرکانس‌های کراس‌اوور: 700Hz و 6500Hz", "وزن: ۲۲٫۱ کیلوگرم برای هر اسپیکر"],
          price: 190, img: "img/honareseda/h10.jpg", w: 1000, h: 1000, imgs: ["img/honareseda/h10b.jpg"] },
        { code: "H11", title: "Grundig Audiorama 4000", sub: "یک جفت", type: "اسپیکر کروی، دو راهه، بسته", size: "قطر کره ۲۵ سانتی‌متر", year: "۱۹۷۲ تا ۱۹۷۵", specs: ["آلمان"],
          desc: "یکی از خاص‌ترین و متفاوت‌ترین اسپیکرهای وینتیج آلمانی است که به‌خاطر طراحی کروی و پخش صدای ۳۶۰ درجه‌ای شهرت دارد. این مدل از خانواده‌ی اسپیکرهای Audiorama است که در دهه‌ی ۱۹۷۰ میلادی به نمادی از طراحی آینده‌نگرانه‌ی تجهیزات صوتی تبدیل شدند.",
          details: ["پخش صدای ۳۶۰ درجه: برخلاف اسپیکرهای معمولی، صدا را در جهات مختلف پخش می‌کند", "طراحی کروی: امکان نصب روی پایه‌ی کرومی یا آویزان کردن از سقف را دارد", "صدای غیرمتمرکز: تصویر صوتی کمتر به محل قرارگیری اسپیکر محدود می‌شود", "تعداد درایورها: ۴ عدد", "ووفر: ۲ عدد ۱۳ سانتی‌متری", "توییتر: ۲ عدد Dome", "توان اسمی: ۲۵ وات · توان موسیقی: ۴۰ وات", "امپدانس: ۴ اهم", "پاسخ فرکانسی: 45Hz تا 20kHz", "وزن هر بلندگو: ۶٫۸ کیلوگرم"],
          price: 190, img: "img/honareseda/h11room.jpg", w: 590, h: 785, imgs: ["img/honareseda/h11.jpg"] }
      ]
    },
    {
      id: "studio70s",
      accent: "#0F263E", motif: "none", tagline: "مبلمان و اشیای وینتیج",
      nav: "استودیو 70s",
      title: "استودیو 70s",
      brand: "STUDIO 70s · Furniture & Design",
      logo: "img/brand/studio70s.png", logoW: 824, logoH: 547,
      note: "برند مهمان رویداد Then again · مبلمان و طراحی",
      layout: "grid sq",
      items: [
        { code: "S1", title: "اسپات لایت ایتالیایی", specs: ["ایتالیا · دهه‌ی ۷۰ میلادی", "پلاستیک و مفتول"], price: 18, img: "img/studio70s/s01.jpg", w: 755, h: 836 },
        { code: "S2", title: "Naska Loris", type: "چراغ مطالعه", specs: ["ساخت نروژ · دهه‌ی ۵۰ میلادی"], price: 85, img: "img/studio70s/s02.jpg", w: 1000, h: 1000 },
        { code: "S3", title: "چراغ رومیزی ایتالیایی", specs: ["ایتالیا · دهه‌ی ۷۰ میلادی", "فلز"], price: 28, img: "img/studio70s/s03.jpg", w: 1000, h: 1000 },
        { code: "S4", title: "لوستر وینتیج ۵ شعله", price: 26, img: "img/studio70s/s04.jpg", w: 1000, h: 1000 },
        { code: "S5", title: "ساعت کوکی", sub: "برند ریتم", specs: ["ساخت ژاپن · دهه‌ی ۷۰ میلادی"], price: 60, img: "img/studio70s/s05.jpg", w: 1000, h: 1000 },
        { code: "S6", title: "چراغ رومیزی ایتالیایی", specs: ["ایتالیا · دهه‌ی ۷۰ میلادی", "استیل"], price: 32, img: "img/studio70s/s06.jpg", w: 1000, h: 1000 },
        { code: "S7", title: "چراغ مطالعه‌ی ژاپنی", specs: ["ژاپن · دهه‌ی ۷۰ میلادی"], price: 22, img: "img/studio70s/s07.jpg", w: 1000, h: 1000 },
        { code: "S8", title: "فندک وینتیج", sub: "آبی", specs: ["دهه‌ی ۶۰ میلادی"], price: 21, img: "img/studio70s/s08a.jpg", w: 800, h: 800, imgs: ["img/studio70s/s0809.jpg"] },
        { code: "S9", title: "فندک وینتیج", sub: "سفید شفاف", specs: ["دهه‌ی ۶۰ میلادی"], price: 18, img: "img/studio70s/s09a.jpg", w: 800, h: 800, imgs: ["img/studio70s/s0809.jpg"] },
        { code: "S10", title: "فندک رومیزی Braun", specs: ["آلمان · دهه‌ی ۷۰ میلادی"], price: 28, img: "img/studio70s/s10.jpg", w: 1000, h: 1000 },
        { code: "S11", title: "زیرسیگاری فرانسوی وینتیج", price: 8, img: "img/studio70s/s11.jpg", w: 1000, h: 1000 },
        { code: "S12", title: "چراغ آلمانی", sub: "سبک باهاوس", specs: ["آلمان · دهه‌ی ۶۰ میلادی"], price: 45, img: "img/studio70s/s12.jpg", w: 1000, h: 1000 },
        { code: "S13", title: "چراغ مطالعه‌ی Kreo", specs: ["ژاپن · دهه‌ی ۷۰ میلادی"], price: 38, img: "img/studio70s/s13.jpg", w: 1000, h: 1000 },
        { code: "S14", title: "شمعدان وینتیج ایتالیایی", price: 18, img: "img/studio70s/s14.jpg", w: 1000, h: 1000 },
        { code: "S15", title: "زیرسیگاری ژاپنی", sub: "ست ۳ تایی", specs: ["ژاپن · دهه‌ی ۸۰ میلادی"], price: 15, img: "img/studio70s/s15.jpg", w: 1000, h: 1000 },
        { code: "S16", title: "ساعت دیجیتال Citizen", specs: ["ژاپن · دهه‌ی ۷۰ میلادی"], price: 11, img: "img/studio70s/s16.jpg", w: 1000, h: 1000 },
        { code: "S17", title: "چراغ پایه‌دار Hensel", specs: ["آلمان · تولید دهه‌ی ۹۰ میلادی"], price: 60, img: "img/studio70s/s17.jpg", w: 1000, h: 1000 },
        { code: "S18", title: "شات‌خوری آلمانی", specs: ["آلمان · دهه‌ی ۵۰ میلادی"], price: 16, img: "img/studio70s/s18.jpg", w: 1000, h: 1000 },
        { code: "S19", title: "ست ظروف Homemaker", sub: "۶ پیش‌دستی، ۶ کاسه، ۶ بشقاب", specs: ["انگلیس · دهه‌ی ۶۰ میلادی"], price: 65, img: "img/studio70s/s19.jpg", w: 1000, h: 1000 },
        { code: "S20", title: "ساعت AEG", specs: ["ساخت آلمان · دهه‌ی ۷۰ میلادی", "بدنه‌ی آلومینیومی"], price: 31, img: "img/studio70s/s20.jpg", w: 1000, h: 1000 },
        { code: "S21", title: "زیرسیگاری وینتیج", sub: "همراه با ۴ شات", price: 8, img: "img/studio70s/s21.jpg", w: 1000, h: 1000 },
        { code: "S22", title: "زیرسیگاری کریستال بزرگ", sub: "قیمت برای یک عدد", price: 9.5, img: "img/studio70s/s22.jpg", w: 1000, h: 1000 },
        { code: "S23", title: "میز جلومبلی Space Age", specs: ["دهه‌ی ۹۰ میلادی"], price: 60, img: "img/studio70s/s23.jpg", w: 1000, h: 1000 },
        { code: "S24", title: "میز Mario Bellini", designer: "Mario Bellini", specs: ["ایتالیا · دهه‌ی ۷۰ میلادی"], price: 48, img: "img/studio70s/s24.jpg", w: 1000, h: 1000 },
        { code: "S25", title: "صندلی", sub: "زرد", price: 16, img: "img/studio70s/s25.jpg", w: 1000, h: 1000 },
        { code: "S26", title: "چهارپایه", sub: "قهوه‌ای", specs: ["رویه تعویض شده، پایه‌ها قدیمی"], price: 22, img: "img/studio70s/s26.jpg", w: 1000, h: 1000 },
        { code: "S27", title: "میز چرخ‌دار", sub: "دو طبقه", specs: ["ساخت ایران · دوره‌ی پهلوی"], price: 24, img: "img/studio70s/s27.jpg", w: 1000, h: 1000 },
        { code: "S28", title: "صندلی", sub: "زیتونی", price: 28, img: "img/studio70s/s28.jpg", w: 1000, h: 1000 },
        { code: "S29", title: "صندلی راحتی", sub: "خردلی", price: 48, img: "img/studio70s/s29.jpg", w: 1000, h: 1000 },
        { code: "S30", title: "صندلی", sub: "مشکی", specs: ["برگرفته از طراحی صندلی‌های Anton Lorenz"], price: 14, img: "img/studio70s/s30.jpg", w: 1000, h: 1000 },
        { code: "S31", title: "چهارپایه‌ی بار", sub: "زرد شفاف", specs: ["تولید اروپا · دهه‌ی ۸۰ میلادی"], price: 32, img: "img/studio70s/s31.jpg", w: 1000, h: 1000, sold: true },
        { code: "S32", title: "چوب‌پنبه‌کش", price: 8, img: "img/studio70s/s32.jpg", w: 1000, h: 1000 },
        { code: "S33", title: "دربازکن", sub: "همراه با جعبه", price: 8, img: "img/studio70s/s33.jpg", w: 1000, h: 1000 },
        { code: "S34", title: "ساعت روسی", sub: "قرمز", specs: ["ساخت شوروی · دهه‌ی ۷۰ میلادی"], price: 10, img: "img/studio70s/s34.jpg", w: 1000, h: 1000 },
        { code: "S35", title: "ساعت رومیزی", sub: "مشکی", specs: ["ساخت چین"], price: 5, img: "img/studio70s/s35.jpg", w: 1000, h: 1000 },
        { code: "S36", title: "صندلی", sub: "کرم", price: 35, img: "img/studio70s/s36.jpg", w: 1000, h: 1000 }
      ]
    },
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
        { code: "A3",  title: "نیکزاد نجومی",  size: "۴۴ × ۶۰ سانتی‌متر",  price: 80,  img: "img/art/a03.jpg", w: 600, h: 900, sold: true },
        { code: "A4",  title: "نیکزاد نجومی",  size: "۴۴ × ۶۰ سانتی‌متر",  price: 110, img: "img/art/a04.jpg", w: 900, h: 600 },
        { code: "A5",  title: "نیکزاد نجومی",  size: "۴۴ × ۶۰ سانتی‌متر",  price: 110, img: "img/art/a05.jpg", w: 737, h: 900 },
        { code: "A6",  title: "نیکزاد نجومی",  size: "۷۶ × ۵۶ سانتی‌متر",  price: 500, img: "img/art/a06.jpg", w: 655, h: 900 },
        { code: "A7",  title: "داریوش حسینی",  size: "۷۵ × ۵۶ سانتی‌متر",  price: 70,  img: "img/art/a07.jpg", w: 447, h: 603, sold: true },
        { code: "A8",  title: "فرشید ملکی",    size: "۷۶ × ۵۷ سانتی‌متر",  price: 70,  img: "img/art/a08.jpg", w: 900, h: 676 },
        { code: "A9",  title: "فرشید ملکی",    size: "۷۶ × ۵۷ سانتی‌متر",  price: 70,  img: "img/art/a09.jpg", w: 900, h: 671 },
        { code: "A10", title: "فریدون آو",     size: "۷۶ × ۵۷ سانتی‌متر",  price: 320, img: "img/art/a10.jpg", w: 900, h: 673 },
        { code: "A11", title: "فریدون آو",     size: "۷۶ × ۵۷ سانتی‌متر",  price: 320, img: "img/art/a11.jpg", w: 900, h: 669 },
        { code: "A12", title: "مسلمیان",       size: "۷۶ × ۵۶ سانتی‌متر",  price: 170, img: "img/art/a12.jpg", w: 670, h: 900 },
        { code: "A13", title: "علی نصیر",      size: "۷۶ × ۵۶ سانتی‌متر",  price: 90,  img: "img/art/a13b.jpg", w: 703, h: 1000 },
        { code: "A14", title: "قباد شیوا",     name: "پوستر تئاتر جهان سوم",     size: "۷۶ × ۵۶ سانتی‌متر",  price: 100, img: "img/art/a14.jpg", w: 642, h: 900 },
        { code: "A15", title: "نیکزاد نجومی",  size: "۵۰ × ۷۰ سانتی‌متر",  price: 150, img: "img/art/a15.jpg", w: 645, h: 900 },
        { code: "A16", title: "فرشید مثقالی",  name: "پوستر فیلم دار",           size: "۱۰۰ × ۷۰ سانتی‌متر", price: 180, img: "img/art/a16.jpg", w: 625, h: 900 },
        { code: "A17", title: "آیدین آغداشلو", name: "پوستر فیلم تیغ و ابریشم",  size: "۵۰ × ۷۰ سانتی‌متر",  price: 90,  img: "img/art/a17.jpg", w: 635, h: 900 },
        { code: "A18", title: "بهشتی",         name: "پوستر فیلم صادق کرده",     size: "۵۰ × ۷۰ سانتی‌متر",  price: 40,  img: "img/art/a18.jpg", w: 640, h: 900 },
        { code: "A19", title: "مرتضی ممیز",    name: "پوستر فیلم اجاره‌نشین‌ها", size: "۵۰ × ۷۰ سانتی‌متر",  price: 50,  img: "img/art/a19.jpg", w: 599, h: 900 },
        { code: "A20", title: "آیدین آغداشلو",   size: "۵۶ × ۷۶ سانتی‌متر",   price: 900, img: "img/art/a20.jpg", w: 476, h: 640 },
        { code: "A21", title: "هوال تاژاندره",   size: "۱۶۰ × ۱۹۰ سانتی‌متر", price: 200, img: "img/art/a21.jpg", w: 512, h: 640 },
        { code: "A22", title: "یاسمن عطایی",     size: "۱۸۰ × ۱۲۰ سانتی‌متر", price: 140, img: "img/art/a22.jpg", w: 640, h: 461 },
        { code: "A23", title: "میلاد شفائی",     size: "۱۰۰ × ۷۰ سانتی‌متر",  price: 20,  img: "img/art/a23.jpg", w: 471, h: 640, sold: true },
        { code: "F1", title: "فرامرز (هشوار)", size: "A4", year: "۱۴۰۴",                   price: 20,  img: "img/art/f1.jpg", w: 769, h: 1000 },
        { code: "F2", title: "فرامرز (هشوار)", size: "A4", year: "۱۴۰۴",                   price: 20,  img: "img/art/f2.jpg", w: 761, h: 1000 },
        { code: "F3", title: "فرامرز (هشوار)", size: "۴۰ × ۳۰ سانتی‌متر", year: "۱۴۰۴",   price: 32,  img: "img/art/f3.jpg", w: 784, h: 1000 },
        { code: "F4", title: "فرامرز (هشوار)", size: "۱۳۰ × ۲۰۰ سانتی‌متر", year: "۲۰۲۱", price: 160, img: "img/art/f4.jpg", w: 660, h: 1000 },
        { code: "A37", title: "محمد فاسونکی", size: "۵۵ × ۷۵ سانتی‌متر", year: "۱۳۷۵", price: 250, img: "img/art/a37.jpg", w: 689, h: 1000, sold: true },
        { code: "A39", title: "داریوش حسینی", price: 18, img: "img/art/a39.jpg", w: 724, h: 1000 },
        { code: "A24", group: "کالکشن زمستان سرگردان", title: "بیتا فیاضی",       size: "۲۷ × ۲۰ سانتی‌متر", price: 18, img: "img/art/a24.jpg", w: 640, h: 427 },
        { code: "A25", group: "کالکشن زمستان سرگردان", title: "فریدون آو",        size: "۲۷ × ۲۰ سانتی‌متر", price: 30, img: "img/art/a25.jpg", w: 1000, h: 715 },
        { code: "A2", group: "کالکشن زمستان سرگردان", title: "فریدون آو",     size: "۳۸ × ۵۷ سانتی‌متر", edition: "۱۱ از ۹۹", year: "۲۰۱۲", price: 150, img: "img/art/a02b.jpg", w: 1000, h: 697, sold: true },
        { code: "A38", group: "کالکشن زمستان سرگردان", title: "مهدی حسینی", edition: "۳۷ از ۹۹", year: "۲۰۱۵", price: 18, img: "img/art/a38.jpg", w: 887, h: 1000 },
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
        { code: "D10", title: "HANGING MIRROR OBJECT",    specs: ["۹۰ × ۳۰", "استیل ضد زنگ"],                                         price: 60,  img: "img/added/d10b.jpg", w: 1000, h: 1000 },
        { code: "D55", title: "FLIP FLIP MIRROR",         specs: ["استیل ضد زنگ"],                                                   price: 23,  img: "img/added/d55.webp", w: 1122, h: 1402 },
        { code: "D11", title: "CUBE TV CONSOLE",          specs: ["۲۱۳ × ۴۰ × ۳۵", "استیل ضد زنگ"],                                   price: 145, img: "img/added/d11.jpg", w: 1000, h: 750 },
        { code: "D12", title: "CURVED MIRROR",            specs: ["استیل ضد زنگ"],                                                   price: 98,  img: "img/added/d12.jpg", w: 750,  h: 1000 },
        { code: "D14", title: "MIRROR / MATTE PARTITION", specs: ["استیل ضد زنگ"],                                                   price: 355, img: "img/added/d14b.jpg", w: 1000, h: 1000 },
        { code: "D15", title: "CONE SIDE",                specs: ["استیل ضد زنگ"],                                                   price: 95,  img: "img/added/d15b.jpg", w: 1000, h: 1000 },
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

        { code: "D37", group: "INFINITY MIRROR", title: "INFINITY MIRROR", sub: "PETITE", specs: ["ارتفاع ۲۷ · عرض ۵۷", "تخته‌چندلایی رنگ‌شده"],  details: ["رنگ‌ها: کرم، مشکی، کبالتی، قرمز، سبز، زرد، نارنجی"], price: 10.9, img: "img/added/d37.jpg", w: 1000, h: 1000 },
        { code: "D38", group: "INFINITY MIRROR", title: "INFINITY MIRROR", sub: "MEDIUM", specs: ["ارتفاع ۴۰ · عرض ۷۰", "تخته‌چندلایی رنگ‌شده"],  details: ["رنگ‌ها: کرم، مشکی، کبالتی، قرمز، سبز، زرد، نارنجی"], price: 15.5, img: "img/added/d38.jpg", w: 1000, h: 1000 },
        { code: "D39", group: "INFINITY MIRROR", title: "INFINITY MIRROR", sub: "PUFF",   specs: ["ارتفاع ۶۰ · عرض ۱۰۰", "تخته‌چندلایی رنگ‌شده"], details: ["رنگ‌ها: کرم، مشکی، کبالتی، قرمز، سبز، زرد، نارنجی"], price: 18.5, img: "img/added/d39.jpg", w: 1000, h: 1000 },
        { code: "D54", group: "INFINITY MIRROR", title: "INFINITY MIRROR", sub: "STAINLESS STEEL", specs: ["استیل ضد زنگ"], price: 49, img: "img/added/d54.jpg", w: 1000, h: 1000 },

        { code: "D40", group: "TRIO / DUO STAND", title: "TRIO STAND", specs: ["۴۰ × ۳۰ · ارتفاع ۸۲", "استیل ضد زنگ"], price: 35.9, img: "img/added/d40.jpg", w: 1000, h: 1000 },
        { code: "D41", group: "TRIO / DUO STAND", title: "DUO STAND",  specs: ["۴۰ × ۳۰ · ارتفاع ۴۲", "استیل ضد زنگ"], price: 24.9, img: "img/added/d41.jpg", w: 1000, h: 1000 },

        { code: "D42", group: "ST-FRAME FAMILY", title: "ST SIDE TABLE",     specs: ["۳۰ × ۳۰ · ارتفاع ۳۰", "استیل ضد زنگ"],   price: 33.9, img: "img/added/d42.jpg", w: 1000, h: 1000 },
        { code: "D43", group: "ST-FRAME FAMILY", title: "ST COFFEE TABLE-S", specs: ["۱۰۰ × ۱۰۰ · ارتفاع ۳۰", "استیل ضد زنگ"], price: 99.9, img: "img/added/d43.jpg", w: 1000, h: 1000 },
        { code: "D44", group: "ST-FRAME FAMILY", title: "ST COFFEE TABLE-R", specs: ["۱۲۴ × ۵۰ · ارتفاع ۳۰", "استیل ضد زنگ"],  price: 93.9, img: "img/added/d44.jpg", w: 1000, h: 1000 },

        { code: "D45", group: "JOINT FAMILY", title: "JOINT DINING", specs: ["۲۲۰ × ۱۰۰ × ۷۵", "استیل ضد زنگ"], price: 210, img: "img/added/d09.jpg", w: 1000, h: 667 },
        { code: "D9",  group: "JOINT FAMILY", title: "JOINT DINING", specs: ["۲۰۰ × ۱۰۰ × ۷۵", "استیل ضد زنگ"], price: 195, img: "img/added/d09.jpg", w: 1000, h: 667 },
        { code: "D8",  group: "JOINT FAMILY", title: "JOINT COFFEE", specs: ["۱۰۰ × ۱۰۰ × ۳۰", "استیل ضد زنگ"], price: 120, img: "img/added/d08.jpg", w: 1000, h: 667 },
        { code: "D46", group: "JOINT FAMILY", title: "JOINT BOX",    specs: ["۴۶ × ۴۱ · ارتفاع ۸۳", "استیل ضد زنگ"], price: 85, img: "img/added/d46.jpg", w: 1000, h: 1000 },

        // قفسه‌ی دیواری ماژولار: D3 تا D6 ترکیب‌های آماده‌اند
        { code: "D3",  group: "MODULAR WALL SHELF", title: "MODULAR SHELF", specs: ["استیل ضد زنگ"],                                                price: 210, img: "img/added/d03.jpg", w: 750,  h: 1000 },
        { code: "D4",  group: "MODULAR WALL SHELF", title: "MODULAR SHELF", specs: ["طبقه‌ها: ۱ × ۱۵۶، ۱ × ۲۳۰، ۴ × ۸۲ سانتی‌متر", "استیل ضد زنگ"], price: 154, img: "img/added/d04.jpg", w: 1000, h: 1000 },
        { code: "D5",  group: "MODULAR WALL SHELF", title: "MODULAR SHELF", specs: ["طبقه‌ها: ۳ × ۸۲، ۱ × ۲۳۰، ۲ × ۱۵۶ سانتی‌متر", "استیل ضد زنگ"], price: 162, img: "img/added/d05.jpg", w: 1000, h: 1000 },
        { code: "D6",  group: "MODULAR WALL SHELF", title: "MODULAR SHELF", specs: ["طبقه‌ها: ۲ × ۱۲۰، ۱ × ۶۴ سانتی‌متر", "استیل ضد زنگ"],           price: 64,  img: "img/added/d06.jpg", w: 1000, h: 667 },

        { code: "D53", group: "COLLABORATIONS", title: "JOOJE", type: "ابزار نوشتن / آبجکت", specs: ["بدنه ۴٫۸ سانتی‌متر · پایه ۷ × ۷ × ۳", "بدنه‌ی آلومینیوم، پایه‌ی چوبی"], designer: "وحید گودرزی", year: "۲۰۲۵", details: ["همکاری مفهومی: Art Researcher", "تولید: ادد"], price: 12.3, img: "img/added/d53c.jpg", w: 1000, h: 1000 },
        { code: "D24", group: "COLLABORATIONS", title: "LIOR COMB", specs: ["۱۰ × ۶ سانتی‌متر · ضخامت ۳ میلی‌متر", "استیل ضد زنگ"], details: ["همکاری با Juniper"], price: 4.2, img: "img/added/d24b.jpg", w: 1000, h: 1000 }
      ]
    },
    {
      id: "themoak",
      variants: true, // رنگ‌های یک مدل (کالاهای پشت‌سرهم با title یکسان) روی یک کارت با دکمه‌ی رنگ نمایش داده می‌شوند
      accent: "#353DB2", tagline: "عینک آفتابی دست‌ساز",
      nav: "دِموک",
      title: "دِموک",
      brand: "دِموک · TheMoak",
      logo: "img/brand/themoak-full.png", logoW: 699, logoH: 400,
      note: "عینک آفتابی با لنز UV400",
      layout: "grid sq cover",
      items: [
        { code: "T1", group: "ON A MISSION", title: "230ºW", sub: "مشکی", specs: ["استات", "فرم مستطیلی"], price: 23.5, img: "img/themoak/t01.webp", w: 640, h: 960 },
        { code: "T2", group: "ON A MISSION", title: "230ºW", sub: "هاوانا", specs: ["استات", "فرم مستطیلی"], price: 23.5, img: "img/themoak/t02.webp", w: 640, h: 960 },
        { code: "T3", group: "ON A MISSION", title: "230ºW", sub: "زرد", specs: ["استات", "فرم مستطیلی"], price: 23.5, img: "img/themoak/t03.webp", w: 640, h: 960 },
        { code: "T4", group: "ON A MISSION", title: "250ºW", sub: "مشکی", specs: ["استات", "فرم بیضی"], price: 23.5, img: "img/themoak/t04.webp", w: 640, h: 960 },
        { code: "T5", group: "ON A MISSION", title: "250ºW", sub: "سبز", specs: ["استات", "فرم بیضی"], price: 23.5, img: "img/themoak/t05.webp", w: 640, h: 960 },
        { code: "T6", group: "ON A MISSION", title: "250ºW", sub: "هاوانا", specs: ["استات", "فرم بیضی"], price: 23.5, img: "img/themoak/t06.webp", w: 640, h: 960 },
        { code: "T7", group: "ON A MISSION", title: "250ºW", sub: "عسلی", specs: ["استات", "فرم بیضی"], price: 23.5, img: "img/themoak/t07.webp", w: 640, h: 960 },
        { code: "T8", group: "ON A MISSION", title: "265ºW", sub: "آبی", specs: ["استات", "فرم مستطیلی"], price: 23.5, img: "img/themoak/t08.webp", w: 640, h: 960 },
        { code: "T9", group: "ON A MISSION", title: "265ºW", sub: "شفاف", specs: ["استات", "فرم مستطیلی"], price: 23.5, img: "img/themoak/t09.webp", w: 640, h: 960 },
        { code: "T10", group: "ON A MISSION", title: "290ºW", sub: "قهوه‌ای", specs: ["استات", "فرم بیضی"], price: 25.2, img: "img/themoak/t10.webp", w: 640, h: 960 },
        { code: "T11", group: "ON A MISSION", title: "290ºW", sub: "سبز", specs: ["استات", "فرم بیضی"], price: 25.2, img: "img/themoak/t11.webp", w: 640, h: 960 },
        { code: "T12", group: "ON A MISSION", title: "290ºW", sub: "هاوانا", specs: ["استات", "فرم بیضی"], price: 25.2, img: "img/themoak/t12.webp", w: 640, h: 960 },
        { code: "T13", group: "ON A MISSION", title: "300ºW", sub: "آبی", specs: ["استات", "فرم مستطیلی"], price: 30, img: "img/themoak/t13.webp", w: 640, h: 960 },
        { code: "T14", group: "ON A MISSION", title: "300ºW", sub: "زرد", specs: ["استات", "فرم مستطیلی"], price: 30, img: "img/themoak/t14.webp", w: 640, h: 960 },
        { code: "T15", group: "ON A MISSION", title: "310ºW", sub: "مشکی", specs: ["استات", "فرم گرد"], price: 17.7, img: "img/themoak/t15.webp", w: 640, h: 960 },
        { code: "T16", group: "ON A MISSION", title: "310ºW", sub: "قهوه‌ای", specs: ["استات", "فرم گرد"], price: 17.7, img: "img/themoak/t16.webp", w: 640, h: 960 },
        { code: "T17", group: "ON A MISSION", title: "310ºW", sub: "هاوانا", specs: ["استات", "فرم گرد"], price: 17.7, img: "img/themoak/t17.webp", w: 640, h: 960 },
        { code: "T19", group: "ON A MISSION", title: "320ºW", sub: "هاوانا", specs: ["استات", "فرم مستطیلی"], price: 25, img: "img/themoak/t19.webp", w: 640, h: 960 },
        { code: "T20", group: "ON A MISSION", title: "320ºW", sub: "دودی", specs: ["استات", "فرم مستطیلی"], price: 25, img: "img/themoak/t20.webp", w: 640, h: 960 },
        { code: "T22", group: "ON A MISSION", title: "80ºE", sub: "شفاف", specs: ["استات", "فرم مربعی"], price: 35, img: "img/themoak/t22.webp", w: 640, h: 960 },
        { code: "T23", group: "ON A MISSION", title: "CHAR", sub: "هاوانا", specs: ["TR90", "فرم بیضی"], price: 13.2, img: "img/themoak/t23.webp", w: 640, h: 961 },
        { code: "T24", group: "ON A MISSION", title: "CHAR", sub: "شفاف", specs: ["TR90", "فرم بیضی"], price: 13.2, img: "img/themoak/t24.webp", w: 640, h: 960 },
        { code: "T25", group: "ON A MISSION", title: "CHAR", sub: "مشکی", specs: ["TR90", "فرم بیضی"], price: 13.2, img: "img/themoak/t25.webp", w: 640, h: 960 },
        { code: "T26", group: "ON A MISSION", title: "HAFT", sub: "مشکی", specs: ["TR90", "فرم گربه‌ای"], price: 13, img: "img/themoak/t26.webp", w: 640, h: 960 },
        { code: "T27", group: "ON A MISSION", title: "HAFT", sub: "قهوه‌ای", specs: ["TR90", "فرم گربه‌ای"], price: 13, img: "img/themoak/t27.webp", w: 640, h: 961 },
        { code: "T28", group: "ON A MISSION", title: "HAFT", sub: "سبز", specs: ["TR90", "فرم گربه‌ای"], price: 13, img: "img/themoak/t28.webp", w: 640, h: 960 },
        { code: "T29", group: "ON A MISSION", title: "HAFT", sub: "زیتونی", specs: ["TR90", "فرم گربه‌ای"], price: 13, img: "img/themoak/t29.webp", w: 640, h: 961 },
        { code: "T30", group: "ON A MISSION", title: "HAFT", sub: "نقره‌ای", specs: ["TR90", "فرم گربه‌ای"], price: 13, img: "img/themoak/t30.webp", w: 640, h: 961 },
        { code: "T31", group: "ON A MISSION", title: "HAFT", sub: "شفاف", specs: ["TR90", "فرم گربه‌ای"], price: 13, img: "img/themoak/t31.webp", w: 640, h: 960 },
        { code: "T32", group: "ON A MISSION", title: "PANJ", sub: "مشکی", specs: ["استات", "فرم مستطیلی"], price: 23.5, img: "img/themoak/t32.webp", w: 640, h: 960 },
        { code: "T33", group: "ON A MISSION", title: "PANJ", sub: "آبی", specs: ["TR90", "فرم مستطیلی"], price: 23.5, img: "img/themoak/t33.webp", w: 640, h: 960 },
        { code: "T34", group: "ON A MISSION", title: "PANJ", sub: "سبز", specs: ["استات", "فرم مستطیلی"], price: 23.5, img: "img/themoak/t34.webp", w: 640, h: 960 },
        { code: "T35", group: "ON A MISSION", title: "PANJ", sub: "هاوانا", specs: ["TR90", "فرم مستطیلی"], price: 23.5, img: "img/themoak/t35.webp", w: 640, h: 960 },
        { code: "T36", group: "ON A MISSION", title: "PANJ", sub: "شفاف", specs: ["TR90", "فرم مستطیلی"], price: 23.5, img: "img/themoak/t36.webp", w: 640, h: 960 },
        { code: "T37", group: "ON A MISSION", title: "SE", sub: "مشکی", specs: ["TR90", "فرم گرد"], price: 12.5, img: "img/themoak/t37.webp", w: 640, h: 960 },
        { code: "T38", group: "ON A MISSION", title: "SE", sub: "قهوه‌ای", specs: ["TR90", "فرم گرد"], price: 12.5, img: "img/themoak/t38.webp", w: 640, h: 960 },
        { code: "T39", group: "ON A MISSION", title: "SE", sub: "سبز", specs: ["TR90", "فرم گرد"], price: 12.5, img: "img/themoak/t39.webp", w: 640, h: 960 },
        { code: "T40", group: "ON A MISSION", title: "YEK", sub: "مشکی", specs: ["پلی‌کربنات", "فرم گرد"], price: 7.6, img: "img/themoak/t40.webp", w: 640, h: 960 },
        { code: "T41", group: "ON A MISSION", title: "YEK", sub: "قهوه‌ای", specs: ["پلی‌کربنات", "فرم گرد"], price: 7.6, img: "img/themoak/t41.webp", w: 640, h: 960 },
        { code: "T42", group: "ON A MISSION", title: "YEK", sub: "سافاری", specs: ["پلی‌کربنات", "فرم گرد"], price: 7.6, img: "img/themoak/t42.webp", w: 640, h: 960 },
        { code: "T43", group: "DAMN.", title: "DAMN ARCHIVED", sub: "مشکی", specs: ["پلی‌کربنات"], price: 16.4, img: "img/themoak/t43.webp", w: 640, h: 961 },
        { code: "T44", group: "DAMN.", title: "DAMN CHROME", sub: "مشکی", specs: ["استات"], price: 40.5, img: "img/themoak/t44.webp", w: 640, h: 961 },
        { code: "T45", group: "DAMN.", title: "DAMN EXACT", sub: "هاوانا", specs: ["استات", "فرم بیضی"], price: 18.4, img: "img/themoak/t45.webp", w: 640, h: 961 },
        { code: "T46", group: "DAMN.", title: "DAMN FILTERED", sub: "مشکی", specs: ["استات", "فرم بیضی"], price: 24, img: "img/themoak/t46.webp", w: 640, h: 961 },
        { code: "T47", group: "DAMN.", title: "DAMN FILTERED", sub: "هاوانا", specs: ["استات", "فرم بیضی"], price: 24, img: "img/themoak/t47.webp", w: 640, h: 961 },
        { code: "T48", group: "DAMN.", title: "DAMN LOUD", sub: "مشکی", specs: ["پلی‌کربنات"], price: 15.2, img: "img/themoak/t48.webp", w: 640, h: 961 },
        { code: "T49", group: "DAMN.", title: "DAMN LOUD", sub: "سفید", specs: ["پلی‌کربنات"], price: 15.2, img: "img/themoak/t49.webp", w: 640, h: 961 },
        { code: "T50", group: "DAMN.", title: "DAMN LOWKEY", sub: "هاوانا", specs: ["استات", "فرم گرد"], price: 28, img: "img/themoak/t50.webp", w: 640, h: 961 },
        { code: "T51", group: "DAMN.", title: "DAMN LURKING", sub: "خاکستری", specs: ["استات", "فرم هندسی"], price: 21, img: "img/themoak/t51.webp", w: 640, h: 961 },
        { code: "T52", group: "DAMN.", title: "DAMN LURKING", sub: "زرد", specs: ["استات", "فرم هندسی"], price: 21, img: "img/themoak/t52.webp", w: 640, h: 961 },
        { code: "T53", group: "DAMN.", title: "DAMN MOODY", sub: "هاوانا", specs: ["استات", "فرم گربه‌ای"], price: 26.3, img: "img/themoak/t53.webp", w: 640, h: 961 },
        { code: "T54", group: "DAMN.", title: "DAMN MOODY", sub: "قرمز", specs: ["استات", "فرم گربه‌ای"], price: 26.3, img: "img/themoak/t54.webp", w: 640, h: 961 },
        { code: "T55", group: "DAMN.", title: "DAMN MUTED", sub: "مشکی", specs: ["استات", "فرم مستطیلی"], price: 16.4, img: "img/themoak/t55.webp", w: 640, h: 961 },
        { code: "T56", group: "DAMN.", title: "DAMN NARROW", sub: "سبز", specs: ["استات", "فرم مستطیلی"], price: 21, img: "img/themoak/t56.webp", w: 640, h: 961 },
        { code: "T57", group: "DAMN.", title: "DAMN NARROW", sub: "خاکستری", specs: ["استات", "فرم مستطیلی"], price: 21, img: "img/themoak/t57.webp", w: 640, h: 961 },
        { code: "T58", group: "DAMN.", title: "DAMN NICHE", sub: "مشکی", specs: ["استات", "فرم گربه‌ای"], price: 19, img: "img/themoak/t58.webp", w: 640, h: 961 },
        { code: "T59", group: "DAMN.", title: "DAMN NICHE", sub: "زرد", specs: ["استات", "فرم گربه‌ای"], price: 19, img: "img/themoak/t59.webp", w: 640, h: 961 },
        { code: "T60", group: "DAMN.", title: "DAMN OBSESSED", sub: "زرد", specs: ["استات", "فرم بیضی"], price: 19.5, img: "img/themoak/t60.webp", w: 640, h: 961 },
        { code: "T61", group: "DAMN.", title: "DAMN OFFLINE", sub: "مشکی", specs: ["استات", "فرم گرد"], price: 25, img: "img/themoak/t61.webp", w: 640, h: 961 },
        { code: "T62", group: "DAMN.", title: "DAMN OFFLINE", sub: "سبز", specs: ["استات", "فرم گرد"], price: 25, img: "img/themoak/t62.webp", w: 640, h: 961 },
        { code: "T63", group: "DAMN.", title: "DAMN PINNED", sub: "قهوه‌ای", specs: ["استات", "فرم هندسی"], price: 46.8, img: "img/themoak/t63.webp", w: 640, h: 961 },
        { code: "T64", group: "DAMN.", title: "DAMN POSTED", sub: "مشکی", specs: ["استات", "فرم گرد"], price: 26.8, img: "img/themoak/t64.webp", w: 640, h: 961 },
        { code: "T65", group: "DAMN.", title: "DAMN RARE", sub: "آبی", specs: ["استات", "فرم هندسی"], price: 52.7, img: "img/themoak/t65.webp", w: 640, h: 961 },
        { code: "T66", group: "DAMN.", title: "DAMN RAW", sub: "مشکی", specs: ["استات", "فرم مربعی"], price: 28, img: "img/themoak/t66.webp", w: 640, h: 961 },
        { code: "T67", group: "DAMN.", title: "DAMN RAW", sub: "سفید", specs: ["استات", "فرم مربعی"], price: 28, img: "img/themoak/t67.webp", w: 640, h: 961 },
        { code: "T68", group: "DAMN.", title: "DAMN STATIC", sub: "شفاف", specs: ["استات", "فرم بیضی"], price: 17, img: "img/themoak/t68.webp", w: 640, h: 961 },
        { code: "T69", group: "DAMN.", title: "DAMN VOID", sub: "سبز", specs: ["استات", "فرم خلبانی"], price: 20, img: "img/themoak/t69.webp", w: 640, h: 961 },
        { code: "T70", group: "THE NEW LANGUAGE", title: "AETHEL", sub: "قرمز", specs: ["استات", "فرم بیضی"], price: 35, img: "img/themoak/t70.webp", w: 640, h: 960 },
        { code: "T71", group: "THE NEW LANGUAGE", title: "ARGONAUTS", sub: "مشکی", specs: ["استات", "فرم مستطیلی"], price: 28.5, img: "img/themoak/t71.webp", w: 640, h: 960 },
        { code: "T72", group: "THE NEW LANGUAGE", title: "BRECK", sub: "قهوه‌ای", specs: ["استات", "فرم مربعی"], price: 35, img: "img/themoak/t72.webp", w: 640, h: 961 },
        { code: "T73", group: "THE NEW LANGUAGE", title: "KRONA", sub: "زرد", specs: ["استات", "فرم بیضی"], price: 25, img: "img/themoak/t73.webp", w: 640, h: 961 },
        { code: "T74", group: "THE NEW LANGUAGE", title: "KŶRO", sub: "مشکی", specs: ["استات"], price: 26, img: "img/themoak/t74.webp", w: 640, h: 960 },
        { code: "T75", group: "THE NEW LANGUAGE", title: "STELLAN", sub: "قهوه‌ای", specs: ["استات", "فرم بیضی"], price: 24.5, img: "img/themoak/t75.webp", w: 640, h: 961 },
        { code: "T76", group: "VECTOR", title: "VECTOR ONE", sub: "مشکی", specs: ["استات", "فرم دورپیچ"], price: 44.5, img: "img/themoak/t76.webp", w: 640, h: 961 },
        { code: "T77", group: "VECTOR", title: "VECTOR ONE", sub: "سبز", specs: ["استات", "فرم دورپیچ"], price: 44.5, img: "img/themoak/t77.webp", w: 640, h: 961 }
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
    ["هشتاد و چهار", "Eighty Four", "پوشاک"],
    ["دِموک", "TheMoak", "عینک"],
    ["ادد", "ADDED", "کالکشن جدید آبجکت‌های استیل"],
    ["کووه", "COOH", "آبجکت‌های چوب راش و فلز"]
  ]
};
