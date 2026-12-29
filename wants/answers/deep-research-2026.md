# Adaptive Math Quiz در ۲۰۲۶ — منابع، الگوریتم و ریاضی RTL

**Task:** deep-research-2026  
**Checked:** 2026-12-25  
**مخاطب:** دانشجوی ایرانی با بودجه محدود، بدون کارت بین‌المللی و بدون KYC

## خلاصه اجرایی

برای این پروژه، توصیه فعلی حفظ الگوریتم شفاف staircase و بهبود کیفیت بانک سوال است؛ نه پیاده‌سازی عجولانه CAT مبتنی بر IRT. بانک فعلی برای تمرین شخصی و نشان‌دادن مسیر یادگیری مناسب است، اما برای تخمین معتبر توانایی یا صدور سطح proficiency داده کافی ندارد.

برای نمایش فرمول، MathJax 4.1.3 را بررسی کن؛ برای ورودی ریاضی آزاد، MathLive 0.111.2 گزینه جدی است. در متن فارسی، متن را RTL نگه دار و هر فرمول متعارف را در یک جزیره LTR ایزوله کن. MathJax 4.1.3 هنوز پشتیبانی کامل از ویژگی directionality در MathML را پیاده‌سازی نکرده؛ صرفاً قراردادن کل صفحه روی RTL کافی نیست.

**محدودیت دسترسی:** منابع رسمی در ۲۰۲۶-۱۲-۲۵ بررسی شدند. دسترسی از شبکه داخل ایران آزمایش نشده و برای سرویس‌های وبی OPEN است. کتابخانه‌های محلی پس از دریافت به حساب ابری یا KYC نیاز ندارند؛ دریافت اولیه بسته‌ها ممکن است از شبکه ایران محدود باشد.

## الف) ده منبع رایگان و قابل استفاده

| منبع | کاربرد | هزینه/حساب | نکته دسترسی | بررسی |
|---|---|---|---|---|
| [Khan Academy — Math](https://www.khanacademy.org/math) | تمرین تطبیقی، بازخورد فوری و مسیرهای جبر تا حسابان و جبر خطی | محتوای تمرین رایگان؛ حساب رایگان برای ذخیره پیشرفت مفید است؛ کارت لازم نیست | سرویس میزبانی‌شده؛ ایران OPEN | 2026-12-25 |
| [MIT OpenCourseWare — Mathematics](https://ocw.mit.edu/courses/mathematics/) | درس دانشگاهی، جزوه، تمرین و محتوای حسابان/جبر خطی | رایگان و عمومی؛ بدون حساب | صفحه عمومی؛ ایران OPEN | 2026-12-25 |
| [OpenStax Mathematics](https://openstax.org/subjects/math) | کتاب‌های درسی آزاد، از جمله Calculus در وب و PDF | دسترسی دیجیتال رایگان؛ چاپ اختیاری کم‌هزینه | دانلود اولیه؛ ایران OPEN | 2026-12-25 |
| [Paul’s Online Math Notes](https://tutorial.math.lamar.edu/) | توضیح مرحله‌به‌مرحله جبر، مثلثات، حسابان و معادلات دیفرانسیل | رایگان؛ بدون حساب | محتوای سبک و مناسب اتصال ضعیف؛ ایران OPEN | 2026-12-25 |
| [Desmos Graphing Calculator](https://www.desmos.com/calculator) | نمودار تابع، جدول، ریشه و مشاهده اثر پارامترها | استفاده از ماشین‌حساب بدون ورود رایگان؛ ذخیره نمودار نیازمند حساب رایگان است | سرویس وبی؛ ایران OPEN | 2026-12-25 |
| [GeoGebra](https://www.geogebra.org/) | جبر، هندسه پویا، نمودار، سه‌بعدی، آمار و احتمال | ابزارها برای استفاده غیرتجاری آموزشی رایگان؛ حساب برای ذخیره/اشتراک اختیاری؛ استفاده تجاری مجوز جدا دارد | وب و برنامه‌های محلی؛ ایران OPEN | 2026-12-25 |
| [SymPy 1.14.0](https://docs.sympy.org/latest/index.html) | جبر نمادین، مشتق، انتگرال، حد، ماتریس و حل معادله | متن‌باز و رایگان؛ اجرای محلی Python؛ بدون حساب | بعد از نصب، آفلاین قابل استفاده است | 2026-12-25 |
| [SageMath 11.0](https://www.sagemath.org/) | محاسبات نمادین/عددی و ترکیب ابزارهای ریاضی متن‌باز | متن‌باز GPL و رایگان؛ نصب محلی؛ منابع سخت‌افزاری بیشتر از SymPy می‌خواهد | نصب محلی؛ دانلود اولیه OPEN | 2026-12-25 |
| [MathJax 4.1.3](https://docs.mathjax.org/en/stable/index.html) | نمایش LaTeX، MathML و AsciiMath با امکانات دسترس‌پذیری | متن‌باز؛ self-hosted و بدون حساب؛ CDN اختیاری است | برای سایت ایران، فایل‌ها را محلی vendoring کن | 2026-12-25 |
| [MathLive 0.111.2](https://mathlive.io/mathfield/) | ویرایشگر ورودی ریاضی، صفحه‌کلید مجازی، LaTeX/MathML و تعامل لمسی | متن‌باز؛ اجرای محلی و بدون حساب؛ نسخه 0.111.2 در ۳۱ اکتبر ۲۰۲۶ منتشر شده | برای ورودی آزاد مناسب؛ RTL را باید در محصول واقعی تست کرد | 2026-12-25 |

### مرجع تکمیلی

[NIST Digital Library of Mathematical Functions](https://dlmf.nist.gov/) برای تعریف‌ها و توابع خاص مرجع معتبر است؛ نسخه 1.2.9 آن در ۱۵ دسامبر ۲۰۲۶ به‌روزرسانی شد. این منبع برای سوال‌های پایه لازم نیست، اما برای پژوهش و محاسبات پیشرفته ارزش دارد.

## ب) تغییرات مهم ۲۰۲۴ تا پایان ۲۰۲۶

### ۱. موتور نمایش ریاضی وب

- MathJax به نسخه 4 رسیده و نسخه 4.1.3 در ۳ ژوئیه ۲۰۲۶ منتشر شده است. این خط شامل پشتیبانی بهتر فونت، line breaking، expression explorer و قابلیت‌های دسترس‌پذیری/گفتار است.
- MathJax ابزار نمایش فرمول است، نه ویرایشگر ورودی. برای این quiz، چون سوال‌ها فعلاً چندگزینه‌ای‌اند، نمایش فرمول از ورودی آزاد مهم‌تر است.
- MathJax 4.1.3 هنوز ویژگی dir در MathML را به‌طور کامل پیاده‌سازی نکرده است. بنابراین آن را راه‌حل آماده برای فرمول‌های کاملاً RTL فرض نکن.

### ۲. ورودی ریاضی تعاملی

- MathLive در نسخه 0.111.2 مورخ ۳۱ اکتبر ۲۰۲۶، math-field، صفحه‌کلید مجازی، فرمان‌های LaTeX، تعامل لمسی و امکانات دسترس‌پذیری را فراهم می‌کند.
- همان نسخه، اعتبارسنجی same-origin پیام‌های صفحه‌کلید مجازی را به‌صورت پیش‌فرض سخت‌گیرانه‌تر کرده است. نسخه‌های قدیمی را بدون بررسی امنیتی pin نکن.
- برای پاسخ تشریحی یا ورود فرمول، MathLive مناسب‌تر از یک input متنی ساده است. برای quiz فعلی که فقط چندگزینه‌ای است، افزودن آن هنوز ضروری نیست.

### ۳. استاندارد جهت‌نمایی ریاضی

- پیش‌نویس کاری MathML 4 در اکتبر ۲۰۲۶ جهت‌نمایی ریاضی را با dir="rtl" و dir="ltr" تعریف می‌کند.
- این سند هنوز Working Draft است و نباید فرض کرد همه مرورگرها یا موتورهای نمایش آن را یکسان پیاده‌سازی کرده‌اند.
- در متن فارسی مهندسی، فرمول‌های متعارف معمولاً LTR باقی می‌مانند؛ متن اطراف RTL است. این دو جهت را از هم جدا کن. فرمول را صرفاً به‌خاطر فارسی بودن صفحه mirror نکن.

### ۴. محاسبات نمادین برای راستی‌آزمایی

- مستندات جاری SymPy نسخه 1.14.0 را نشان می‌دهد؛ برای کنترل مشتق، انتگرال، حد و جواب معادله، ابزار محلی مفیدی است.
- SageMath 11.0 یک سیستم ریاضی متن‌باز جامع است؛ برای شروع از آن استفاده نکن، چون نصب و نگه‌داری آن از SymPy سنگین‌تر است.
- هیچ‌کدام جای اثبات دستی یا توضیح روش را نمی‌گیرند. استفاده از CAS برای کنترل جواب با استفاده از CAS به‌عنوان پاسخ نهایی فرق دارد.

## پ) الگوریتم تطبیقی: چه چیزی واقعاً لازم است؟

### وضعیت فعلی پروژه

- بانک سوال: **۲۳ سوال**؛ ۱۵ سوال ریاضی و ۸ سوال علوم کامپیوتر.
- یک نشست حداکثر ۱۰ سوال دارد.
- سوال‌ها difficulty از ۱ تا ۵ و برچسب topic/parent دارند.
- الگوریتم با پوشش شاخه‌ها شروع می‌کند و سپس سختی را پله‌ای بر اساس پاسخ تنظیم می‌کند.
- این یک staircase practice heuristic است؛ CAT روان‌سنجی یا تخمین کالیبره‌شده توانایی نیست. README فعلی این محدودیت را درست بیان می‌کند.

### مقایسه روش‌ها

| روش | چه می‌کند؟ | چه داده‌ای لازم دارد؟ | مناسب این مرحله؟ |
|---|---|---|---|
| Staircase heuristic | سختی را بعد از پاسخ درست/غلط یک پله تغییر می‌دهد | برچسب سختی معقول و چند سوال در هر شاخه | بله؛ شفاف، ارزان و قابل توضیح |
| Elo-style rating | سطح تقریبی کاربر و دشواری سوال را با نتیجه پاسخ به‌روزرسانی می‌کند | پاسخ‌های تکرارشونده و تعداد کافی کاربر/سوال | بعد از pilot؛ نه برای ادعای روان‌سنجی |
| Rasch/1PL IRT | احتمال پاسخ درست را بر اساس توانایی و دشواری مدل می‌کند | بانک بزرگ‌تر، داده پاسخ، کالیبراسیون و بررسی برازش | فعلاً خیر |
| 2PL/3PL IRT + CAT | دشواری/تمایز/حدس را مدل می‌کند و سوال بعدی را بهینه انتخاب می‌کند | داده کالیبراسیون قابل دفاع، anchor items، exposure control و تحلیل fairness/DIF | فعلاً خیر |
| Bayesian Knowledge Tracing | احتمال تسلط بر یک مهارت را در طول زمان به‌روزرسانی می‌کند | چند مشاهده در هر skill و فرض‌های مشخص درباره یادگیری/فراموشی | برای مسیر طولی آینده |
| Spaced repetition / FSRS | زمان مرور بعدی را برنامه‌ریزی می‌کند | تاریخچه پاسخ و زمان مرور | مکمل یادگیری است، نه الگوریتم انتخاب سختی |

### توصیه

1. staircase را نگه دار و نام آن را دقیق بنویس.
2. پوشش topic را قبل از افزایش پیچیدگی الگوریتم بهتر کن.
3. برای هر پاسخ، explanation و یک دلیل رد distractorهای مهم اضافه کن.
4. لاگ ناشناس و حداقلی از question_id، topic، difficulty، correctness و response_time جمع کن؛ بدون نام، ایمیل یا شناسه شخصی.
5. پس از یک pilot با داده کافی، difficulty را با نرخ پاسخ درست واقعی بازبینی کن.
6. فقط پس از کالیبراسیون، IRT یا CAT را بررسی کن. تعداد کم سوال و یک کاربر برای تخمین ability کافی نیست.

## ت) وضعیت بانک سوال و محتوای فعلی

### پوشش

- ریاضی: ۱۵ سوال در چهار parent: جبر، حسابان، جبر خطی، احتمال و آمار.
- علوم کامپیوتر: ۸ سوال در سه parent: الگوریتم، ساختمان داده، سیستم‌ها.
- در درخت ریاضی، leafهای functions و statistics سوال ندارند. این باعث می‌شود درخت موضوعی از پوشش واقعی بانک جلوتر باشد.
- در علوم کامپیوتر، هر شش leaf فعلی دست‌کم یک سوال دارند، اما بعضی شاخه‌ها فقط یک نمونه دارند و تنوع difficulty محدود است.

### بررسی دستی پاسخ‌ها

هر ۲۳ پاسخ در data.js مرور شد؛ خطای آشکار در answer key پیدا نشد. چند مورد نیازمند بهبود صورت سوال‌اند:

1. سوال پایداری Merge Sort بهتر است بگوید «در پیاده‌سازی‌های رایج و پایدار»؛ پایداری ویژگی پیاده‌سازی است، نه فقط نام الگوریتم.
2. سوال Quicksort باید بگوید «پیچیدگی متوسط» تا با بدترین حالت O(n²) اشتباه نشود.
3. سوال BST بهتر است «درخت جست‌وجوی خودمتعادل‌شونده» را نام ببرد تا O(log n) در بدترین حالت دقیق باشد.
4. سوال‌های ماتریس و فرمول‌ها با متن فارسی RTL مخلوط‌اند؛ بدون جداسازی جهت، نمایش علامت‌ها و پرانتزها ممکن است در بعضی مرورگرها جابه‌جا شود.
5. scripts/check-data.mjs ساختار، شناسه و index پاسخ را بررسی می‌کند؛ صحت ریاضی answer key را اثبات نمی‌کند. بازبینی علمی انسانی همچنان لازم است.

### سایت زنده

https://shaiinarab.github.io/sace-course-math-quiz/ در ابزار مرور این بررسی قابل دریافت نبود. آخرین workflowهای main برای Validate quiz data و Build and deploy در commit bcdb895daa1aa1124b0bc2f8c8b8f476ac501693 موفق بودند. موفقیت workflow به معنی دسترسی HTTP از همه شبکه‌ها نیست؛ وضعیت live و دسترسی ایران OPEN است.

## ث) معماری مناسب برای متن فارسی و فرمول

### نمایش فعلی

- صفحه و برچسب‌های فارسی RTL بمانند.
- فرمول متعارف را در یک ناحیه مستقل LTR نمایش بده؛ از bdi یا یک wrapper با dir="ltr" و unicode-bidi:isolate استفاده کن.
- متن فارسی و فرمول را در یک رشته ساده بدون مرزبندی نگه ندار؛ بهتر است محتوای سوال به قطعه‌های متن و math تبدیل شود.
- MathJax 4.1.3 را محلی و نسخه‌ثابت بارگذاری کن؛ CDN برای مسیر اصلی ایران پیش‌نیاز نباشد.
- اگر فرمول فقط در متن چندگزینه‌ای است، renderer کافی است؛ MathLive را برای زمانی نگه دار که پاسخ تشریحی/ورودی آزاد اضافه شود.

### ورودی آینده

اگر پاسخ تشریحی لازم شد:

- MathLive math-field را به‌صورت LTR island داخل فرم RTL قرار بده.
- برچسب، راهنما و پیام خطا فارسی و RTL باشند.
- صفحه‌کلید مجازی، ورودی فیزیکی، paste از LaTeX، cursor، انتخاب، backspace و screen reader را در Android و desktop تست کن.
- LaTeX را به‌عنوان فرمت انتقال نگه دار؛ پاسخ را با eval یا اجرای کد محاسبه نکن.
- ورودی را به AST یا parser محدود تبدیل کن و جواب را با روش نمادین/عددی کنترل کن.
- پروژه [RTL Math Typing](https://github.com/rhmtrz/RTL_Math_Typing) یک proof of concept مبتنی بر Svelte و MathLive است؛ آن را نمونه الهام بدان، نه dependency production.

## ج) منابع و ابزار برای توسعه همین پروژه

1. Khan Academy — https://www.khanacademy.org/math
2. MIT OCW Mathematics — https://ocw.mit.edu/courses/mathematics/
3. OpenStax Mathematics — https://openstax.org/subjects/math
4. Paul's Online Math Notes — https://tutorial.math.lamar.edu/
5. Desmos Graphing Calculator — https://www.desmos.com/calculator
6. GeoGebra — https://www.geogebra.org/
7. SymPy 1.14.0 — https://docs.sympy.org/latest/index.html
8. SageMath — https://www.sagemath.org/
9. MathJax 4.1.3 — https://docs.mathjax.org/en/stable/index.html
10. MathLive 0.111.2 — https://mathlive.io/mathfield/
11. NIST DLMF 1.2.9 — https://dlmf.nist.gov/
12. MathML 4 Working Draft — https://www.w3.org/TR/2026/WD-mathml4-20261015/

همه منابع در ۲۰۲۶-۱۲-۲۵ بررسی شدند. حساب/پرداخت برای مطالعه مستندات و استفاده محلی لازم نیست؛ Desmos برای ذخیره نمودار و Khan Academy برای نگهداری پیشرفت حساب رایگان می‌خواهند. وضعیت دسترسی ایران برای همه سرویس‌های میزبانی‌شده OPEN است.

## ح) حداقل پورتفولیوی قابل دفاع

| پروژه | خروجی | معیار پذیرش |
|---|---|---|
| ۱. Question bank audit | ۳۰–۵۰ سوال برچسب‌خورده با topic، parent، difficulty، explanation و منبع/بازبین | شناسه یکتا، answer index معتبر، پوشش topic و بازبینی علمی ثبت‌شده |
| ۲. RTL math display | ۱۰ سوال فارسی با فرمول‌های ساده، ماتریس، انتگرال و کسر | متن RTL و فرمول LTR در Chrome/Firefox/Android؛ keyboard و screen reader بدون جابه‌جایی |
| ۳. Adaptive simulation | شبیه‌سازی کاربرهای مصنوعی با skill profile مشخص | انتخاب سوال، پوشش، exposure و رفتار سختی با testهای deterministic |
| ۴. Error explanation | پاسخ غلط + توضیح مفهومی + distractor reasoning | توضیح، مسیر حل را نشان دهد؛ صرفاً جواب صحیح را ندهد |
| ۵. Pilot report | گزارش ناشناس از completion، difficulty و item performance | sample size، محدودیت، bias و عدم قطعیت روشن؛ بدون ادعای سطح روان‌سنجی |

## خ) پنج روش استفاده از AI برای یادگیری ریاضی

1. **Hint ladder:** مدل فقط یک راهنمایی کوچک بدهد؛ راه‌حل کامل بعد از تلاش مستقل.
2. **Distractor review:** از AI بخواه سه پاسخ غلط محتمل و خطای فکری پشت هرکدام را پیشنهاد کند؛ صحت آن‌ها را خودت بررسی کن.
3. **Independent verification:** اول دستی حل کن، بعد SymPy را برای کنترل نمادین به کار ببر؛ اختلاف را توضیح بده.
4. **Counterexample tutor:** از مدل بخواه مثال نقض یا حالت مرزی بسازد؛ به‌خصوص برای مفاهیم الگوریتمی و ماتریسی.
5. **AI-free proof:** در پایان، حل را بدون مدل بازسازی کن و دلیل هر مرحله را توضیح بده.

هیچ سوال، پاسخ یا داده دانشجویی را بدون بازبینی انسانی منتشر نکن. مدل نباید answer key نهایی را تعیین کند.

## پیشنهادهای مشخص برای این مخزن

1. **data.js:** برای leafهای functions و statistics سوال اضافه کن؛ برای هر leaf حداقل ۴–۵ سوال در چند سطح سختی هدف بگذار.
2. **data.js:** برای هر سوال explanation و در صورت نیاز misconception اضافه کن؛ concept به‌تنهایی برای بازخورد کافی نیست.
3. **scripts/check-data.mjs:** پوشش leafها، duplicate ID، parent/topic consistency، سطح سختی و حداقل تعداد سوال هر شاخه را اعتبارسنجی کن. correctness ریاضی باید human-reviewed باشد.
4. **app.js:** الگوریتم staircase را شفاف نگه دار؛ exposure limit، عدم تکرار، branch coverage و گزارش «چرا این سوال انتخاب شد» اضافه کن.
5. **TypeScript 7.1.2:** برای question bank و state از JSDoc + checkJs/tsconfig strict استفاده کن یا بعداً مهاجرت کوچک به TS انجام بده؛ برای یک سایت استاتیک Go و htmx لازم نیست.
6. **نمایش فرمول:** MathJax 4.1.3 را local/self-hosted اضافه کن؛ هر فرمول را در LTR island جدا کن و تست RTL بساز.
7. **ورودی فرمول:** MathLive را فقط وقتی اضافه کن که سوال پاسخ آزاد داشته باشد؛ با MathJax اشتباه گرفته نشود.
8. **README.md:** ۲۳ سوال فعلی و سقف ۱۰ سوال هر نشست را روشن بیان کن؛ ادعای CAT یا تخمین توانایی نکن.
9. **wants/:** adaptive-algorithms-rtl-math-input را جدا نگه دار؛ این گزارش تحقیق را تکمیل می‌کند، نه پیاده‌سازی و تست واقعی را.

## منابع اولیه و نسخه‌ها

- MathJax 4.1.3 releases — https://github.com/mathjax/MathJax/releases
- MathJax 4 directionality issue — https://github.com/mathjax/MathJax/issues/3594
- MathLive 0.111.2 changelog — https://mathlive.io/mathfield/changelog/
- MathML 4 Working Draft (2026-10-15) — https://www.w3.org/TR/2026/WD-mathml4-20261015/
- MDN MathML dir attribute — https://developer.mozilla.org/en-US/docs/Web/MathML/Reference/Global_attributes/dir
- SymPy 1.14.0 docs — https://docs.sympy.org/latest/index.html
- SageMath 11.0 — https://www.sagemath.org/
- NIST DLMF 1.2.9 — https://dlmf.nist.gov/
- Khan Academy practice — https://blog.khanacademy.org/free-math-worksheets/
- Desmos account/save behavior — https://help.desmos.com/hc/en-us/articles/202529279-Desmos-Graphing-Calculator-User-Guide
- GeoGebra free-use terms — https://www.geogebra.org/
- RTL Math Typing proof of concept — https://github.com/rhmtrz/RTL_Math_Typing

**وضعیت:** گزارش پژوهشی تکمیل است. افزودن سوال، TypeScript type-checking، MathJax/MathLive integration، RTL browser testing و کالیبراسیون الگوریتم کارهای جداگانه‌اند.


## Documentation follow-up (2026-12-25)

- Added AGENTS.md with assessment-integrity, privacy and RTL-math rules.
- Corrected llms.txt to describe SACE as an independent student-learning resource, not an official Zand Institute representative.
- Updated README.md with the current 23-question inventory, 10-question session cap and missing math-leaf coverage.

The TypeScript type-check, expanded question bank, MathJax/MathLive integration and RTL browser tests remain separate implementation work.
