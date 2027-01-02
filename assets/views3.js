/* Let's English — views part 3: profile (ملفي), learn (تعلّم), words (كلماتي), more (المزيد), settings */
(function () {
  'use strict';
  var HK = window.HK, V = window.V;
  var E = HK.esc;

  function ico(n, s) { return window.HKico(n, s); }
  function LTR(n) { return '<bdi dir="ltr">' + n + '</bdi>'; }
  function mix(s) {
    var str = String(s == null ? '' : s), out = '', i = 0, m;
    var re = /[A-Za-z][A-Za-z0-9'\u2019 \/.,\-]*[A-Za-z0-9'.]/g;
    while ((m = re.exec(str))) {
      out += E(str.slice(i, m.index)) + '<bdi dir="ltr">' + E(m[0]) + '</bdi>';
      i = m.index + m[0].length;
    }
    return out + E(str.slice(i));
  }

  function G() { return window.HEKAYA_GRAMMAR || []; }
  function mark() {
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#F5E000"/>' +
      '<polygon points="14,32 48,26 48,74 14,80" fill="#111"/><polygon points="52,26 86,32 86,80 52,74" fill="#111"/>' +
      '<polygon points="20.1,43.6 41.9,39.7 41.9,43.2 20.1,47.1" fill="#F5E000"/><polygon points="58.1,39.7 79.9,43.6 79.9,47.1 58.1,43.2" fill="#F5E000"/><polygon points="20.1,53.2 41.9,49.3 41.9,52.8 20.1,56.7" fill="#F5E000"/><polygon points="58.1,49.3 79.9,53.2 79.9,56.7 58.1,52.8" fill="#F5E000"/><polygon points="20.1,62.8 41.9,58.9 41.9,62.4 20.1,66.3" fill="#F5E000"/><polygon points="58.1,58.9 79.9,62.8 79.9,66.3 58.1,62.4" fill="#F5E000"/>' +
      '</svg>';
  }

  /* ---------- shared numbers ---------- */
  function daysBack(n) {
    var min = 0, ch = 0, words = 0, d = new Date();
    for (var i = 0; i < n; i++) {
      var r = HK.state.days[HK.dayKey(d)];
      if (r) { min += r.min || 0; ch += r.ch || 0; words += r.words || 0; }
      d.setDate(d.getDate() - 1);
    }
    return { min: Math.round(min), ch: ch, words: words };
  }
  function knownN() { return HK.wordCounts().known; }
  function allWordsN() { return Object.keys(HK.state.words).length; }
  function quizOkN() {
    var n = 0;
    Object.keys(HK.state.quiz || {}).forEach(function (k) { n += (HK.state.quiz[k].ok || 0); });
    return n;
  }
  function pointsN() {
    var s = HK.stats();
    return s.ch * 20 + allWordsN() * 5 + quizOkN() * 10 + (HK.state.tests || []).length * 15 + HK.streak() * 10;
  }
  function grammarDoneN() {
    var n = 0;
    G().forEach(function (g) { if (HK.state.grammar && HK.state.grammar[g.id]) n++; });
    return n;
  }
  function fav(w) { return !!(HK.state.fav && HK.state.fav[w]); }
  function levelIndex(id) {
    for (var i = 0; i < HK.LEVELS.length; i++) if (HK.LEVELS[i].id === id) return i;
    return 0;
  }
  /* every level is open: nothing is paid for, so no level is held back.
     Chapters inside a story still open one after another. */
  function levelUnlocked() { return true; }
  /* the level a learner is actually reading at: highest level with a finished chapter,
     otherwise the first level with unread chapters */
  function readingLevelIdx() {
    var best = -1;
    HK.LEVELS.forEach(function (lv, i) {
      var any = HK.STORIES.some(function (st) { return st.level === lv.id && HK.storyRead(st) > 0; });
      if (any) best = i;
    });
    if (best >= 0) return best;
    for (var i = 0; i < HK.LEVELS.length; i++) {
      var has = HK.STORIES.some(function (st) { return st.level === HK.LEVELS[i].id; });
      if (has) return i;
    }
    return 0;
  }
  function levelState(i) {
    var lv = HK.LEVELS[i].id;
    var list = HK.STORIES.filter(function (x) { return x.level === lv; });
    var done = list.filter(HK.storyDone).length;
    if (!list.length) return { key: 'soon', txt: 'قريبًا', dot: '#C9C3B8' };
    if (done === list.length) return { key: 'done', txt: 'مكتمل', dot: '#8A6A00' };
    if (!levelUnlocked(i)) return { key: 'lock', txt: 'مقفول', dot: '#C9C3B8' };
    if (done > 0) return { key: 'open', txt: 'مفتوح · ' + done + ' من ' + list.length, dot: '#8A6A00' };
    return { key: 'open', txt: 'مفتوح', dot: '#8A6A00' };
  }
  V.levelState = levelState;

  /* ---------- the words box (shared by تعلّم and كلماتي) ---------- */
  V.wordsBox = function () {
    var total = allWordsN(), k = knownN(), l = Math.max(0, total - k);
    var kp = total ? Math.round(k / total * 100) : 0;
    return '<div class="wbox">' +
      '<div class="wbox-top"><span class="wbox-t">الكلمات <b>' + total + '</b></span>' +
      '<span class="wbox-pills">' +
      '<span class="wpill learn">أتعلم ' + l + '</span>' +
      '<span class="wpill know">أعرف ' + k + '</span>' +
      '</span></div>' +
      '<div class="splitbar"><i class="sb-learn" style="width:' + (100 - kp) + '%"></i><i class="sb-know" style="width:' + kp + '%"></i></div>' +
      '</div>';
  };

  /* ---------- ملفي ---------- */
  V._profile = { range: 'day' };
  function ringArc(r, frac, color, w) {
    var c = 2 * Math.PI * r;
    var dash = Math.max(0, Math.min(1, frac)) * c;
    return '<circle cx="60" cy="60" r="' + r + '" stroke="#EDE7DB" stroke-width="' + w + '" fill="none"/>' +
      '<circle class="arc" cx="60" cy="60" r="' + r + '" stroke="' + color + '" stroke-width="' + w + '" fill="none"' +
      ' stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '"' +
      ' style="--from:' + c.toFixed(1) + ';--to:' + (c - dash).toFixed(1) + '"/>';
  }

  V.profile = function () {
    var range = V._profile.range;
    var n = range === 'day' ? 1 : range === 'week' ? 7 : 30;
    var d = daysBack(n);
    var goal = HK.state.goalMin || 5;
    var target = goal * n;
    var pct = Math.min(100, Math.round(d.min / Math.max(1, target) * 100));
    var s = HK.stats(), stk = HK.streak();
    var lvIdx = readingLevelIdx();
    var lv = HK.LEVELS[lvIdx];
    var lvStories = HK.STORIES.filter(function (x) { return x.level === lv.id; });
    var remain = 0, lvTotal = 0;
    lvStories.forEach(function (st) { remain += st.chapters.length - HK.storyRead(st); lvTotal += st.chapters.length; });
    var lvPct = lvTotal ? Math.round((lvTotal - remain) / lvTotal * 100) : 0;
    var empty = d.min === 0 && d.ch === 0 && d.words === 0;
    var chFrac = lvTotal ? Math.min(1, d.ch / lvTotal) : 0;
    var wFrac = Math.min(1, d.words / Math.max(5, n * 3));
    var periodName = range === 'day' ? 'تقدم اليوم' : range === 'week' ? 'التقدم الأسبوعي' : 'التقدم الشهري';

    var badges = [
      { t: 'أول فصل', got: s.ch >= 1, i: 'book' },
      { t: '10 كلمات', got: allWordsN() >= 10, i: 'bookmark' },
      { t: 'قصة كاملة', got: s.done >= 1, i: 'spark' },
      { t: '3 أيام ورا بعض', got: stk >= 3, i: 'flame' },
      { t: 'اختبار مستوى', got: (HK.state.tests || []).length > 0, i: 'target' },
      { t: '5 فصول', got: s.ch >= 5, i: 'check' }
    ];
    var gotN = badges.filter(function (b) { return b.got; }).length;
    var badgesN = badges.length;
    var badgesHTML = badges.map(function (b) {
      return '<div class="bchip ' + (b.got ? 'got' : '') + '"><span class="bi">' + ico(b.i, 18) + '</span><span>' + b.t + '</span></div>';
    }).join('');

    return '<div class="screen profile">' +
      '<div class="phead"><button class="iconbtn" data-nav="#/settings" aria-label="الإعدادات">' + ico('gear', 20) + '</button>' +
      '<div class="ttl">ملفي</div></div>' +

      '<div class="phero">' +
      '<span class="phero-av">' + ico('book', 24) + '</span>' +
      '<span class="phero-txt"><b>' + E(HK.state.name || 'متعلم جديد') + '</b><span>مستوى ' + LTR(lvIdx + 1) + ' · ' + LTR(pointsN()) + ' نقطة</span></span>' +
      '</div>' +

      '<div class="seg big three" id="prange">' +
      '<button data-rng="day" class="' + (range === 'day' ? 'on' : '') + '">يومي</button>' +
      '<button data-rng="week" class="' + (range === 'week' ? 'on' : '') + '">أسبوعي</button>' +
      '<button data-rng="month" class="' + (range === 'month' ? 'on' : '') + '">شهري</button>' +
      '</div>' +

      '<div class="ringcard">' +
      '<div class="rc-head"><b>' + periodName + '</b><span>' + LTR(Math.min(d.min, target)) + ' من ' + LTR(target) + ' ' + (target > 2 ? 'دقائق' : 'دقيقة') + (d.min > target ? ' · +' + LTR(d.min - target) + ' زيادة' : '') + '</span></div>' +
      '<div class="rc-body">' +
      '<div class="rc-legend">' +
      '<div class="lrow"><span class="ldot" style="background:#E0B32A"></span><span class="llbl">التقدم العام</span><b class="lval">' + LTR(lvPct) + '%</b></div>' +
      '<div class="lrow"><span class="ldot" style="background:#121212"></span><span class="llbl">فصول</span><b class="lval">' + LTR(d.ch) + '</b></div>' +
      '<div class="lrow"><span class="ldot" style="background:#C9C0AE"></span><span class="llbl">كلمات جديدة</span><b class="lval">' + LTR(d.words) + '</b></div>' +
      '</div>' +
      '<svg class="rc-rings" viewBox="0 0 120 120" aria-hidden="true">' +
      '<g transform="rotate(-90 60 60)">' + ringArc(46, lvPct / 100, '#E0B32A', 9) + ringArc(34, chFrac, '#121212', 8) + ringArc(22, wFrac, '#C9C0AE', 7) + '</g>' +
      '<circle cx="60" cy="60" r="9" fill="#FFF7D6"/>' +
      '</svg>' +
      '</div>' +
      (empty ? '<div class="rc-empty"><span class="rce-ico">' + ico('spark', 15) + '</span><span>لسه مفيش قراية في الفترة دي — فصل واحد كفاية تبدأ.</span></div>' : '') +
      '</div>' +

      '<div class="lvcard">' +
      '<div class="cm-top"><b>تقديمي</b><span class="lvbadge">المستوى ' + LTR(lvIdx + 1) + '</span></div>' +
      '<div class="lvline">يتبقى <b>' + LTR(remain) + ' فصل</b> في ' + lv.id + ' · ' + E(lv.name) + '</div>' +
      '<div class="bar" style="margin-top:10px"><i style="width:' + Math.max(3, lvPct) + '%"></i></div>' +
      '<button class="btn primary block" style="margin-top:12px" data-nav="#/learn">افتح المسار</button>' +
      '</div>' +

      '<div class="coach">' +
      '<div class="coach-ico">' + ico('spark', 20) + '</div>' +
      '<div><b>الكوتش</b><p>' + coachLine(d, stk, goal) + '</p></div>' +
      '</div>' +

      goalCardsHTML(goal) +

      '<div class="sec"><div class="sec-head"><h2>إحصائيات</h2></div>' +
      '<div class="grid2">' +
      '<div class="stat"><span class="stico">' + ico('flame', 18) + '</span><b>' + LTR(stk) + '</b><span>' + streakWord(stk) + '</span></div>' +
      '<div class="stat"><span class="stico">' + ico('star', 18) + '</span><b>' + LTR(pointsN()) + '</b><span>إجمالي النقاط</span></div>' +
      '<div class="stat"><span class="stico">' + ico('bolt', 18) + '</span><b>' + LTR(bestStreak()) + '</b><span>أعلى حماسة</span></div>' +
      '<div class="stat"><span class="stico">' + ico('book', 18) + '</span><b>' + LTR(HK.stats().done) + '</b><span>القصص المنجزة</span></div>' +
      '<div class="stat"><span class="stico">' + ico('check', 18) + '</span><b>' + LTR(HK.stats().ch) + '</b><span>الفصول المنجزة</span></div>' +
      '<div class="stat"><span class="stico">' + ico('cards', 18) + '</span><b>' + LTR(practiceN()) + '</b><span>التدريبات</span></div>' +
      '<div class="stat"><span class="stico">' + ico('clock', 18) + '</span><b><bdi dir="ltr">' + readHours() + '</bdi></b><span>ساعات القراءة</span></div>' +
      '<div class="stat"><span class="stico">' + ico('bookmark', 18) + '</span><b>' + LTR(allWordsN()) + '</b><span>الكلمات المحفوظة</span></div>' +
      '</div></div>' +

      weekStripHTML() +

      '<div class="sec"><div class="sec-head"><h2>شارات</h2><span class="more">' + gotN + '/' + badgesN + '</span></div>' +
      '<div class="badgegrid">' + badgesHTML + '</div></div>' +
      '</div>';
  };


  function streakWord(n) {
    if (n === 0) return 'لسه مفيش سلسلة';
    if (n === 1) return 'يوم واحد ورا بعض';
    if (n === 2) return 'يومين ورا بعض';
    if (n <= 10) return 'أيام ورا بعض';
    return 'يوم ورا بعض';
  }
  function bestStreak() {
    var keys = Object.keys(HK.state.days || {}).sort(), best = 0, run = 0, prev = null;
    keys.forEach(function (k) {
      var x = HK.state.days[k];
      if (!x || !(x.min >= 1 || x.ch > 0)) { run = 0; prev = k; return; }
      if (prev && (new Date(k) - new Date(prev)) === 864e5) run++; else run = 1;
      prev = k;
      if (run > best) best = run;
    });
    return best;
  }
  function practiceN() {
    var n = 0;
    Object.keys(HK.state.words || {}).forEach(function (w) {
      var sk = HK.wordSkills(w);
      for (var i = 0; i < 6; i++) n += sk[i];
    });
    return n;
  }
  function readHours() {
    var min = 0;
    Object.keys(HK.state.days || {}).forEach(function (k) { min += (HK.state.days[k].min || 0); });
    if (min < 60) return min + ' دقيقة';
    return (min / 60).toFixed(1) + ' ساعة';
  }
  function goalCardsHTML(goal) {
    var t = HK.today();
    var chDone = Math.min(1, t.ch || 0);
    var prDone = Math.min(2, t.prac || 0);
    return '<div class="sec"><div class="sec-head"><h2>هدف النهاردة</h2>' +
      '<button class="more" data-goalpick="1">تعديل هدفك</button></div>' +
      '<div class="goal2">' +
      '<div class="g2"><span class="g2-l">فصول</span><b><bdi dir="ltr">' + chDone + '/1</bdi></b></div>' +
      '<div class="g2"><span class="g2-l">تدريبات</span><b><bdi dir="ltr">' + prDone + '/2</bdi></b></div>' +
      '<button class="g2 rest" data-rest="1">' + ico('moon', 16) + ' يوم الراحة</button>' +
      '</div></div>';
  }
  function weekStripHTML() {
    var names = ['أحد', 'تنين', 'تلاتا', 'أربع', 'خميس', 'جمعة', 'سبت'];
    var now = new Date();
    var start = new Date(now); start.setDate(now.getDate() - now.getDay());
    var cells = names.map(function (n, i) {
      var d = new Date(start); d.setDate(start.getDate() + i);
      var k = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
      var x = HK.state.days[k];
      var on = !!(x && (x.min >= 1 || x.ch > 0));
      var today = d.toDateString() === now.toDateString();
      return '<div class="wd' + (on ? ' on' : '') + (today ? ' today' : '') + '">' +
        '<span class="wd-n">' + n + '</span>' +
        '<span class="wd-d">' + (on ? window.HKico('check', 13) : '') + '</span></div>';
    }).join('');
    return '<div class="sec"><div class="sec-head"><h2>أسبوعك</h2></div><div class="wstrip">' + cells + '</div></div>';
  }
  function coachLine(d, stk, goal) {
    if (!allWordsN() && !HK.stats().ch) return 'ابدأ بأول فصل في المستوى الأول — عشر دقايق في اليوم تكفي إنك تبني عادة.';
    if (d.min === 0) return 'لسه مفيش قراية النهاردة. افتح فصل قصير واقرأه بصوت عالي — أسرع طريقة لتثبيت الكلمات.';
    if (d.min < goal) return 'قربت من هدفك: ' + d.min + ' من ' + goal + ' دقيقة. كمّل شوية صغيرين وتقفل الهدف.';
    if (stk >= 3) return 'سلسلة ' + stk + ' أيام — متكسرهاش. راجع كلماتك المستحقة النهاردة قبل ما تنام.';
    return 'هدف النهاردة اتقفل. لو عندك خمس دقايق كمان، راجع كلماتك المستحقة.';
  }

  /* ---------- تعلّم ---------- */
  V._learn = { open: null };
  V.learn = function () {
    var mins = HK.minutesToday(), stk = HK.streak(), goal = HK.state.goalMin || 5;
    var openIdx = -1;
    if (V._learn.open === 'none') { openIdx = -1; }
    else if (V._learn.open) openIdx = levelIndex(V._learn.open);
    if (openIdx < 0 && V._learn.open !== 'none') {
      for (var i = 0; i < HK.LEVELS.length; i++) {
        var stt = levelState(i);
        if (stt.key === 'open') { openIdx = i; break; }
      }
      if (openIdx < 0) openIdx = 0;
    }
    var html = '<div class="screen learn">' +
      '<div class="lbar">' +
      '<span class="lbar-item bolt">' + ico('clock', 17) + '<b>' + LTR(mins) + '</b><span>دقيقة</span></span>' +
      '<span class="lbar-item">' + ico('target', 17) + '<b>' + LTR(goal) + '</b><span>هدف</span></span>' +
      '<span class="spacer"></span>' +
      '<span class="lbar-item flame">' + ico('flame', 17) + '<b>' + LTR(stk) + '</b></span>' +
      '<span class="avatar sm" data-nav="#/profile">' + mark() + '</span>' +
      '</div>' +
      V.wordsBox() +
      '<div class="pathway">';

    HK.LEVELS.forEach(function (lv, i) {
      var stt = levelState(i);
      var isOpen = i === openIdx;
      var list = HK.STORIES.filter(function (x) { return x.level === lv.id; });
      var grams = G().filter(function (g) { return g.level === lv.id; });
      html += '<div class="lvlwrap">' +
        '<button class="lvlrow ' + (isOpen ? 'open' : '') + '" data-lopen="' + lv.id + '">' +
        '<span class="lvname"><b>المستوى ' + (i + 1) + '</b><span class="' + stt.key + '">' + stt.txt + '</span></span>' +
        '<span class="lvright"><span class="lvdot" style="background:' + stt.dot + '"></span>' +
        '<span class="lvchev">' + (isOpen ? '⌃' : '⌄') + '</span></span>' +
        '</button>';

      if (isOpen) {
        html += '<div class="pbody">';
        if (stt.key === 'lock') {
          list.forEach(function (st) {
            html += '<div class="pcard locked">' +
              '<span class="plock">' + ico('lock', 15) + '</span>' +
              '<span class="pcover">' + HK.art(HK.coverFor(st)) + '</span>' +
              '<span class="pbadge">' + st.level + ' · ' + st.chapters.length + ' فصول</span>' +
              '<span class="ptitle">' + E(V.titleOf(st)) + '</span>' +
              '<span class="pen" dir="ltr">' + E(st.titleEn) + '</span>' +
              '<span class="plocktxt">' + ico('lock', 14) + ' القصة مقفلة</span>' +
              '</div>';
          });
        } else if (!list.length) {
          var up = (HK.UPCOMING || []).filter(function (u) { return u.level === lv.id; })[0];
          html += '<div class="soonbox">' +
            '<span class="soonbig">قريبًا</span>' +
            '<span class="soonline">' + (up ? E(up.title) + ' — قصة كاملة على مستوى ' + lv.id : 'قصص المستوى ده لسه بتتكتب') + '</span>' +
            '</div>';
        } else {
          list.forEach(function (st) {
            var read = HK.storyRead(st), total = st.chapters.length, done = HK.storyDone(st);
            html += '<div class="pcard' + (done ? ' done' : '') + '">' +
              (done ? '<span class="tick">✓</span>' : '') +
              '<span class="pcover">' + HK.art(HK.coverFor(st)) + '</span>' +
              '<span class="pbadge">' + st.level + ' · ' + read + '/' + total + '</span>' +
              '<span class="ptitle">' + E(V.titleOf(st)) + '</span>' +
              '<span class="pen" dir="ltr">' + E(st.titleEn) + '</span>' +
              '<span class="chip-open' + (stt.key === 'lock' ? ' soft' : '') + '">' + (done ? 'مكتمل' : stt.key === 'lock' ? 'مقفول' : 'مفتوح') + '</span>' +
              '<button class="pbtn" data-open-story="' + st.id + '">' + (read ? 'اقرأ مرة أخرى' : 'ابدأ القراءة') + '</button>' +
              '</div>';
          });
        }
        html += '</div>';
      }
      html += '</div>';
    });
    html += '</div>' +
      '<div class="hint" style="padding:10px 2px 0">المسار ماشي بالمستوى: كل مستوى فيه قصص كلاسيكية معاد كتابتها على نفس المستوى.</div>' +
      '</div>';
    return html;
  };

  /* ---------- grammar lesson ---------- */
  V.grammar = function (id) {
    var g = null;
    G().forEach(function (x) { if (x.id === id) g = x; });
    if (!g) return V.learn();
    var gd = !!(HK.state.grammar && HK.state.grammar[g.id]);
    return '<div class="screen">' + V.topbar(g.ar, g.level + ' · ' + g.en, '#/learn') +
      '<div class="ghero"><span class="gchip">Grammar</span><div class="gbubble big" dir="ltr">' + E(g.bubble) + '</div>' +
      '<div class="ghero-sub">' + E(g.blurb) + '</div></div>' +
      '<div class="sec" style="margin-top:16px"><div class="sec-head"><h2>القاعدة</h2></div>' +
      '<div class="card" style="padding:14px"><ul class="glist">' +
      g.points.map(function (p) { return '<li>' + mix(p) + '</li>'; }).join('') +
      '</ul></div></div>' +
      '<div class="sec"><div class="sec-head"><h2>أمثلة</h2></div>' +
      g.examples.map(function (ex) {
        return '<div class="gex"><div class="gex-en" dir="ltr">' + E(ex[0]) + '</div>' +
          '<div class="gex-ar">' + E(ex[1]) + '</div>' +
          '<button class="mini" data-say="' + E(ex[0]) + '" aria-label="نطق">' + ico('sound', 16) + '</button></div>';
      }).join('') + '</div>' +
      '<div class="rend" style="margin-top:14px">' +
      '<button class="btn ' + (gd ? '' : 'primary') + ' block" data-gdone="' + g.id + '">' + (gd ? 'شيل علامة الإكمال' : 'خلصت الدرس ✓') + '</button>' +
      '<button class="btn ghost block" data-nav="#/learn">ارجع للمسار</button>' +
      '</div></div>';
  };

  /* ---------- كلماتي ---------- */
  V._words = { tab: 'all', lvl: 'all', q: '', sort: 'new', add: false, dict: false, exp: '' };
  V.wordsScreen = function () {
    var s = V._words;
    var all = Object.keys(HK.state.words).map(function (w) { return { w: w, o: HK.state.words[w] }; })
      .filter(function (x) { return !(x.o && typeof x.o === 'object' && x.o.arch); });
    var k = knownN();
    var q = (s.q || '').toLowerCase();
    var list = all.filter(function (x) {
      var o = x.o;
      if (s.tab === 'known' && HK.wordState(x.w) !== 'known') return false;
      if (s.tab === 'learn' && HK.wordState(x.w) === 'known') return false;
      if (s.lvl !== 'all' && o.level !== s.lvl) return false;
      if (q && (x.w + ' ' + (o.ar || '')).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    list.sort(function (a, b) {
      if (fav(a.w) !== fav(b.w)) return fav(a.w) ? -1 : 1;
      return s.sort === 'new' ? (b.o.ts || 0) - (a.o.ts || 0) : (a.o.ts || 0) - (b.o.ts || 0);
    });

    var html = '<div class="screen words">' +
      '<div class="phead"><div class="ttl">كلماتي</div>' +
      '<div class="wsum"><span class="wsum-i">' + LTR(HK.wordCounts().known) + ' أعرف</span><span class="wsum-i learn">' + LTR(HK.wordCounts().learn) + ' تعلم</span><span class="wsum-i tot">' + LTR(HK.wordCounts().total) + ' الكلمات</span></div>' +
      '<button class="iconbtn" data-dict="' + (s.dict ? '0' : '1') + '" aria-label="القاموس">' + ico('search', 20) + '</button></div>' +
      V.wordsBox() +
      '<div class="seg big three" id="wseg" style="margin:12px 0">' +
      '<button data-wtab="known" class="' + (s.tab === 'known' ? 'on' : '') + '">أعرف (' + k + ')</button>' +
      '<button data-wtab="learn" class="' + (s.tab === 'learn' ? 'on' : '') + '">أتعلم (' + (all.length - k) + ')</button>' +
      '<button data-wtab="all" class="' + (s.tab === 'all' ? 'on' : '') + '">الكل (' + all.length + ')</button>' +
      '</div>' +
      '<div class="chips" id="wchips"><button class="chip ' + (s.lvl === 'all' ? 'on' : '') + '" data-wlvl="all">كل المستويات</button>' +
      HK.LEVELS.map(function (lv) {
        return '<button class="chip ' + (s.lvl === lv.id ? 'on' : '') + '" data-wlvl="' + lv.id + '">' + lv.id + '</button>';
      }).join('') +
      '<button class="chip ' + (s.sort === 'new' ? 'on' : '') + '" data-wsort="' + (s.sort === 'new' ? 'old' : 'new') + '">' + (s.sort === 'new' ? 'الأحدث' : 'الأقدم') + '</button>' +
      '</div>' +
      '<div class="search" style="margin-top:10px"><span class="si">' + ico('search', 18) + '</span>' +
      '<input id="wq" type="search" placeholder="دوّر في كلماتك أو في القاموس" value="' + E(s.q) + '" inputmode="search"></div>' +
      '<div class="addrow"><button class="btn block" data-addw="1">' + ico('plus', 17) + ' أضف كلمة جديدة</button></div>';

    if (s.add) {
      html += '<div class="card addcard"><div class="addgrid">' +
        '<input id="awen" dir="ltr" placeholder="word" autocomplete="off">' +
        '<input id="awar" placeholder="المعنى بالعربي" autocomplete="off">' +
        '</div><div class="rend" style="padding-top:10px"><button class="btn primary block" data-addsave="1">احفظها في كلماتي</button></div></div>';
    }

    if (s.dict) {
      html += '<div class="sec" style="margin-top:6px"><div class="sec-head"><h2>القاموس</h2><span class="more">' + dictSize() + ' كلمة</span></div>' +
        (q ? dictResults(q) : '<div class="hint" style="padding:0 2px">اكتب كلمة إنجليزي أو معناها بالعربي في البحث فوق — القاموس بيشرح الكلمة ويديك زر تضيفها لكلماتك.</div>') +
        '</div>';
    }

    if (!list.length) {
      html += '<div class="empty"><span class="big">' + ico('bookmark', 30) + '</span>' +
        (all.length ? 'مفيش كلمة بالفلتر ده.' : 'لسه مفيش كلمات.<br>دوس على أي كلمة في أي قصة، أو اكتبها من «أضف كلمة جديدة».') + '</div>';
    } else {
      html += '<div class="wcards">' + list.map(wordCard).join('') + '</div>';
    }

    html += '<div class="trainbar"><button class="btn primary block" data-nav="#/practice">' + ico('cards', 17) + ' تدرّب</button></div>';
    return html + '</div>';
  };

  function wordCard(x) {
    var o = x.o, st = HK.wordStatus(x.w), exp = V._words.exp === x.w;
    var cls = st === 'متقنة' ? 'done' : st === 'جديدة' ? 'new' : '';
    return '<div class="wcard ' + (exp ? 'exp' : '') + '">' +
      '<div class="wc-top">' +
      '<span class="wc-main"><span class="wc-en" dir="ltr">' + E(x.w) + '</span>' +
      '<span class="wc-meta"><span class="badge lvl">' + E(o.level || '—') + '</span>' +
      '<span class="badge ' + cls + '">' + st + '</span></span></span>' +
      '<button class="wc-ico" data-say="' + E(x.w) + '" aria-label="نطق">' + ico('sound', 17) + '</button>' +
      '<button class="wc-ico ' + (fav(x.w) ? 'star on' : 'star') + '" data-star="' + E(x.w) + '" aria-label="نجمة">' + ico('star', 17) + '</button>' +
      '<button class="wc-ico chev" data-exp="' + E(x.w) + '" aria-label="تفاصيل">' + (exp ? '⌃' : '⌄') + '</button>' +
      '</div>' +
      '<div class="wc-ar">' + E(o.ar || '—') + '</div>' +
      (exp ? '<div class="wc-extra">' +
        (o.story ? '<div class="hint">من قصة: ' + E(o.story) + '</div>' : '') +
        '<div class="rend">' +
        (HK.wordState(x.w) === 'known' ? '' : '<button class="btn small" data-mkknown="' + E(x.w) + '">' + ico('check', 15) + ' نقل إلى أعرف</button>') +
        '<button class="btn small" data-arch="' + E(x.w) + '">' + ico('bookmark', 15) + ' الانتقال إلى الأرشيف</button>' +
        '<button class="btn small" data-del="' + E(x.w) + '" style="color:var(--red)">' + ico('trash', 15) + ' شيلها</button></div>' +
        '</div>' : '') +
      '</div>';
  }

  function dictSize() {
    var n = 0;
    Object.keys(HK.DICT || {}).forEach(function (k) { n++; });
    return n;
  }
  function dictResults(q) {
    var out = [];
    var keys = Object.keys(HK.DICT || {});
    for (var i = 0; i < keys.length && out.length < 60; i++) {
      var w = keys[i], ar = HK.DICT[w];
      if (w.indexOf(q) === 0 || w.indexOf(q) > 0 || String(ar).indexOf(q) >= 0) out.push({ w: w, ar: ar });
    }
    out.sort(function (a, b) { return a.w.length - b.w.length; });
    if (!out.length) return '<div class="empty small">مفيش كلمة بالبحث ده في القاموس.</div>';
    return '<div class="dictlist">' + out.slice(0, 40).map(function (x) {
      var saved = !!HK.state.words[x.w];
      return '<div class="dictrow"><span class="dr-en" dir="ltr">' + E(x.w) + '</span>' +
        '<span class="dr-ar">' + E(x.ar) + '</span>' +
        '<button class="mini" data-say="' + E(x.w) + '" aria-label="نطق">' + ico('sound', 16) + '</button>' +
        '<button class="mini ' + (saved ? 'on' : '') + '" data-save="' + E(x.w) + '" data-ar="' + E(x.ar) + '" aria-label="حفظ">' + (saved ? ico('check', 15) : ico('plus', 15)) + '</button>' +
        '</div>';
    }).join('') + '</div>';
  }

  /* ---------- المزيد ---------- */
  V.more = function () {
    var t = HK.state.tests || [], last = t.length ? t[t.length - 1] : null;
    var html = '<div class="screen">' + V.topbar('المزيد', 'كل حاجة تانية في التطبيق') +
      '<div class="mgroup">' +
      moreRow('target', 'اختبار المستوى', last ? 'آخر نتيجة: ' + last.level + ' · ' + last.pct + '%' : '20 سؤال · قريب من مستواك', '#/test') +
      moreRow('spark', 'الامتحانات', 'قريبًا — بنجهز أسئلة رسمية بنتائج موثقة', '', 'soon') +
      moreRow('gear', 'الإعدادات', 'الصوت والتنبيهات واللغة', '#/settings') +
      '</div>' +
      '<div class="sectlabel">التعلّم</div>' +
      '<div class="mgroup">' +
      moreRow('book', 'المكتبة', HK.STORIES.length + ' كلاسيكية عالمية', '#/library') +
      moreRow('cards', 'كلماتي والقاموس', allWordsN() + ' كلمة محفوظة', '#/words') +
      moreRow('chart', 'تقدمي', HK.stats().ch + ' فصل من ' + HK.stats().chTotal, '#/profile') +
      '</div>' +
      '<div class="sectlabel">عن التطبيق</div>' +
      '<div class="mgroup">' +
      moreRow('info', 'عن Let\'s English', 'نسخة ' + LTR(HK.VERSION || 'v1.2'), '', 'about') +
      moreRow('share', 'مشاركة التطبيق', 'ابعت اللينك لأصحابك', '', 'share') +
      moreRow('bookmark', 'اقترح قصة أو ميزة', 'رأيك بيبني اللي بعده', '', 'suggest') +
      '</div>' +
      '<div class="sectlabel">حول التطبيق</div>' +
      '<div class="mgroup danger-group">' +
      '<button class="mrow danger" id="reset"><span class="mico">' + ico('trash', 18) + '</span>' +
      '<span class="mtxt"><b>مسح التقدّم</b><span>كلماتك وقرايتك ونتايج الاختبار</span></span></button>' +
      '</div>' +
      '<div class="verline">Let\'s English · ' + LTR(HK.VERSION || 'v1.2') + '</div>' +
      '</div>';
    return html;
  };
  function moreRow(icon, title, sub, nav, act) {
    var tag = nav ? 'button' : 'button';
    var attr = nav ? ' data-nav="' + nav + '"' : ' data-mact="' + (act || 'soon') + '"';
    return '<' + tag + ' class="mrow"' + attr + '>' +
      '<span class="mico">' + ico(icon, 18) + '</span>' +
      '<span class="mtxt"><b>' + title + '</b><span>' + sub + '</span></span>' +
      '<span class="mchev">‹</span></' + tag + '>';
  }

  /* ---------- الإعدادات ---------- */
  V.settings = function () {
    var s = HK.state;
    var notifOn = !!s.notif.on;
    var html = '<div class="screen">' +
      '<div class="phead"><button class="iconbtn" data-nav="#/more" aria-label="رجوع">›</button><div class="ttl">الإعدادات</div></div>' +
      '<div class="sectlabel first">الصوت والقراءة</div>' +
      '<div class="mgroup">' +
      toggleRow('sound', 'النطق التلقائي للكلمات', s.autoSay !== false, 'autoSay') +
      toggleRow('music', 'موسيقى الفصل', !!s.music.on, 'music.on') +
      '</div>' +
      '<div class="sectlabel">التنبيهات</div>' +
      '<div class="mgroup">' +
      toggleRow('bell', 'منبه الدرس اليومي', notifOn, 'notif.on') +
      '<button class="mrow" id="ntest"><span class="mico">' + ico('bell', 18) + '</span>' +
      '<span class="mtxt"><b>إشعار تجريبي</b><span>جرّب إن الإشعارات واصلة</span></span><span class="mchev">‹</span></button>' +
      '<button class="mrow" data-ntime="1"><span class="mico">' + ico('clock', 18) + '</span>' +
      '<span class="mtxt"><b>وقت التذكير</b><span>' + LTR(s.notif.time || '19:00') + '</span></span><span class="mchev">‹</span></button>' +
      '</div>' +
      '<div class="sectlabel">البيانات الشخصية</div>' +
      '<div class="mgroup">' +
      '<div class="sectlabel">عام</div>' +
      '<button class="mrow" data-lang="' + (HK.lang === 'ar' ? 'en' : 'ar') + '"><span class="mico">' + ico('refresh', 18) + '</span>' +
      '<span class="mtxt"><b>لغة العرض</b><span>' + (HK.lang === 'ar' ? 'العربية' : 'English') + '</span></span><span class="mchev">‹</span></button>' +
      '<button class="mrow" data-name="1"><span class="mico">' + ico('user', 18) + '</span>' +
      '<span class="mtxt"><b>اسمك في الملف</b><span>' + E(HK.state.name || 'متعلم جديد') + '</span></span><span class="mchev">‹</span></button>' +
      '<button class="mrow" id="install"><span class="mico">' + ico('share', 18) + '</span>' +
      '<span class="mtxt"><b>ثبّت على الشاشة الرئيسية</b><span>يفتح زي التطبيق من غير متصفح</span></span><span class="mchev">‹</span></button>' +
      '<button class="mrow" data-goalpick="1"><span class="mico">' + ico('target', 18) + '</span>' +
      '<span class="mtxt"><b>الهدف اليومي</b><span>' + LTR(s.goalMin || 5) + ' دقايق</span></span><span class="mchev">‹</span></button>' +
      '<button class="mrow" data-mact="rate"><span class="mico">' + ico('star', 18) + '</span>' +
      '<span class="mtxt"><b>تقييم التطبيق</b><span>لو عاجبك، قولنا</span></span><span class="mchev">‹</span></button>' +
      '<button class="mrow" data-mact="guide"><span class="mico">' + ico('info', 18) + '</span>' +
      '<span class="mtxt"><b>دليل التطبيق</b><span>إزاي تقرا وتسمع وتحفظ الكلمات</span></span><span class="mchev">‹</span></button>' +
      '<button class="mrow" data-mact="share"><span class="mico">' + ico('share', 18) + '</span>' +
      '<span class="mtxt"><b>مشاركة التطبيق</b><span>ابعت اللينك لأصحابك</span></span><span class="mchev">‹</span></button>' +
      '</div>' +
      '<div class="sectlabel">حول التطبيق</div>' +
      '<div class="mgroup danger-group">' +
      '<button class="mrow danger" id="reset"><span class="mico">' + ico('trash', 18) + '</span>' +
      '<span class="mtxt"><b>مسح التقدّم</b><span>مش بيمسح التطبيق نفسه</span></span></button>' +
      '</div>' +
      '<div class="verline">Let\'s English · ' + LTR(HK.VERSION || 'v1.2') + '</div>' +
      '</div>';
    return html;
  };
  function toggleRow(icon, title, on, key) {
    return '<div class="mrow"><span class="mico">' + ico(icon, 18) + '</span>' +
      '<span class="mtxt"><b>' + title + '</b></span>' +
      '<button class="mtoggle ' + (on ? 'on' : '') + '" data-set="' + key + '" data-val="' + (on ? '0' : '1') + '" aria-label="' + title + '"><i></i></button></div>';
  }

  /* ---------- قائمة المؤرشف ---------- */
  V.archive = function () {
    var items = Object.keys(HK.state.words).filter(function (w) {
      var o = HK.state.words[w];
      return o && typeof o === 'object' && o.arch;
    });
    var html = '<div class="screen">' +
      '<div class="phead"><button class="iconbtn" data-nav="#/words" aria-label="رجوع">›</button><div class="ttl">قائمة المؤرشف</div></div>';
    if (!items.length) {
      html += '<div class="empty"><span class="big">' + ico('bookmark', 30) + '</span>أرشيف المفردات فارغ.<br>أي كلمة تنقلها للأرشيف هتلاقيها هنا وترجعها وقت ما تحب.</div>';
    } else {
      html += '<div class="wcards">' + items.map(function (w) {
        var o = HK.state.words[w];
        return '<div class="wcard"><div class="wc-top"><span class="wc-main"><span class="wc-en" dir="ltr">' + E(w) + '</span></span>' +
          '<button class="wc-ico" data-unarch="' + E(w) + '" aria-label="استرجاع">' + ico('refresh', 16) + '</button></div>' +
          '<div class="wc-ar">' + E(o.ar || '') + '</div></div>';
      }).join('') + '</div>';
    }
    return html + '</div>';
  };

  /* ---------- tiny sheets ---------- */
  V.sheetText = function (kind) {
    if (kind === 'about') {
      return ['عن Let\'s English',
        'تطبيق عربي لتعلم الإنجليزية بقراءة قصص كلاسيكية عالمية معاد كتابتها بمستويات A1 إلى C1. كل النصوص أصلية كتبناها للتطبيق، والرسومات مرسومة بالكود جواه. الصوت من محرك النطق في جهازك، والموسيقى متولدة داخليًا — مفيش أي ملف أو نص محمي بحقوق.',
        'بياناتك كلها على جهازك، مفيش حساب ومفيش سيرفر.'];
    }
    if (kind === 'guide') {
      return ['دليل التطبيق',
        '1) اختبر مستواك من «المزيد ← اختبار المستوى» عشان تعرف تبدأ منين.\n2) افتح «تعلّم» واقرأ فصل من المستوى المفتوح. دوس على أي كلمة إنجليزي: تسمع نطقها وتشوف معناها وتضيفها لكلماتك.\n3) «ع» جنب أي جملة تترجمها، وزر الحفظ بيحفظ الجملة.\n4) بعد كل فصل فيه أسئلة فهم، وكل إجابة ليها تفسير.\n5) راجع كلماتك من «كلماتي ← تدرب» بمراجعة متباعدة: 3 أيام، أسبوع، شهر.',
        ''];
    }
    return ['اقترح قصة أو ميزة', 'اكتبلنا على نفس رقم الواتس اللي بتكلم منه التطبيق، أو شارك اللينك مع صاحبك اللي عايز يتعلم.', ''];
  };
})();
