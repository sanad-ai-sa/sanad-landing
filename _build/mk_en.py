#!/usr/bin/env python3
# الرئيسية الإنجليزية (index.html، الجذر) تتولّد من الرئيسية العربية ar.html: نفس الوسوم والكلاسات والسكربتات بالحرف،
# والفرق بس النص واتجاهه (lang/dir). كل نص عربي ينترجم باستبدال مقيّد (لازم يطابق)، وبعدها فحص إن ما بقى عربي إلا المسموح.
# الاستخدام (بعد أي تعديل على ar.html):  python3 _build/mk_en.py . _build/faq_en_items.html
import re, sys, pathlib
SITE = pathlib.Path(sys.argv[1]); FAQ = pathlib.Path(sys.argv[2]).read_text()
s = (SITE / 'ar.html').read_text()

def R(old, new, count=None):
    global s
    n = s.count(old)
    if n == 0 or (count is not None and n != count):
        sys.exit(f'MISS ({n}): {old[:90]}')
    s = s.replace(old, new)

# ── الرأس
R('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">')
R('<title>سَنَد | سكرتيرك اللي ما ينسى على الواتساب</title>', '<title>Sanad | The secretary who never forgets, on WhatsApp</title>')
DESC_AR = 'سند سكرتيرك اللي ما ينسى على الواتساب: تكلّمه بنفسك على رقم سند بـ99 ريال شهريًا، يحفظ أصنافك وأسعارك، ويجهّز عروض الأسعار والفواتير PDF، ويقيّد إيراداتك ومصروفاتك، ويطلع تقاريرك وقت ما تطلبها.'
DESC_EN = 'Sanad is the secretary who never forgets, on WhatsApp. Message it yourself on Sanad’s number for 99 SAR a month: it keeps your products and prices, prepares PDF quotes and invoices, records your income and expenses, and gives you reports whenever you ask.'
R(DESC_AR, DESC_EN, 2)
R('<link rel="canonical" href="https://maladel.com/ar.html">', '<link rel="canonical" href="https://maladel.com/">')
R('<meta property="og:locale" content="ar_SA">\n<meta property="og:locale:alternate" content="en_US">', '<meta property="og:locale" content="en_US">\n<meta property="og:locale:alternate" content="ar_SA">')
R('<meta property="og:url" content="https://maladel.com/ar.html">', '<meta property="og:url" content="https://maladel.com/">')
R('<meta property="og:image" content="https://maladel.com/assets/og.png?v=20261211">', '<meta property="og:image" content="https://maladel.com/assets/og-en.png?v=20261211">')
R('<meta property="og:title" content="سَنَد | سكرتيرك اللي ما ينسى على الواتساب">', '<meta property="og:title" content="Sanad | The secretary who never forgets, on WhatsApp">')
R('<a class="skip" href="#main">تخطَّ إلى المحتوى</a>', '<a class="skip" href="#main">Skip to content</a>')

# ── الشريط العلوي
R('<a class="brand" href="ar.html" aria-label="سَنَد — الصفحة الرئيسية">', '<a class="brand" href="./" aria-label="Sanad — Home">', 2)
R('<span>سَنَد<small>سكرتيرك اللي ما ينسى</small></span>', '<span>Sanad<small>The secretary who never forgets</small></span>')
R('<nav class="nav" aria-label="القائمة الرئيسية">', '<nav class="nav" aria-label="Main menu">')
R('<a class="link" href="#how">كيف يشتغل</a>', '<a class="link" href="#how">How it works</a>')
R('<a class="link" href="#pricing">الباقات</a>', '<a class="link" href="#pricing">Plans</a>')
R('<a class="link" href="#faq">أسئلة</a>', '<a class="link" href="#faq">FAQ</a>')
# زر اللغة نفسه، بس يودي للعربية
R('<a class="lang-switch" href="./" hreflang="en" lang="en">', '<a class="lang-switch" href="ar.html" hreflang="ar" lang="ar">')
R('</svg><span class="ls-long">English</span><span class="ls-short">EN</span></a>', '</svg><span class="ls-long">العربية</span><span class="ls-short">عربي</span></a>')
R('<a class="btn btn-ghost" href="app.html">دخول المشتركين</a>', '<a class="btn btn-ghost" href="app.html">Sign in</a>')

# ── البطل
R('<span class="eyebrow">يشتغل من الواتساب · بدون برامج إضافية</span>', '<span class="eyebrow">Works from WhatsApp · No extra apps</span>')
R('<h1 id="h-hero">موظف واحد يكلّم عملاءك…<br><em>ووراه فريق كامل يخلّص الشغل.</em></h1>',
  '<h1 id="h-hero">One employee talks to your customers…<br><em>and a whole team gets the work done.</em></h1>')
R('<p class="lead">«سَنَد» موظفك على الواتساب على مدار الساعة: تكلّمه بنفسك ويخلّص لك ملفاتك وقيودك وتقاريرك، أو يرد على عملائك من رقمك، حسب باقتك. يشتغل من أصنافك وأسعارك، وما يخترع.</p>',
  '<p class="lead">Sanad is your employee on WhatsApp, around the clock. Message it yourself and it takes care of your files, records and reports, or let it answer your customers from your own number, depending on your plan. It works from your products and prices, and it never makes things up.</p>')
R('            كلّم سند في الواتساب\n', '            Chat with Sanad on WhatsApp\n')
R('<a class="btn btn-ghost btn-lg" href="#pricing">شوف الباقات</a>', '<a class="btn btn-ghost btn-lg" href="#pricing">See the plans</a>')
R('<p class="note">اشتراك شهري: تدفع يتفعّل، وما تدفع يوقف · ولما تجدد ترجع بياناتك زي ما هي</p>',
  '<p class="note">Monthly subscription: pay and it’s active, don’t pay and it stops · Renew and your data is back just as it was</p>')
R('<!-- جوال المحادثة = Reflective Card (React Bits, MIT + Commons Clause — assets/LICENSE_ReflectiveCard.md). بدون كاميرا. -->',
  '<!-- Chat phone = Reflective Card (React Bits, MIT + Commons Clause — assets/LICENSE_ReflectiveCard.md). No camera. -->')
R('aria-label="مثال توضيحي لمحادثة: عميل يسأل عن صنف، وسند يرد بالتوفر والسعر ويرسل عرض سعر"',
  'aria-label="Illustrative chat: a customer asks about a product, and Sanad replies with availability and price, then sends a quote"')
R('<div class="reflective-card__content" dir="rtl">', '<div class="reflective-card__content" dir="ltr">')
R('<div><b>متجرك</b><small><span class="live-dot" aria-hidden="true"></span>متصل الآن</small></div>',
  '<div><b>Your store</b><small><span class="live-dot" aria-hidden="true"></span>Online now</small></div>')
R('<span class="who">عميل</span>السلام عليكم، عندكم عطر العود 100 مل؟', '<span class="who">Customer</span>Hi, do you have the 100 ml oud perfume?')
R('<span class="who">سند</span>وعليكم السلام، حياك الله. متوفر، وسعره 180 ريال. تبي أرسل لك رابط الطلب؟',
  '<span class="who">Sanad</span>Hi, welcome! Yes, it’s in stock at 180 SAR. Shall I send you the order link?')
R('<span class="who">عميل</span>أبي 3 حبات، وأبي عرض سعر للشركة', '<span class="who">Customer</span>I’d like 3, and I need a quote for my company')
R('<span class="who">سند</span>أبشر، هذا عرض السعر لـ 3 حبات:', '<span class="who">Sanad</span>Sure, here’s the quote for 3:')
R('</svg>عرض سعر · PDF</div>', '</svg>Quote · PDF</div>')
R('<p class="demo-tag">مثال توضيحي</p>', '<p class="demo-tag">Illustrative example</p>', 2)

# ── قبل وبعد
R('<span class="eyebrow">بدون سند · مع سند</span>', '<span class="eyebrow">Without Sanad · With Sanad</span>')
R('<h2 id="h-calm">نفس اليوم… بس الفرق في بالك</h2>', '<h2 id="h-calm">Same day… a different state of mind</h2>')
R('<p>اسحب الخط وشوف وش يتغيّر.</p>', '<p>Drag the line and see what changes.</p>')
R('<!-- بدون سند: فوضى وتوتر (يمين) -->', '<!-- Without Sanad: chaos and stress (left) -->')
R('<span class="side-tag tag-before">بدون سند</span>', '<span class="side-tag tag-before">Without Sanad</span>')
R('<small>واتساب المتجر</small><b>47 رسالة ما انقرت</b>', '<small>Store WhatsApp</small><b>47 unread messages</b>')
R('<small>عميل · الآن</small><b>فيه أحد؟</b>', '<small>Customer · now</small><b>Anyone there?</b>')
R('<small>عميل · قبل دقيقة</small><b>كم السعر؟؟</b>', '<small>Customer · 1 min ago</small><b>How much??</b>')
R('<small>عميل · قبل 5 دقايق</small><b>وين طلبي</b>', '<small>Customer · 5 min ago</small><b>Where’s my order</b>')
R('<small>عميل · قبل ساعة</small><b>متوفر؟</b>', '<small>Customer · 1 hr ago</small><b>In stock?</b>')
R('<span><span class="num">2:13</span> الفجر</span>', '<span><span class="num">2:13</span> a.m.</span>')
R('<span>يرن…</span>', '<span>Ringing…</span>')
R('<p class="cv-sheet-title">جرد المخزون</p>', '<p class="cv-sheet-title">Stock count</p>')
R('<p>عطر العود 100 مل — <s>12</s> <span class="bad">8؟</span></p>', '<p>Oud perfume 100 ml — <s>12</s> <span class="bad">8?</span></p>')
R('<p>دهن مسك — <s>5</s> <span class="bad">خلص؟!</span></p>', '<p>Musk oil — <s>5</s> <span class="bad">gone?!</span></p>')
R('<p>بخور فاخر — <span class="bad">؟؟</span></p>', '<p>Premium incense — <span class="bad">??</span></p>')
R('<p><s>عود كمبودي — 3</s></p>', '<p><s>Cambodian oud — 3</s></p>')
R('style="--r:-9deg">رد على أم فهد!!</span>', 'style="--r:-9deg">Reply to Umm Fahad!!</span>')
R('style="--r:8deg">اطلب بضاعة قبل الخميس</span>', 'style="--r:8deg">Restock before Thursday</span>')
R('<p class="cv-line">تقضي يومك ترد… وتنام والجوال بيدك</p>', '<p class="cv-line">You spend the day replying… and fall asleep with the phone in your hand</p>')
R('<!-- مع سند: هدوء ومساحة (يسار) -->', '<!-- With Sanad: calm and space (right) -->')
R('<span class="side-tag tag-after">مع سند</span>', '<span class="side-tag tag-after">With Sanad</span>')
R('</svg></span>سند رد على 47 عميل ✓</div>', '</svg></span>Sanad replied to 47 customers ✓</div>')
R('<div><b>متجرك</b><small>● سند متصل</small></div>', '<div><b>Your store</b><small>● Sanad online</small></div>')
R('<div class="cv-msg in">متوفر؟</div>', '<div class="cv-msg in">In stock?</div>')
R('<div class="cv-msg out">متوفر، وأرسلت لك رابط الطلب.</div>', '<div class="cv-msg out">Yes, it is. I’ve sent you the order link.</div>')
R('<div class="cv-msg in">كم سعره؟</div>', '<div class="cv-msg in">How much is it?</div>')
R('<div class="cv-msg out">سعره 180 ريال، وهذا رابط الطلب.</div>', '<div class="cv-msg out">It’s 180 SAR, and here’s the order link.</div>')
R('<span class="cv-hand">فكرة مشروع جديد…</span>', '<span class="cv-hand">New project idea…</span>')
R('<p class="cv-line">سند يتابع عملاءك… وأنت تفكّر في الخطوة الجاية</p>', '<p class="cv-line">Sanad looks after your customers… while you plan your next move</p>')
R('aria-label="قارن بين بدون سند ومع سند"', 'aria-label="Compare without Sanad and with Sanad"')
R('<p class="cv-caption">استمتع بوقتك بعد إبرام صفقاتك… <em class="grad-text">واترك سند وفريق عمله يقومون بتنفيذها.</em></p>',
  '<p class="cv-caption">Enjoy your time once the deal is closed… <em class="grad-text">and let Sanad and its team carry it out.</em></p>')
R('aria-label="مثال توضيحي: مشترك باقة «سند» يوثّق بيعة ومصروف ويطلب تقرير الأسبوع"',
  'aria-label="Illustrative example: a Sanad plan subscriber records a sale and an expense, then asks for the weekly report"')
R('<p class="self-demo-h">ومع باقة «سند»: أنت اللي تكلّمه</p>', '<p class="self-demo-h">And with the Sanad plan, you’re the one who talks to it</p>')
R('<p class="m me">وثّق: صممت شعار لأبو فهد بـ350، كاش</p>', '<p class="m me">Record: designed a logo for Abu Fahad, 350, cash</p>')
R('<p class="m sanad">وثّقت 👍 قيد 1: 📒 بيع 350 ريال كاش، تصميم شعار، من أبو فهد</p>', '<p class="m sanad">Recorded 👍 Entry 1: 📒 Sale, 350 SAR cash, logo design, from Abu Fahad</p>')
R('<p class="m me">دفعت 80 اشتراك كانفا</p>', '<p class="m me">Paid 80 for a Canva subscription</p>')
R('<p class="m sanad">وثّقت 👍 قيد 2: 💸 مصروف 80 ريال: اشتراك كانفا</p>', '<p class="m sanad">Recorded 👍 Entry 2: 💸 Expense, 80 SAR: Canva subscription</p>')
R('<p class="m me">تقرير الأسبوع</p>', '<p class="m me">Weekly report</p>')
R('<p class="m sanad file">📄 تقرير الأسبوع PDF: مبيعاتك ومصروفاتك من قيودك</p>', '<p class="m sanad file">📄 Weekly report PDF: your sales and expenses from your entries</p>')

# ── كيف يشتغل
R('<span class="eyebrow">كيف يشتغل</span>', '<span class="eyebrow">How it works</span>')
R('<h2 id="h-how">ثلاث خطوات وتبدأ مع «سند»</h2>', '<h2 id="h-how">Three steps and you’re up and running with Sanad</h2>')
R('<h3>كلّم سند واختر باقتك</h3><p>اضغط «اشترك في سند» أو اكتب له في الواتساب، ويسألك باسم مين تطلع فاتورتك.</p>',
  '<h3>Message Sanad and pick your plan</h3><p>Tap “Subscribe to Sanad” or message it on WhatsApp, and it will ask whose name should go on your invoice.</p>')
R('<h3>توصلك ورقة الاشتراك وتحوّل</h3><p>فيها وش بيسوي لك سند وبيانات التحويل. تحوّل وترسل إشعار التحويل في نفس المحادثة.</p>',
  '<h3>Get your subscription sheet and pay</h3><p>It sets out what Sanad will do for you and the bank transfer details. Make the transfer and send the transfer receipt in the same chat.</p>')
R('<h3>يتفعّل اشتراكك وتبدأ</h3><p>أول ما يوصل المبلغ يتفعّل اشتراكك، وتوصلك الفاتورة وقالب الدليل: تعبّيه بأصنافك وأسعارك، أو تكتبها له في رسالة.</p>',
  '<h3>Your subscription goes live and you start</h3><p>As soon as the payment arrives, your subscription is activated and you receive your invoice and the guide template: fill it in with your products and prices, or simply send them in a message.</p>')
R('<p class="how-more">«خطك الخاص»: نفهم احتياجك أول، وبعدها تربط رقمك مرة وحدة برمز ربط. و«باقة المتاجر الإلكترونية»: تشترك فيها من متجر تطبيقات منصة متجرك (قريبًا). التفاصيل في <a href="#pricing">بطاقات الباقات</a>.</p>',
  '<p class="how-more">Your Own Line: we first get to know what you need, then you link your number once with a pairing code. The Online Stores Plan: you subscribe from your store platform’s app store (coming soon). Details are in the <a href="#pricing">plan cards</a>.</p>')

# ── الباقات
R('<span class="eyebrow">الباقات</span>', '<span class="eyebrow">Plans</span>')
R('<h2 id="h-pricing">فصّل سندك على كيفك</h2>', '<h2 id="h-pricing">Tailor Sanad to suit you</h2>')
R('<p>أربع باقات واضحة: «سند» سكرتيرك أنت على رقم سند، و«سند بلس» قريبًا، وفي «خطك الخاص» يرد سند على عملائك من رقمك، و«باقة المتاجر الإلكترونية» قريبًا لمتاجر سلة وزد.</p>',
  '<p>Four clear plans: Sanad, your own secretary on Sanad’s number; Sanad Plus, coming soon; Your Own Line, where Sanad answers your customers from your number; and the Online Stores Plan, coming soon for Salla and Zid stores.</p>')
R('<span class="tag cool">على رقم سند</span>', '<span class="tag cool">On Sanad’s number</span>')
R('<p class="kicker">الخدمة الذاتية · سكرتيرك اللي ما ينسى</p>', '<p class="kicker">Self-service · The secretary who never forgets</p>')
R('<h3 id="p1">مع سند، ما يضيع منك شي</h3>', '<h3 id="p1">With Sanad, nothing slips through the cracks</h3>')
R('<p class="for">المعلومة والورقة اللي كانت تضيع بين جوالك وجيبك ودفترك، سند يحفظها. أنت عبّه بشغلك: اللي بعته، واللي قبضته، واللي صرفته. وهو يخزّن ويرتّب ويطلع لك التقرير وأي شي تحتاجه، وقت ما تطلبه.</p>',
  '<p class="for">The details and papers that used to get lost between your phone, your pocket and your notebook, Sanad keeps safe. You feed it your work: what you sold, what you were paid and what you spent. It stores and organizes everything and gives you your report, or anything else you need, whenever you ask.</p>')
R('<span>ريال شهريًا</span>', '<span>SAR / month</span>', 3)
CK = '<path d="M5 12l5 5L20 7"/></svg>'
for ar, en in [
    ('يخدمك سند على رقمك الخاص 24/7', 'Sanad serves you on your own number, 24/7'),
    ('يحفظ أصنافك وأسعارك، فتطلب بكلمة ويطلع لك الشغل بأسعارك الصحيحة، بدون ما تعيد تكتبها كل مرة', 'Keeps your products and prices, so a single word gets the job done at your correct prices, without retyping them every time'),
    ('عروض أسعار PDF جاهزة في ثواني', 'PDF quotes ready in seconds'),
    ('فواتير PDF مرقّمة بالتسلسل، وأنت ترسلها لعميلك', 'Sequentially numbered PDF invoices that you send to your customer'),
    ('يقرا إيصالات التحويل ويوثّقها لك', 'Reads your transfer receipts and records them for you'),
    ('يقيّد إيراداتك ومصروفاتك من كلامك', 'Records your income and expenses from what you tell it'),
    ('تقارير بمبيعاتك وقت ما تطلبها', 'Sales reports whenever you ask'),
    ('ملفاتك ومستنداتك وقيودك في درج خاص فيك', 'Your files, documents and entries in a private drawer of your own'),
    ('كل مزايا سند', 'Everything in the Sanad plan'),
    ('يقرا ويتابع أي حساب لك، عند الطلب', 'Reads and keeps track of any of your accounts, on request'),
    ('سند يرد على عملائك في الواتساب من رقمك أنت، على مدار الساعة', 'Sanad answers your customers on WhatsApp from your own number, around the clock'),
    ('الأسعار والتوفر من دليلك بس. واللي ما يعرفه ما يخترعه: يقوله للعميل ويسجّل سؤاله لك', 'Prices and availability come only from your guide. What it doesn’t know, it doesn’t make up: it tells the customer and logs the question for you'),
    ('يحوّل لك العميل اللي يبي يكلّم شخص أو يحتاج وعد منك، برسالة فيها اسمه ورقمه وسؤاله', 'Hands over to you any customer who wants to talk to a person or needs a commitment from you, with a message showing their name, number and question'),
    ('يحفظ بيانات التواصل اللي يذكرها العميل عن نفسه، ويبلغه إنها محفوظة لخدمته', 'Saves the contact details customers share about themselves, and lets them know they’re kept to serve them'),
    ('«توقف» من جوالك يوقف الرد على عملائك، و«اشتغل» يرجّعه', 'Send «توقف» (stop) from your phone to pause replies to your customers, and «اشتغل» (start) to resume'),
    ('تربط رقمك مرة وحدة برمز ربط يوصلك منا', 'Link your number once with a pairing code we send you'),
    ('سند يرد على عملاء متجرك في الواتساب من منتجات متجرك وأسعارها وتوفرها', 'Sanad answers your store’s customers on WhatsApp from your store’s products, prices and availability'),
    ('يرسل للعميل رابط المنتج في متجرك', 'Sends the customer the product link in your store'),
    ('منتجاتك تتحدث عنده تلقائيًا كل 30 دقيقة تقريبًا، بصلاحية قراءة فقط', 'Your products sync automatically about every 30 minutes, with read-only access'),
    ('يقترح على العميل الأقرب لميزانيته', 'Suggests the closest match to the customer’s budget'),
    ('اللي مو في متجرك ما يخترعه: يقوله للعميل ويسجّل سؤاله لك', 'What isn’t in your store, it doesn’t make up: it tells the customer and logs the question for you'),
]:
    R(CK + ar + '</li>', CK + en + '</li>', 1)
R('</svg>اشترك في سند</a>', '</svg>Subscribe to Sanad</a>')
R('<span class="tag soon">قريبًا</span>', '<span class="tag soon">Coming soon</span>')
R('<h3 id="p3" class="kicker-h">سند بلس · كل اللي في سند، وأكثر</h3>', '<h3 id="p3" class="kicker-h">Sanad Plus · Everything in Sanad, and more</h3>')
R('</svg>نبّهني لما ينطلق</a>', '</svg>Notify me at launch</a>', 2)
R('<span class="tag">على رقمك أنت</span>', '<span class="tag">On your own number</span>')
R('<h3 id="p2">خطك الخاص</h3>', '<h3 id="p2">Your Own Line</h3>')
R('<p class="for">لأي نشاط عملاؤه يراسلونه في الواتساب</p>', '<p class="for">For any business whose customers message it on WhatsApp</p>')
R('<div class="price price-text"><b>السعر حسب احتياجك</b></div>', '<div class="price price-text"><b>Priced to your needs</b></div>')
R('</svg>اشترك في خطك الخاص</a>', '</svg>Get Your Own Line</a>')
R('<span class="tag soon">قريبًا في سلة وزد</span>', '<span class="tag soon">Coming soon on Salla and Zid</span>')
R('<h3 id="p4" class="kicker-h">باقة المتاجر الإلكترونية</h3>', '<h3 id="p4" class="kicker-h">Online Stores Plan</h3>')
R('<p class="for">الاشتراك فيها من متجر تطبيقات منصة متجرك بس (سلة، وبعدها زد)، مو من هنا.</p>',
  '<p class="for">You subscribe only through your store platform’s app store (Salla, then Zid), not here.</p>')
R('<small>سعر الإطلاق</small>', '<small>Launch price</small>')
R('<p class="plans-note">الاشتراك شهري: تدفع يتفعّل، وما تدفع يوقف. يوصلك تذكير قبل نهايته (قبل 48 ساعة و24 وساعة)، ولما تجدد ترجع بياناتك زي ما هي. وإذا عدّى شهر على الإيقاف بدون تجديد، تنمسح بياناتك تلقائيًا. تفاصيل الخدمة وحدودها في <a href="terms.html">شروط الاستخدام</a>.</p>',
  '<p class="plans-note">Subscriptions are monthly: pay and it’s active, don’t pay and it stops. You get reminders before it ends (48 hours, 24 hours and 1 hour before), and when you renew your data comes back just as it was. If a month passes after it stops without renewal, your data is deleted automatically. Service details and limits are in the <a href="terms-en.html">Terms of Service</a>.</p>')

# ── وش تكسب
R('<span class="eyebrow">وش تكسب</span>', '<span class="eyebrow">What you gain</span>')
R('<h2 id="h-value">وقتك يرجع لك… وشغلك يطلع مرتب</h2>', '<h2 id="h-value">Your time comes back… and your work comes out organized</h2>')
R('<p>سند ما يغيب ولا ينسى ولا يتأخر. وأنت تتفرغ للي يحتاجك فعلاً.</p>', '<p>Sanad is never absent, never forgets and is never late. And you’re free for what really needs you.</p>')
R('<h3>حاضر في أي ساعة</h3><p>تكلّمه الساعة 2 الفجر ويرد عليك في نفس اللحظة. وفي «خطك الخاص» يرد على عملائك بنفس السرعة، والليل مثل النهار.</p>',
  '<h3>There at any hour</h3><p>Message it at 2 a.m. and it replies right away. With Your Own Line, it answers your customers just as fast, night or day.</p>')
R('<h3>يرد من بياناتك وما يخترع</h3><p>الأسعار والأصناف من دليلك أنت (أو من متجرك في باقة المتاجر). واللي ما يعرفه يقوله بصراحة، وما يألّف سعر.</p>',
  '<h3>Answers from your data, never makes things up</h3><p>Prices and products come from your own guide (or from your store, with the Online Stores Plan). When it doesn’t know, it says so plainly, and it never invents a price.</p>')
R('<h3>تقاريرك وقت ما تطلبها</h3><p>تقول «تقرير الأسبوع» ويوصلك PDF بمبيعاتك ومصروفاتك من قيودك. وكل شي محفوظ في مساحة خاصة فيك.</p>',
  '<h3>Your reports whenever you ask</h3><p>Say “weekly report” and you get a PDF of your sales and expenses from your entries. Everything is kept in a private space of your own.</p>')

# ── الأسئلة: نفس نص faq-en.html (مترجم ومعتمد في نشرة الباقات الأربع)، والعناوين h3 مثل الرئيسية العربية
R('<div class="sec-head"><span class="eyebrow">أسئلة شائعة</span><h2 id="h-faq">قبل ما تبدأ</h2></div>',
  '<div class="sec-head"><span class="eyebrow">FAQ</span><h2 id="h-faq">Before you start</h2></div>')
a = s.index('      <h3 class="faq-h">عن سند</h3>'); b = s.index('</details>', s.index('<summary>كيف أفك ربط متجري؟</summary>')) + len('</details>')
faq = re.sub(r'<h2 class="faq-h"( id="salla")?>(.*?)</h2>', r'<h3 class="faq-h"\1>\2</h3>', FAQ.strip())
s = s[:a] + '\n'.join('      ' + l for l in faq.split('\n')) + s[b:]

# ── الختام
R('<h2 id="h-final">استمتع بوقتك بعد إبرام صفقاتك…<br><em class="grad-text">واترك سند وفريق عمله يقومون بتنفيذها.</em></h2>',
  '<h2 id="h-final">Enjoy your time once the deal is closed…<br><em class="grad-text">and let Sanad and its team carry it out.</em></h2>')
R('<p>ابتداءً من 99 ريال شهريًا · تدفع يتفعّل، وما تدفع يوقف</p>', '<p>From 99 SAR a month · Pay and it’s active, don’t pay and it stops</p>')
R('href="https://wa.me/966566566977">ابدأ مع سند</a>', 'href="https://wa.me/966566566977">Get started with Sanad</a>')

# ── الفوتر (نفس فوتر الصفحات الإنجليزية)
R('<span>سَنَد</span></a>\n      <p>سكرتيرك اللي ما ينسى على الواتساب</p>', '<span>Sanad</span></a>\n      <p>Your secretary on WhatsApp who never forgets</p>')
R('<nav class="foot-col" aria-label="روابط الموقع">\n      <p class="foot-h">روابط</p>\n      <a href="ar.html#how">كيف يشتغل</a><a href="ar.html#pricing">الباقات</a><a href="ar.html#faq">الأسئلة</a><a href="app.html">دخول المشتركين</a>',
  '<nav class="foot-col" aria-label="Site links">\n      <p class="foot-h">Links</p>\n      <a href="./#how">How it works</a><a href="./#pricing">Plans</a><a href="./#faq">FAQ</a><a href="app.html">Subscriber sign-in</a>')
R('<p class="foot-h">تواصل</p>', '<p class="foot-h">Contact</p>')
R('aria-label="واتساب سند"', 'aria-label="Sanad on WhatsApp"')
R('aria-label="البريد الإلكتروني"', 'aria-label="Email"')
R('<span>© <span id="yr">2026</span> سند</span><span class="dot" aria-hidden="true">·</span><span>جميع الحقوق محفوظة</span><span class="dot" aria-hidden="true">·</span><nav aria-label="روابط قانونية"><a href="privacy.html">الخصوصية</a><span class="dot" aria-hidden="true">·</span><a href="terms.html">الشروط</a><span class="dot" aria-hidden="true">·</span><a href="refund.html">الاسترجاع</a><span class="dot" aria-hidden="true">·</span><a href="data-deletion.html">حذف البيانات</a></nav>',
  '<span>© <span id="yr">2026</span> Sanad</span><span class="dot" aria-hidden="true">·</span><span>All rights reserved</span><span class="dot" aria-hidden="true">·</span><nav aria-label="Legal links"><a href="privacy-en.html">Privacy</a><span class="dot" aria-hidden="true">·</span><a href="terms-en.html">Terms</a><span class="dot" aria-hidden="true">·</span><a href="refund-en.html">Refunds</a><span class="dot" aria-hidden="true">·</span><a href="data-deletion-en.html">Data deletion</a></nav>')
R('<p class="foot-provider" style="flex-basis:100%;margin:6px 0 0">مقدّم الخدمة: عبدالعزيز عادل الغامدي — وثيقة عمل حر <span dir="ltr">FL-889969897</span></p>',
  '<p class="foot-provider" style="flex-basis:100%;margin:6px 0 0">Service provider: Abdulaziz Adel Alghamdi — Freelance Work Document <span dir="ltr">FL-889969897</span></p>')

# ── الباقي العربي المسموح: رسائل الواتساب الجاهزة (data-wa، بوت سند يفهمها بالعربي)، وأوامر توقف/اشتغل، واسم تطبيق سلة، وزر «العربية»
left = s
left = re.sub(r'data-wa="[^"]*"', '', left)
left = re.sub(r'href="https://wa\.me/[^"]*"', '', left)
for ok in ['«توقف»', '«اشتغل»', '«سند: مسؤول المبيعات الرقمي»', '>العربية<', '>عربي<']:
    left = left.replace(ok, '')
bad = sorted(set(re.findall(r'[^\n]{0,30}[؀-ۿ][^\n]{0,30}', left)))
if bad:
    print('ARABIC LEFT:'); [print('  ', x) for x in bad]; sys.exit(1)
(SITE / 'index.html').write_text(s)
print('ok', len(s))
