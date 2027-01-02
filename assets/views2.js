/* Let's English — views part 2: quiz, words, review, progress, test, domains */
(function () {
  'use strict';
  var HK = window.HK, V = window.V;
  var E = HK.esc;

  function isAr(s) { return /[\u0600-\u06FF]/.test(String(s || '')); }
  function dirOf(s) { return isAr(s) ? 'dir="rtl"' : 'dir="ltr" class="ltr"'; }
  function bdi(s) {
    return String(s || '').replace(/([A-Za-z][A-Za-z0-9 ,.\'"!?;:()\-]{3,})/g, '<bdi dir="ltr">$1</bdi>');
  }

  /* ---------- quiz ---------- */
  V.quiz = function (id, chIdx, qIdx) {
    var st = HK.storyById(id);
    if (!st) return V.library({ level: 'all', q: '' });
    var ch = st.chapters[chIdx];
    if (!ch || HK.chLocked(st, chIdx)) return V.story(id);
    var total = ch.quiz.length;
    if (qIdx >= total) return V.quizResult(id, chIdx);
    var q = ch.quiz[qIdx];
    return '<div class="screen quiz">' +
      '<div class="topbar"><button class="iconbtn" data-nav="#/read/' + id + '/' + chIdx + '/0" aria-label="رجوع">›</button>' +
      '<div><div class="ttl">أسئلة الفهم</div><div class="sub">' + E(st.title) + ' · سؤال ' + (qIdx + 1) + ' من ' + total + '</div></div><div class="spacer"></div></div>' +
      '<div class="qcard">' +
      '<div class="qtext" ' + dirOf(q.q) + '>' + E(q.q) + '</div>' +
      '<div class="opts" id="opts">' + q.o.map(function (o, i) {
        return '<button class="opt' + (isAr(o) ? '' : ' ltr') + '" data-opt="' + i + '"><span class="k">' + 'ABCD'[i] + '</span><span class="val" ' + dirOf(o) + '>' + E(o) + '</span></button>';
      }).join('') + '</div>' +
      '<div id="why" hidden></div>' +
      '<div class="qfoot"><button class="btn primary block" id="nextQ" disabled>' + (qIdx + 1 < total ? 'السؤال اللي بعده ›' : 'النتيجة ›') + '</button></div>' +
      '</div></div>';
  };

  V.quizResult = function (id, chIdx) {
    var st = HK.storyById(id), ch = st.chapters[chIdx];
    if (!ch || HK.chLocked(st, chIdx)) return V.story(id);
    var rec = HK.state.quiz[id + ':' + chIdx] || { ok: 0, total: ch.quiz.length };
    var total = ch.quiz.length, ok = rec.ok || 0;
    var pct = total ? Math.round(ok / total * 100) : 0;
    var done = HK.state.read[id] || (HK.state.read[id] = {});
    if (!done[chIdx]) {
      done[chIdx] = true;
      HK.today().ch = (HK.today().ch || 0) + 1;
      HK.save();
    }
    var lastCh = chIdx + 1 >= st.chapters.length;
    var vocab = Object.keys(ch.words || {}).slice(0, 4);
    var msg = pct >= 80 ? 'فهمك ممتاز 👏' : (pct >= 50 ? 'كويس، بس راجع الفصل تاني' : 'محتاج تقرا الفصل تاني بهدوء');
    return '<div class="screen"><div class="result">' +
      '<div class="score">' + ok + '/' + total + '</div>' +
      '<h2>' + (pct >= 80 ? 'برافو! خلصت الفصل' : 'خلصت الفصل') + '</h2><p>' + msg + '</p>' +
      (vocab.length ? '<div class="card" style="padding:14px;margin-top:18px;text-align:start">' +
        '<div class="hint" style="margin-bottom:8px">كلمات اتقنتها في الفصل — دوس تسمعها</div>' +
        '<div class="vocab" style="padding:0">' + vocab.map(function (w) {
          return '<button class="vchip" data-vocab="' + E(w) + '"><b>' + E(w) + '</b><span>' + E(ch.words[w]) + '</span></button>';
        }).join('') + '</div></div>' : '') +
      '<div class="rend" style="margin-top:18px">' +
      (lastCh
        ? '<button class="btn primary block" data-nav="#/story/' + id + '">اقفل القصة وارجع</button>'
        : '<button class="btn primary block" data-read="' + id + '" data-ch="' + (chIdx + 1) + '">الفصل اللي بعده ›</button>') +
      '<button class="btn block" data-nav="#/read/' + id + '/' + chIdx + '/0">راجع الفصل تاني</button>' +
      '<button class="btn ghost block" data-nav="#/home">الرئيسية</button>' +
      '</div></div></div>';
  };

  /* ---------- saved (المحفوظات) ---------- */
  V._saved = { tab: 'words', sort: 'new', q: '' };
  V.saved = function () {
    var s = V._saved;
    var words = Object.keys(HK.state.words).map(function (w) { return { w: w, o: HK.state.words[w] }; });
    var sents = (HK.state.sentences || []).slice();
    var q = (s.q || '').toLowerCase();
    if (q) {
      words = words.filter(function (x) { return (x.w + ' ' + x.o.ar).toLowerCase().indexOf(q) >= 0; });
      sents = sents.filter(function (x) { return (x.en + ' ' + x.ar + ' ' + (x.story || '')).toLowerCase().indexOf(q) >= 0; });
    }
    words.sort(function (a, b) { return s.sort === 'new' ? (b.o.ts || 0) - (a.o.ts || 0) : (a.o.ts || 0) - (b.o.ts || 0); });
    sents.sort(function (a, b) { return s.sort === 'new' ? (b.ts || 0) - (a.ts || 0) : (a.ts || 0) - (b.ts || 0); });
    var due = HK.dueWords().length;

    var html = '<div class="screen">' +
      V.topbar('محفوظاتي', words.length + ' كلمة · ' + sents.length + ' جملة') +
      '<div class="seg big" id="savedseg" style="margin-bottom:10px">' +
      '<button data-stab="words" class="' + (s.tab === 'words' ? 'on' : '') + '">كلمات (' + words.length + ')</button>' +
      '<button data-stab="sent" class="' + (s.tab === 'sent' ? 'on' : '') + '">جمل (' + sents.length + ')</button>' +
      '</div>' +
      '<div class="search"><span class="si">' + window.HKico('search', 18) + '</span><input id="sq" type="search" placeholder="دوّر في المحفوظات" value="' + E(s.q) + '"></div>' +
      '<div class="sortrow">' +
      '<button class="chip ' + (s.sort === 'new' ? 'on' : '') + '" data-sort="new">الأحدث</button>' +
      '<button class="chip ' + (s.sort === 'old' ? 'on' : '') + '" data-sort="old">الأقدم</button>' +
      '<div class="spacer"></div>' +
      '<button class="btn small primary" data-nav="#/flash">' + window.HKico('cards', 16) + ' ذاكرهم</button>' +
      '</div>';

    if (s.tab === 'words') {
      if (!words.length) {
        html += '<div class="empty"><span class="big">' + window.HKico('bookmark', 30) + '</span>' + (s.q ? 'مفيش كلمة بالبحث ده.' : 'لسه مفيش كلمات محفوظة.<br>دوس على أي كلمة في أي قصة وهتتحفظ هنا.') + '</div>' +
          (s.q ? '' : '<div class="rend"><button class="btn primary block" data-nav="#/library">افتح المكتبة</button></div>');
      } else {
        html += (due ? '<div class="rend" style="padding:0 0 10px"><button class="btn block" data-nav="#/review">' + window.HKico('refresh', 17) + ' راجع ' + due + ' كلمة مستحقة (مراجعة بتباعد)</button></div>' : '') +
          '<div class="wlist">' + words.map(function (x) {
            var st = HK.wordStatus(x.w);
            var cls = st === 'متقنة' ? 'done' : (st === 'جديدة' ? 'new' : '');
            return '<div class="wrow"><div style="min-width:0;flex:1">' +
              '<div class="en">' + E(x.w) + '</div>' +
              '<div class="ar">' + E(x.o.ar) + ' <span class="badge ' + cls + '" style="font-size:10px">' + st + '</span></div>' +
              (x.o.story ? '<div class="hint" style="font-size:11px">' + E((HK.lang === 'en' && HK.storyTitleEn(x.o.story)) || x.o.story) + '</div>' : '') +
              '</div>' +
              '<button class="mini" data-say="' + E(x.w) + '" aria-label="نطق">' + window.HKico('sound', 17) + '</button>' +
              '<button class="mini danger" data-del="' + E(x.w) + '" aria-label="حذف">' + window.HKico('trash', 17) + '</button></div>';
          }).join('') + '</div>';
      }
    } else {
      if (!sents.length) {
        html += '<div class="empty"><span class="big">✍️</span>' + (s.q ? 'مفيش جملة بالبحث ده.' : 'لسه مفيش جمل محفوظة.<br>في القارئ دوس على أيقونة الحفظ جنب أي جملة.') + '</div>';
      } else {
        html += '<div class="wlist">' + sents.map(function (x, i) {
          return '<div class="srow">' +
            '<div class="sen" style="direction:ltr;text-align:left">' + E(x.en) + '</div>' +
            '<div class="senar">' + E(x.ar || '') + '</div>' +
            '<div class="srow-foot">' +
            (x.storyId ? '<button class="ctxchip" data-ctx="' + x.storyId + ':' + (x.ch || 0) + '">' + E(x.story || 'القصة') + ' · فصل ' + ((x.ch || 0) + 1) + '</button>' : '<span></span>') +
            '<span class="spacer"></span>' +
            '<button class="mini" data-say="' + E(x.en) + '" aria-label="نطق">' + window.HKico('sound', 17) + '</button>' +
            '<button class="mini danger" data-delsen="' + i + '" aria-label="حذف">' + window.HKico('trash', 17) + '</button>' +
            '</div></div>';
        }).join('') + '</div>';
      }
    }

    html += '<div class="sec"><div class="sec-head"><h2>كلمات مجالك</h2></div><div class="story-list">' +
      (HK.DOMAINS || []).map(domainRow).join('') + '</div></div>';
    return html + '</div>';
  };

  /* ---------- flashcards from the user's own saved items ---------- */
  V.flash = function (idx, flipped) {
    var words = Object.keys(HK.state.words).map(function (w) { return { type: 'w', w: w, o: HK.state.words[w] }; });
    var sents = (HK.state.sentences || []).map(function (s) { return { type: 's', s: s }; });
    var cards = words.concat(sents);
    if (!cards.length) {
      return '<div class="screen">' + V.topbar('ذاكر محفوظاتك', 'مفيش حاجة محفوظة') +
        '<div class="empty"><span class="big">' + window.HKico('cards', 30) + '</span>احفظ كلمات وجمل الأول، وبعدين ذاكرهم من هنا.</div>' +
        '<div class="rend"><button class="btn primary block" data-nav="#/library">افتح المكتبة</button></div></div>';
    }
    idx = Math.max(0, Math.min(idx || 0, cards.length - 1));
    var c = cards[idx];
    var body;
    if (c.type === 'w') {
      body = '<div class="flash-en">' + E(c.w) + '</div>' +
        '<button class="mini" data-say="' + E(c.w) + '" style="margin:12px auto 0">' + window.HKico('sound', 18) + '</button>' +
        '<div class="flash-back"' + (flipped ? '' : ' hidden') + '>' + E(c.o.ar) + '</div>';
    } else {
      body = '<div class="flash-sen">' + E(c.s.en) + '</div>' +
        '<button class="mini" data-say="' + E(c.s.en) + '" style="margin:12px auto 0">' + window.HKico('sound', 18) + '</button>' +
        '<div class="flash-back"' + (flipped ? '' : ' hidden') + '>' + E(c.s.ar || '') + '</div>';
    }
    return '<div class="screen">' + V.topbar('ذاكر محفوظاتك', (idx + 1) + ' من ' + cards.length, '#/saved') +
      '<div class="card" style="padding:30px 18px;text-align:center">' + body + '</div>' +
      '<div class="rend">' +
      '<button class="btn primary block" data-flip="1">' + (flipped ? 'اقلب البطاقة' : 'شوف المعنى') + '</button>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:9px">' +
      '<button class="btn" data-flash="' + (idx - 1) + '">‹ السابقة</button>' +
      '<button class="btn" data-flash="' + (idx + 1) + '">' + (idx + 1 < cards.length ? 'التالية ›' : 'خلصت ✓') + '</button>' +
      '</div></div></div>';
  };

  function domainRow(d) {
    return '<button class="story" data-domain="' + d.id + '"><span class="thumb">' + d.emoji + '</span>' +
      '<span class="body"><b>' + E(d.title) + '</b><span class="en">' + E(d.en) + '</span>' +
      '<span class="row">' + V.badge(d.words.length + ' كلمة') + '</span></span></button>';
  }

  V.domain = function (id) {
    var d = null;
    (HK.DOMAINS || []).forEach(function (x) { if (x.id === id) d = x; });
    if (!d) return V.saved();
    return '<div class="screen">' + V.topbar(d.title, d.en, '#/words') +
      '<div class="card" style="padding:14px;margin-bottom:14px"><div class="hint">' + E(d.note) + '</div></div>' +
      '<div class="wlist">' + d.words.map(function (x) {
        var saved = !!HK.state.words[x[0]];
        return '<div class="wrow"><div style="min-width:0;flex:1"><div class="en">' + E(x[0]) + '</div>' +
          '<div class="ar">' + E(x[1]) + '</div></div>' +
          '<button class="mini" data-say="' + E(x[0]) + '" aria-label="نطق">' + window.HKico('sound', 17) + '</button>' +
          '<button class="mini ' + (saved ? 'on' : '') + '" data-save="' + E(x[0]) + '" data-ar="' + E(x[1]) + '" aria-label="حفظ">' + (saved ? window.HKico('check', 16) : window.HKico('plus', 16)) + '</button></div>';
      }).join('') + '</div></div>';
  };

  /* ---------- review ---------- */
  V.review = function () {
    var due = HK.dueWords();
    if (!due.length) {
      return '<div class="screen">' + V.topbar('مراجعة الكلمات', 'مفيش كلمة مستحقة دلوقتي') +
        '<div class="empty"><span class="big">' + window.HKico('check', 30) + '</span>مفيش كلمات مستحقة دلوقتي.<br>الكلمة بترجع بعد 3 أيام، وبعد أسبوع، وبعد شهر.</div>' +
        '<div class="rend"><button class="btn primary block" data-nav="#/saved">كلماتي</button></div></div>';
    }
    var w = HK.state.reviewQueue && HK.state.reviewQueue.length ? HK.state.reviewQueue[0] : due[0];
    var o = HK.state.words[w];
    if (!o) { HK.state.reviewQueue = []; return V.review(); }
    var options = [o.ar];
    var pool = Object.keys(HK.state.words).filter(function (x) { return x !== w && HK.state.words[x].ar !== o.ar; })
      .map(function (x) { return HK.state.words[x].ar; });
    while (options.length < 4 && pool.length) {
      options.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    }
    if (options.length < 4) {
      ['مكان', 'وقت', 'شخص', 'فعل'].forEach(function (x) { if (options.length < 4 && options.indexOf(x) < 0) options.push(x); });
    }
    options.sort(function () { return Math.random() - 0.5; });
    return '<div class="screen">' + V.topbar('مراجعة الكلمات', due.length + ' كلمة مستحقة', '#/words') +
      '<div class="card" style="padding:26px 16px;text-align:center">' +
      '<div style="font-family:var(--serif);font-size:34px;direction:ltr;letter-spacing:-.5px">' + E(w) + '</div>' +
      '<button class="mini" data-say="' + E(w) + '" style="margin:10px auto 0">' + window.HKico('sound', 18) + '</button>' +
      '<div class="hint" style="margin-top:12px">اختار المعنى الصح</div></div>' +
      '<div class="opts" id="revopts" style="margin-top:14px">' + options.map(function (op, i) {
        return '<button class="opt" data-rev="' + E(op) + '"><span class="k">' + 'ABCD'[i] + '</span><span class="val">' + E(op) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="qfoot"><button class="btn ghost block" data-nav="#/saved">خلص</button></div></div>';
  };

  /* ---------- progress ---------- */
  V.progress = function () {
    var s = HK.stats(), stk = HK.streak(), mins = HK.minutesToday(), goal = HK.state.goalMin || 5;
    var days = [];
    for (var i = 6; i >= 0; i--) {
      var d = new Date(); d.setDate(d.getDate() - i);
      var k = HK.dayKey(d), rec = HK.state.days[k];
      days.push({ k: k, d: d, on: !!(rec && (rec.min >= 1 || rec.ch > 0)), today: i === 0, min: rec ? Math.round(rec.min) : 0 });
    }
    var names = ['حد', 'تن', 'تل', 'أر', 'خم', 'جم', 'سب'];
    var tests = HK.state.tests.slice(-8);
    var maxPct = 100;
    var html = '<div class="screen">' + V.topbar('تقدمي', 'كل رقم هنا من شغلك إنت') +
      '<div class="grid2">' +
      '<div class="stat"><b>' + s.done + '/' + s.stories + '</b><span>قصة خلصتها</span></div>' +
      '<div class="stat"><b>' + s.words + '</b><span>كلمة في كلماتي</span></div>' +
      '<div class="stat"><b>' + mins + ' د</b><span>قراية النهاردة (هدف ' + goal + ')</span></div>' +
      '<div class="stat"><b>' + stk + '</b><span>سلسلة أيام</span></div>' +
      '</div>' +

      '<div class="sec"><div class="sec-head"><h2>آخر 7 أيام</h2></div>' +
      '<div class="card" style="padding:13px"><div class="days">' + days.map(function (x) {
        return '<div class="day ' + (x.on ? 'on' : '') + ' ' + (x.today ? 'today' : '') + '">' +
          '<div class="dot">' + (x.on ? '✓' : '') + '</div>' + names[x.d.getDay()] + '</div>';
      }).join('') + '</div></div></div>' +

      '<div class="sec"><div class="sec-head"><h2>الهدف اليومي</h2></div>' +
      '<div class="card"><div class="setrow"><div class="t">دقايق القراية في اليوم</div><div class="seg" id="goalseg">' +
      [5, 10, 15, 20].map(function (n) {
        return '<button data-goal="' + n + '" class="' + (goal === n ? 'on' : '') + '">' + n + '</button>';
      }).join('') + '</div></div></div></div>' +

      '<div class="sec"><div class="sec-head"><h2>اختبار المستوى</h2><span class="more">' + (HK.state.tests.length ? HK.state.tests.length + ' محاولة' : 'لسه مجربتوش') + '</span></div>' +
      '<div class="card" style="padding:14px">' +
      (tests.length ? '<div class="chart">' + tests.map(function (t) {
        var d = new Date(t.ts);
        return '<div class="bar"><i style="height:' + Math.max(6, Math.round(t.pct / maxPct * 60)) + 'px"></i>' +
          '<b>' + t.level + '</b><span>' + (d.getMonth() + 1) + '/' + d.getDate() + '</span></div>';
      }).join('') + '</div>' : '<div class="hint">اعمل الاختبار عشان تشوف مستواك وفرق كل محاولة عن اللي قبلها.</div>') +
      (HK.state.tests.length > 1 ? '<div class="kv" style="margin-top:10px"><span>الفرق عن أول محاولة</span><b>' + diffText() + '</b></div>' : '') +
      (HK.state.tests.length ? '<div class="kv"><span>أفضل نتيجة</span><b>' + bestText() + '</b></div>' : '') +
      '<div style="margin-top:12px"><button class="btn primary block" data-nav="#/test">' + (HK.state.tests.length ? 'أعد الاختبار' : 'ابدأ الاختبار') + '</button></div></div></div>' +

      '<div class="sec"><div class="sec-head"><h2>تقدمك في المستويات</h2></div><div class="levels">' +
      HK.LEVELS.map(function (lv) {
        var list = HK.STORIES.filter(function (x) { return x.level === lv.id; });
        var done = list.filter(HK.storyDone).length;
        var p = list.length ? Math.round(done / list.length * 100) : 0;
        return '<div class="level-row"><span class="lv" style="background:' + lv.c + '">' + lv.id + '</span>' +
          '<span class="mid"><b>' + lv.name + '</b><span class="bar"><i style="width:' + p + '%;background:' + lv.c + '"></i></span></span>' +
          '<span class="pct">' + done + '/' + list.length + '</span></div>';
      }).join('') + '</div></div>' +

      '<div class="sec"><div class="sec-head"><h2>الموسيقى</h2></div><div class="card">' +
      '<div class="setrow"><div class="t">موسيقى خافتة ورا القراءة والاستماع</div>' +
      '<div class="seg"><button data-music="1" class="' + (HK.state.music.on ? 'on' : '') + '">شغالة</button>' +
      '<button data-music="0" class="' + (!HK.state.music.on ? 'on' : '') + '">مقفولة</button></div></div>' +
      '<div class="setrow"><div class="t">المستوى</div><input type="range" min="0" max="60" value="' + HK.state.music.vol + '" id="mvol2"></div>' +
      '<div style="padding:0 14px 12px" class="hint">الموسيقى متولدة جوّه التطبيق (Web Audio) — مفيش أي ملف محمي بحقوق. بتوطى لوحدها وقت الراوي.</div>' +
      '</div></div>' +

      '<div class="sec"><div class="sec-head"><h2>الإشعارات</h2></div><div class="card">' +
      '<div class="setrow"><div class="t">تذكير مذاكرة يومي</div><div class="seg"><button data-notif="1" class="' + (HK.state.notif.on ? 'on' : '') + '">مفعّل</button>' +
      '<button data-notif="0" class="' + (!HK.state.notif.on ? 'on' : '') + '">مقفول</button></div></div>' +
      '<div class="setrow"><div class="t">وقت التذكير</div><input type="time" id="ntime" value="' + HK.state.notif.time + '" style="font:inherit;border:1px solid var(--line);border-radius:10px;padding:6px 8px"></div>' +
      '<div style="padding:0 14px 10px"><div class="hint">' + notifHint() + '</div>' +
      '<div class="rend" style="padding-top:10px;grid-template-columns:1fr 1fr"><button class="btn small" id="ntest">إشعار تجريبي</button>' +
      '<button class="btn small primary" id="nask">فعّل الإشعارات</button></div></div>' +
      '</div></div>' +

      '<div class="sec"><div class="sec-head"><h2>إعدادات</h2></div><div class="card">' +
      '<div class="setrow"><div class="t">اللغة</div><div class="seg" id="langseg">' +
      '<button data-lang="ar" class="' + (HK.lang === 'ar' ? 'on' : '') + '">عربي</button>' +
      '<button data-lang="en" class="' + (HK.lang === 'en' ? 'on' : '') + '">English</button></div></div>' +
      '<div class="setrow"><div class="t">الترجمة العربية تحت كل جملة</div><div class="seg" id="trseg">' +
      '<button data-tr="0" class="' + (HK.state.showTr === false ? 'on' : '') + '">مخفية</button>' +
      '<button data-tr="1" class="' + (HK.state.showTr === true ? 'on' : '') + '">ظاهرة</button></div></div>' +
      '<div class="setrow"><div class="t">ثبّت التطبيق على الشاشة</div><button class="btn small" id="install">تثبيت</button></div>' +
      '<div class="setrow"><div class="t">مسح كل تقدمي</div><button class="btn small" id="reset" style="color:var(--red)">مسح</button></div>' +
      '<div class="setrow"><div class="t">الإصدار</div><span class="hint" style="direction:ltr">' + (HK.VERSION || 'v1.0') + '</span></div>' +
      '</div></div>' +
      '<div class="hint" style="padding:6px 2px 0">التطبيق بيشتغل من غير إنترنت بعد أول فتح. كل بياناتك على جهازك بس — مفيش أي حساب أو بيانات شخصية بتتبعت لأي سيرفر.</div>' +
      '</div>';
    return html;
  };
  function diffText() {
    var t = HK.state.tests;
    if (t.length < 2) return '—';
    var d = t[t.length - 1].pct - t[0].pct;
    return '<bdi dir="ltr">' + (d > 0 ? '+' : '') + d + '%</bdi>';
  }
  function bestText() {
    var best = 0;
    HK.state.tests.forEach(function (t) { if (t.pct > best) best = t.pct; });
    return '<bdi dir="ltr">' + best + '%</bdi>';
  }
  function notifHint() {
    var p = HK.notifPermission();
    if (p === 'unsupported') return 'المتصفح ده مش بيدعم الإشعارات.';
    if (p === 'granted') return 'الإشعارات مسموحة. تذكير واحد في اليوم، وسقف إشعارين، ومفيش إشعارات من 11 بالليل لـ7 الصبح.';
    if (p === 'denied') return 'الإشعارات مرفوضة من إعدادات المتصفح — لازم تسمح بيها من إعدادات الموقع.';
    return 'على الآيفون: لازم تضيف التطبيق على الشاشة الرئيسية الأول، وبعدها تسمح بالإشعارات.';
  }

  /* ---------- level test ---------- */
  V.testIntro = function () {
    var t = HK.state.tests, last = t.length ? t[t.length - 1] : null;
    return '<div class="screen">' + V.topbar('اختبار المستوى', '20 سؤال · قواعد ومفردات وقراءة واستماع', '#/home') +
      '<div class="card" style="padding:18px">' +
      '<div style="font-size:19px;font-weight:900;margin-bottom:8px">اعرف مستواك الحقيقي</div>' +
      '<div class="hint" style="line-height:1.9">الأسئلة بتتدرج لوحدها: لو جاوبت صح السؤال اللي بعده بيصعب، ولو غلط بيسهل. في الآخر هيطلعلك مستوى CEFR (A1–C1) وقصص على مقاسك.<br>الاختبار متاح في أي وقت، وكل محاولة بتتسجل عشان تشوف فرقك.</div>' +
      (last ? '<div class="kv" style="margin-top:14px"><span>آخر محاولة</span><b>' + last.level + ' · <bdi dir="ltr">' + last.pct + '%</bdi></b></div>' : '') +
      '<div style="margin-top:16px"><button class="btn primary block" id="startTest">ابدأ الاختبار</button></div></div>' +
      '<div class="hint" style="padding:10px 2px">في سؤال استماع: هتسمع جملة إنجليزي بصوت المتصفح وتختار معناها.</div></div>';
  };

  V.testQ = function () {
    var r = HK.testRun;
    if (!r || r.idx >= r.items.length) return V.testResult();
    var q = r.items[r.idx];
    return '<div class="screen quiz">' +
      '<div class="topbar"><button class="iconbtn" data-test-exit="1" aria-label="إغلاق الاختبار">✕</button>' +
      '<div><div class="ttl">اختبار المستوى</div><div class="sub">سؤال ' + (r.idx + 1) + ' من ' + (r.target || 20) + ' · مستوى ' + bandName(q.d) + '</div></div><div class="spacer"></div></div>' +
      '<div class="rbar" style="margin:0 0 14px"><i style="width:' + Math.round(r.idx / (r.target || 20) * 100) + '%"></i></div>' +
      '<div class="qcard">' +
      (q.t === 'l' ? '<div style="text-align:center;margin-bottom:14px"><button class="btn primary" id="playQ">' + window.HKico('sound', 17) + ' اسمع الجملة</button></div>' : '') +
      '<div class="qtext" ' + dirOf(q.q) + '>' + E(q.q) + '</div>' +
      '<div class="opts" id="opts">' + q.o.map(function (o, i) {
        return '<button class="opt' + (isAr(o) ? '' : ' ltr') + '" data-opt="' + i + '"><span class="k">' + 'ABCD'[i] + '</span><span class="val" ' + dirOf(o) + '>' + E(o) + '</span></button>';
      }).join('') + '</div>' +
      '<div id="why" hidden></div>' +
      '<div class="qfoot"><button class="btn primary block" id="nextQ" disabled>' + (r.idx + 1 < r.items.length ? 'التالي ›' : 'شوف نتيجتي ›') + '</button></div>' +
      '</div></div>';
  };
  function bandName(d) { return ['', 'A1', 'A2', 'B1', 'B2', 'C1'][d] || ''; }

  V.testResult = function () {
    var r = HK.testRun;
    var total = r.items.length, ok = 0;
    r.answers.forEach(function (a) { if (a) ok++; });
    var pct = Math.round(ok / total * 100);
    var level = HK.computeLevel(r);
    var prev = HK.state.tests.length ? HK.state.tests[HK.state.tests.length - 1].level : null;
    var promoted = prev && HK.LEVELS.findIndex(function (x) { return x.id === level; }) > HK.LEVELS.findIndex(function (x) { return x.id === prev; });
    var list = HK.STORIES.filter(function (x) { return x.level === level; });
    return '<div class="screen"><div class="result">' +
      '<div class="score" style="background:' + HK.levelInfo(level).c + '1a;color:' + HK.levelInfo(level).c + '">' + level + '</div>' +
      '<h2>' + (promoted ? 'اترقيت! 🎉' : 'مستواك الحالي') + '</h2>' +
      '<p><bdi dir="ltr">' + pct + '%</bdi> صح · ' + ok + ' من ' + total + (prev ? ' · آخر مستوى: ' + prev : '') + '</p>' +
      '</div>' +
      '<div class="card" style="padding:16px;margin-top:6px">' +
      '<div style="font-weight:850;margin-bottom:8px">قصص على مستواك (' + level + ')</div>' +
      '<div class="story-list">' + (list.length ? list.map(V.storyCard).join('') : '<div class="hint">قصص المستوى ده قريب.</div>') + '</div>' +
      '</div>' +
      '<div class="rend"><button class="btn primary block" data-nav="#/library?level=' + level + '">افتح مكتبة ' + level + '</button>' +
      '<button class="btn block" data-nav="#/test">أعد الاختبار</button>' +
      '<button class="btn ghost block" data-nav="#/progress">شوف تقدمي</button></div></div>';
  };

  window.V = V;
})();
