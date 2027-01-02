/* Let's English — i18n: every interface string lives here (ar source → en).
   HK.lang = 'ar' | 'en'. Missing keys are reported in the console and by tools/i18n-check. */
(function () {
  'use strict';
  var HK = window.HK || (window.HK = {});

  var EN = {
    /* nav + shell */
    "الرئيسية": "Home", "المكتبة": "Library", "محفوظاتي": "Saved", "تقدمي": "Progress",
    "اتعلم إنجليزي بالقصص": "Learn English through stories",
    "كل المستويات": "All levels", "مصري وعالمي": "Egyptian & world",
    "مصري": "Egyptian", "عالمي": "World", "الكل": "All",
    "قريب": "Soon", "رجوع": "Back", "المستويات": "Levels",
    "مبتدئ": "Beginner", "ما قبل المتوسط": "Elementary", "متوسط": "Intermediate",
    "فوق المتوسط": "Upper-intermediate", "متقدم": "Advanced",
    "جمل قصيرة جدًا، كلمات الحياة اليومية": "Very short sentences, everyday words",
    "ماضي ومستقبل بسيط، مواقف يومية": "Simple past and future, daily situations",
    "حكايات أطول، أفكار وتفاصيل": "Longer stories, ideas and detail",
    "رأي وحجة، لغة إعلامية": "Opinion and argument, media language",
    "نصوص فكرية ومجازية": "Abstract and literary texts",

    /* home */
    "هدف النهاردة · ": "Today's goal · ", " دقايق": " min",
    "خلصت هدف النهاردة 🎉": "You hit today's goal 🎉",
    "خمس دقايق كل يوم أحسن من ساعتين مرة في الأسبوع.": "Five minutes a day beats two hours once a week.",
    "قصة خلصتها": "Stories finished", "كلمة في كلماتي": "Words saved",
    "اختبار تحديد المستوى": "Level test", "اختبار المستوى": "Level test",
    "اعرف مستواك في ٥ دقايق": "Find your level in 5 minutes",
    "أعد الاختبار ›": "Retake ›", "ابدأ ›": "Start ›",
    "كمّل من حيث ما وقفت": "Continue where you left off", "اقرا ›": "Read ›",
    "مراجعة مستحقة": "Due review", "راجع ›": "Review ›",
    "كلمات مجالك": "Field vocabulary", "قصص مقترحة ليك": "Suggested for you",
    "قريب في المكتبة": "Coming soon", "المكتبة كلها": "Full library",

    /* reader */
    "الفصل": "Chapter", "صفحة": "Page", "من": "of",
    "اسمع الصفحة": "Listen to this page", "اقرا بصوتك": "Read it aloud",
    "الأسئلة (": "Questions (", ") ›": ") ›",
    "السابق": "Previous", "التالي": "Next",
    "دوس على أي كلمة إنجليزي: معناها + نطقها + تضيفها لكلماتي. ودوس «ع» جنب الجملة تترجمها كلها.":
      "Tap any English word for its meaning, sound and a save button. Tap «A» next to a sentence to translate the whole sentence.",
    "موسيقى شغالة": "Music on", "موسيقى مقفولة": "Music off",
    "دوس على أي كلمة في القصة تسمع نطقها وتشوف معناها.": "Tap any word in the story to hear it and see its meaning.",
    "الترجمة الحرفية لسه مش مضافة — المعنى من الجملة تحت": "No literal gloss yet — read the meaning from the sentence below",
    "اسمع النطق": "Hear it", "ضيفها لكلماتي": "Save to my words", "في كلماتي — شيلها": "Saved — remove",

    /* quiz */
    "أسئلة الفهم": "Comprehension", "سؤال": "Question", "النتيجة ›": "Result ›",
    "السؤال اللي بعده ›": "Next question ›", "صح ✓": "Correct ✓", "مش دقيق": "Not quite",
    "برافو! خلصت الفصل": "Well done — chapter finished", "خلصت الفصل": "Chapter finished",
    "فهمك ممتاز 👏": "Excellent understanding 👏", "كويس، بس راجع الفصل تاني": "Good — review the chapter once",
    "محتاج تقرا الفصل تاني بهدوء": "Read the chapter again slowly",
    "اقفل القصة وارجع": "Back to the story", "الفصل اللي بعده ›": "Next chapter ›",
    "راجع الفصل تاني": "Review the chapter", "الرئيسية": "Home",
    "كلمات اتقنتها في الفصل — دوس تسمعها": "Words you met in this chapter — tap to hear",

    /* saved */
    "كلمات": "Words", "جمل": "Sentences", "ذاكرهم": "Review them",
    "الأحدث": "Newest", "الأقدم": "Oldest", "دوّر في المحفوظات": "Search your saved items",
    "دوّر على قصة أو كلمة إنجليزي": "Search a story or an English word",
    "لسه مفيش كلمات محفوظة.\nدوس على أي كلمة في أي قصة وهتتحفظ هنا.": "Nothing saved yet.\nTap any word in a story and it lands here.",
    "لسه مفيش جمل محفوظة.\nفي القارئ دوس على أيقونة الحفظ جنب أي جملة.": "No saved sentences yet.\nIn the reader, tap the bookmark next to a sentence.",
    "مفيش كلمة بالبحث ده.": "No word matches that search.", "مفيش جملة بالبحث ده.": "No sentence matches that search.",
    "جديدة": "New", "بتتراجع": "In review", "متقنة": "Learned",
    "راجع ": "Review ", " كلمة مستحقة": " words due", "خلص": "Done",
    "اختار المعنى الصح": "Choose the right meaning",
    "مفيش كلمات مستحقة دلوقتي.": "No words are due right now.",
    "الكلمة بترجع بعد ٣ أيام، وبعد أسبوع، وبعد شهر.": "Each word returns after 3 days, a week, then a month.",

    /* story */
    "القصة": "Story", "الفصول": "Chapters", "ابدأ القراءة": "Start reading",
    "كمّل من الفصل ": "Continue from chapter ", "اقراها تاني": "Read again",
    " فصول": " chapters", " جملة": " sentences", " سؤال": " questions", " دقيقة": " min",
    "خلصتها ✓": "Finished ✓", "كملت ": "Progress ",

    /* progress */
    "قراية النهاردة (هدف ": "Reading today (goal ", "آخر ٧ أيام": "Last 7 days",
    "الهدف اليومي": "Daily goal", "دقايق القراية في اليوم": "Reading minutes per day",
    "النهاردة: ": "Today: ", " من ": " of ", " كلمة.": " words.",
    "محاولة": "attempt", "لسه مجربتوش": "Not taken yet", "الفرق عن أول محاولة": "Change since first attempt",
    "أفضل نتيجة": "Best score", "أعد الاختبار": "Retake the test", "ابدأ الاختبار": "Start the test",
    "تقدمك في المستويات": "Your progress by level", "الموسيقى": "Music",
    "موسيقى خافتة ورا القراءة والاستماع": "Quiet music behind reading and listening",
    "شغالة": "On", "مقفولة": "Off", "المستوى": "Volume",
    "الموسيقى متولدة جوّه التطبيق (Web Audio) — مفيش أي ملف محمي بحقوق. بتوطى لوحدها وقت الراوي.":
      "Music is generated inside the app (Web Audio) — no copyrighted files. It ducks automatically under the narrator.",
    "الإشعارات": "Notifications", "تذكير مذاكرة يومي": "Daily study reminder", "مفعّل": "On", "مقفول": "Off",
    "وقت التذكير": "Reminder time", "إشعار تجريبي": "Test notification", "فعّل الإشعارات": "Enable notifications",
    "الإشعارات مسموحة. تذكير واحد في اليوم، وسقف إشعارين، ومفيش إشعارات من ١١ بالليل لـ٧ الصبح.":
      "Notifications allowed. One reminder a day, a cap of two, and none between 11 pm and 7 am.",
    "الإشعارات مرفوضة من إعدادات المتصفح — لازم تسمح بيها من إعدادات الموقع.": "Notifications are blocked in the browser — allow them in site settings.",
    "المتصفح ده مش بيدعم الإشعارات.": "This browser does not support notifications.",
    "على الآيفون: لازم تضيف التطبيق على الشاشة الرئيسية الأول، وبعدها تسمح بالإشعارات.":
      "On iPhone: add the app to the Home Screen first, then allow notifications.",
    "إعدادات": "Settings", "الترجمة العربية تحت كل جملة": "Arabic translation under each sentence",
    "مخفية": "Hidden", "ظاهرة": "Shown", "ثبّت التطبيق على الشاشة": "Install on your home screen",
    "تثبيت": "Install", "مسح كل تقدمي": "Reset my progress", "مسح": "Reset", "الإصدار": "Version",
    "اللغة": "Language", "عربي": "العربية", "English": "English",
    "التطبيق بيشتغل من غير إنترنت بعد أول فتح. كل بياناتك على جهازك بس — مفيش أي حساب أو بيانات شخصية بتتبعت لأي سيرفر.":
      "The app works offline after the first visit. Everything stays on your device — no account, no personal data sent anywhere.",

    /* test */
    "٢٠ سؤال · قواعد ومفردات وقراءة واستماع": "20 questions · grammar, vocabulary, reading, listening",
    "اعرف مستواك الحقيقي": "Find your real level",
    "الأسئلة بتتدرج لوحدها: لو جاوبت صح السؤال اللي بعده بيصعب، ولو غلط بيسهل. في الآخر هيطلعلك مستوى CEFR (A1–C1) وقصص على مقاسك.":
      "Questions adapt as you go: a correct answer raises the difficulty, a wrong one lowers it. At the end you get a CEFR level (A1–C1) and stories that fit it.",
    "الاختبار متاح في أي وقت، وكل محاولة بتتسجل عشان تشوف فرقك.": "The test is always available, and every attempt is recorded so you can see your change.",
    "آخر محاولة": "Last attempt", "مستواك الحالي": "Your current level", "اترقيت! 🎉": "You moved up! 🎉",
    "شوف نتيجتي ›": "See my result ›", "اسمع الجملة": "Play the sentence",
    "قصص على مستواك (": "Stories at your level (", "افتح مكتبة ": "Open the ", "شوف تقدمي": "See my progress",
    "اختبار المستوى مستني": "Your level test is due",

    /* messages */
    "النطق مش مدعوم على المتصفح ده": "Speech is not supported in this browser",
    "الاستماع مش مدعوم على المتصفح ده": "Listening is not supported in this browser",
    "التسجيل الصوتي مش مدعوم على المتصفح ده — جرّب كروم أو سفاري": "Voice recording is not supported here — try Chrome or Safari",
    "لازم تسمح بالميكروفون": "You need to allow the microphone",
    "مش سمعت حاجة — جرّب تاني": "I didn't catch that — try again",
    "شيلناها من كلماتي": "Removed from your words", "ضفناها لكلماتي ✓": "Saved to your words ✓",
    "شيلنا الجملة": "Sentence removed", "الجملة اتحفظت في محفوظاتك ✓": "Sentence saved ✓",
    "الموسيقى شغالة": "Music on", "الموسيقى اتقفلت": "Music off", "وقفنا الصوت": "Audio stopped",
    "القصة دي قريب — بنكتبها دلوقتي": "This story is coming soon",
    "متأكد؟ ده هيمسح كل تقدمك وكلماتك ونتايج الاختبار.": "Sure? This clears your progress, words and test results.",
    "مسحنا كل حاجة": "Everything cleared", "خلصت مراجعة محفوظاتك ✓": "Saved-item review finished ✓",
    "الإشعارات اتفعّلت ✓": "Notifications enabled ✓", "الإشعارات مسموحة ✓": "Notifications allowed ✓",
    "الإذن مرفوض — لازم تسمح بالإشعارات من إعدادات المتصفح": "Permission denied — allow notifications in browser settings",
    "لازم تسمح بالإشعارات الأول": "Allow notifications first",
    "بعتناه — شوف شريط الإشعارات": "Sent — check your notifications",
    "الإشعارات مش شغالة على المتصفح ده": "Notifications don't work in this browser",
    "على الآيفون: زر المشاركة ← إضافة إلى الشاشة الرئيسية": "On iPhone: Share → Add to Home Screen",
    "خلصت مراجعة ": "Reviewed ", " كلمة": " words", "خلصت ✓": "Finish ✓",
    "شوف المعنى": "Show meaning", "اقلب البطاقة": "Flip", "‹ السابقة": "‹ Previous", "التالية ›": "Next ›",
    "لسه مفيش حاجة محفوظة": "Nothing saved yet",
    "احفظ كلمات وجمل الأول، وبعدين ذاكرهم من هنا.": "Save words and sentences first, then review them here.",
    "مفيش كلمات نراجعها": "No words to review",
    "اختر اللغة": "Choose your language", "تقدر تغيّرها من الإعدادات في أي وقت.": "You can change it in settings any time.",
    "التالي": "Next",
    "أر": "Sun", "تن": "Mon", "تل": "Tue", "أر ": "Wed", "خم": "Thu", "جم": "Fri", "سب": "Sat",
    "كل رقم هنا من شغلك إنت": "Every number here is your own work",
    "اعمل الاختبار عشان تشوف مستواك وفرق كل محاولة عن اللي قبلها.": "Take the test to see your level and how each attempt compares.",
    "في سؤال استماع: هتسمع جملة إنجليزي بصوت المتصفح وتختار معناها.": "There is a listening question: you hear an English sentence and choose its meaning.",
    "ذاكر محفوظاتك": "Review your saved items", "مراجعة الكلمات": "Word review",
    "مفيش كلمة مستحقة دلوقتي": "No words due right now",
    "افتح المكتبة": "Open the library", "لسه مفيش كلمات محفوظة.": "Nothing saved yet.",
    "دوس على أي كلمة في أي قصة وهتتحفظ هنا.": "Tap any word in a story and it lands here.",
    "الأحدث": "Newest", "الأقدم": "Oldest", "عربي": "العربية", "الإصدار": "Version",
    "🇪🇬 مصري": "🇪🇬 Egyptian", "🌍 عالمي": "🌍 World",
    "البورصة والاستثمار": "Markets & investing", "العربيات والصيانة": "Cars & maintenance",
    "الطب والدكاترة": "Health & clinics", "السفر والمطارات": "Travel & airports",
    "الكلمات اللي هتقابلها في أي تقرير أو شاشة تداول — من غير تعقيد.": "The words you meet in any market report or trading screen.",
    "قصة أصلية · ": "Original story · ",
    "المستوى": "Volume", "مستوى": "Level",
    "التالي ›": "Next ›",
    "3 فصول": "3 chapters", "4 فصول": "4 chapters", "5 فصول": "5 chapters",
    "🌍 كلاسيكيات": "🌍 Classics", "كلاسيكيات": "Classics",
    "اسمع الفصل": "Listen to chapter", "‹ الفصل السابق": "‹ Previous chapter",
    "دوس على أي كلمة إنجليزي: معناها + نطقها + تضيفها لكلماتي. ودوس «ع» جنب الجملة تترجمها كلها.":
      "Tap any English word for its meaning, its sound and to save it. Tap «ع» beside a sentence to translate the whole sentence.",
    "قصص جاهزة (18)": "Ready stories (18)", "🇪🇬 مصري": "🇪🇬 Egyptian", "🌍 عالمي": "🌍 World", "‹ السابق": "‹ Previous", "قريب": "Soon", "كلماتي": "My words",
    "مفيش حاجة محفوظة": "Nothing saved yet", "العربية": "العربية", "سلسلة أيام": "Day streak",
    "حد": "Sun", "اعرف مستواك في ٥ دقايق · ٢٠ سؤال": "Find your level in 5 minutes · 20 questions",
    "المستويات": "Levels", "أسئلة الفهم": "Comprehension", "الفصول": "Chapters"
  };

  var AR = {}; // Arabic is the source language: keys are already Arabic.
  HK.I18N = { en: EN, ar: AR };
  HK.missingKeys = {};

  HK.lang = 'ar';
  HK.setLang = function (l) {
    HK.lang = (l === 'en') ? 'en' : 'ar';
    try { localStorage.setItem('le_lang', HK.lang); } catch (e) {}
    document.documentElement.lang = HK.lang;
    document.documentElement.dir = HK.lang === 'en' ? 'ltr' : 'rtl';
    document.body.classList.toggle('lang-en', HK.lang === 'en');
  };
  HK.storyTitleEn = function (ar) {
    var S = (window.HK && HK.STORIES) || [];
    for (var i = 0; i < S.length; i++) if (S[i].title === ar) return S[i].titleEn;
    return null;
  };
  HK.T = function (s) {
    if (HK.lang === 'ar') return s;
    var v = EN[s];
    if (v === undefined) { HK.missingKeys[s] = (HK.missingKeys[s] || 0) + 1; return s; }
    return v;
  };

  var PATTERNS = [
    [/^الفصل (\d+)$/, function (m) { return 'Chapter ' + m[1]; }],
    [/^الفصل (\d+) من (\d+)$/, function (m) { return 'Chapter ' + m[1] + ' of ' + m[2]; }],
    [/^الفصل (\d+) من (\d+) · صفحة (\d+)\/(\d+)$/, function (m) { return 'Chapter ' + m[1] + ' of ' + m[2] + ' · page ' + m[3] + '/' + m[4]; }],
    [/^سؤال (\d+) \/ (\d+)$/, function (m) { return 'Question ' + m[1] + ' / ' + m[2]; }],
    [/^(\d+) فصول$/, function (m) { return m[1] + ' chapters'; }],
    [/^(\d+) جملة$/, function (m) { return m[1] + ' sentences'; }],
    [/^(\d+) سؤال$/, function (m) { return m[1] + ' questions'; }],
    [/^~(\d+) دقيقة$/, function (m) { return '~' + m[1] + ' min'; }],
    [/^(\d+) قصة جاهزة · (\d+) مستويات$/, function (m) { return m[1] + ' stories · ' + m[2] + ' levels'; }],
    [/^(\d+) كلمة · (\d+) جملة$/, function (m) { return m[1] + ' words · ' + m[2] + ' sentences'; }],
    [/^كلمات \((\d+)\)$/, function (m) { return 'Words (' + m[1] + ')'; }],
    [/^جمل \((\d+)\)$/, function (m) { return 'Sentences (' + m[1] + ')'; }],
    [/^قصص جاهزة \((\d+)\)$/, function (m) { return 'Ready stories (' + m[1] + ')'; }],
    [/^(\d+) كلاسيكية · (\d+) مستويات$/, function (m) { return m[1] + ' classics · ' + m[2] + ' levels'; }],
    [/^(\d+)\/(\d+) خلصت$/, function (m) { return m[1] + '/' + m[2] + ' done'; }],
    [/^هدف النهاردة · (\d+) دقايق$/, function (m) { return "Today's goal · " + m[1] + ' min'; }],
    [/^فاضل (\d+) دقيقة وتخلص هدفك$/, function (m) { return m[1] + ' min left to hit your goal'; }],
    [/^من (\d+) د$/, function (m) { return 'of ' + m[1] + ' min'; }],
    [/^(\d+) د$/, function (m) { return m[1] + ' min'; }],
    [/^(\d+) يوم$/, function (m) { return m[1] + ' days'; }],
    [/^قراية النهاردة \(هدف (\d+)\)$/, function (m) { return 'Reading today (goal ' + m[1] + ')'; }],
    [/^النهاردة: (\d+) من (\d+) كلمة\.$/, function (m) { return 'Today: ' + m[1] + ' of ' + m[2] + ' words.'; }],
    [/^الفصول \((\d+)\)$/, function (m) { return 'Chapters (' + m[1] + ')'; }],
    [/^(\d+) من (\d+)$/, function (m) { return m[1] + ' of ' + m[2]; }],
    [/^راجع (\d+) كلمة مستحقة$/, function (m) { return 'Review ' + m[1] + ' due words'; }],
    [/^(\d+) كلمة مستحقة$/, function (m) { return m[1] + ' words due'; }],
    [/^كملت (\d+)\/(\d+)$/, function (m) { return 'Progress ' + m[1] + '/' + m[2]; }],
    [/^(\d+) كلمة$/, function (m) { return m[1] + ' words'; }],
    [/^قصص جاهزة \((\d+)\)$/, function (m) { return 'Ready stories (' + m[1] + ')'; }],
    [/^(\d+) كلاسيكية · (\d+) مستويات$/, function (m) { return m[1] + ' classics · ' + m[2] + ' levels'; }],
    [/^([A-C][12]) · (.+)$/, function (m) { return m[1] + ' · ' + HK.T(m[2]); }],
    [/^(\d+) من (\d+)$/, function (m) { return m[1] + ' of ' + m[2]; }],
    [/^(.+) · سؤال (\d+) من (\d+)$/, function (m) { return m[1] + ' · question ' + m[2] + ' of ' + m[3]; }]
  ];
  HK.pattern = function (s) {
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = s.match(PATTERNS[i][0]);
      if (m) return PATTERNS[i][1](m);
    }
    return null;
  };

  /* translate a rendered subtree: text nodes + a few attributes */
  var ATTRS = ['placeholder', 'aria-label', 'title'];
  HK.translateDom = function (root) {
    if (HK.lang === 'ar' || !root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n, list = [];
    while ((n = walker.nextNode())) list.push(n);
    list.forEach(function (node) {
      var raw = node.nodeValue;
      if (!raw || !/[\u0600-\u06FF]/.test(raw)) return;
      var trimmed = raw.trim();
      if (!trimmed) return;
      var out = HK.T(trimmed);
      if (out === trimmed) { var pv = HK.pattern(trimmed); if (pv) out = pv; }
      if (out === trimmed) { var se = HK.storyTitleEn(trimmed); if (se) out = se; }
      if (out !== trimmed) node.nodeValue = raw.replace(trimmed, out);
    });
    var els = root.querySelectorAll ? root.querySelectorAll('*') : [];
    for (var i = 0; i < els.length; i++) {
      for (var a = 0; a < ATTRS.length; a++) {
        var val = els[i].getAttribute && els[i].getAttribute(ATTRS[a]);
        if (val && /[\u0600-\u06FF]/.test(val)) {
          var tr = HK.T(val.trim());
          if (tr !== val.trim()) els[i].setAttribute(ATTRS[a], tr);
        }
      }
    }
  };

  try { HK.lang = localStorage.getItem('le_lang') === 'en' ? 'en' : 'ar'; } catch (e) {}
})();
