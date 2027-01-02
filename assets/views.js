/* Let's English — views part 1: home, library, story, reader */
(function () {
  'use strict';
  var HK = window.HK, V = {};
  window.V = V;
  var E = HK.esc;

  V.ring = function (pct, size, stroke, color, center, track) {
    size = size || 76; stroke = stroke || 7;
    var r = (size - stroke) / 2, c = 2 * Math.PI * r;
    var off = c * (1 - Math.max(0, Math.min(1, pct)));
    return '<div class="ring" style="width:' + size + 'px;height:' + size + 'px">' +
      '<svg width="' + size + '" height="' + size + '">' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + (track || 'rgba(255,255,255,.22)') + '" stroke-width="' + stroke + '"/>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="' + stroke +
      '" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>' +
      '</svg><div class="num">' + center + '</div></div>';
  };
  V.badge = function (t, cls) { return '<span class="badge ' + (cls || '') + '">' + t + '</span>'; };
  V.lvl = function (lv) { return '<span class="badge lvl lv-' + lv + '">' + lv + '</span>'; };
  V.topbar = function (title, sub, back) {
    return '<div class="topbar">' +
      (back ? '<button class="iconbtn" data-nav="' + back + '" aria-label="رجوع">›</button>' : '') +
      '<div><div class="ttl">' + title + '</div>' + (sub ? '<div class="sub">' + sub + '</div>' : '') + '</div>' +
      '<div class="spacer"></div></div>';
  };
  V.scene = function (st, chIdx, page, cls) {
    var spec = page === null ? HK.coverFor(st) : HK.sceneFor(st, chIdx, page);
    return '<div class="scene ' + (cls || '') + '">' + HK.art(spec) + '</div>';
  };

  /* ---------- home ---------- */
  V.home = function () {
    var s = HK.stats(), mins = HK.minutesToday(), goal = HK.state.goalMin || 5;
    var stk = HK.streak(), lvl = HK.currentLevel();
    var last = HK.state.last && HK.storyById(HK.state.last.id) ? HK.state.last : null;
    if (!last) {
      for (var i = 0; i < HK.STORIES.length; i++) {
        if (!HK.storyDone(HK.STORIES[i])) { last = { id: HK.STORIES[i].id, ch: 0, page: 0 }; break; }
      }
    }
    var lst = last ? HK.storyById(last.id) : null;
    var due = HK.dueWords();
    var readN = lst ? HK.storyRead(lst) : 0, totalN = lst ? lst.chapters.length : 1;
    var pctStory = lst ? Math.round(readN / totalN * 100) : 0;

    var html = '<div class="screen">' +
      '<div class="topbar"><div class="brand"><span class="brandmark" aria-hidden="true"><svg viewBox="0 0 100 100"><rect width="100" height="100" rx="24" fill="#F5E000"/><polygon points="14,32 48,26 48,74 14,80" fill="#111"/><polygon points="52,26 86,32 86,80 52,74" fill="#111"/><polygon points="20.1,43.6 41.9,39.7 41.9,43.2 20.1,47.1" fill="#F5E000"/><polygon points="58.1,39.7 79.9,43.6 79.9,47.1 58.1,43.2" fill="#F5E000"/><polygon points="20.1,53.2 41.9,49.3 41.9,52.8 20.1,56.7" fill="#F5E000"/><polygon points="58.1,49.3 79.9,53.2 79.9,56.7 58.1,52.8" fill="#F5E000"/><polygon points="20.1,62.8 41.9,58.9 41.9,62.4 20.1,66.3" fill="#F5E000"/><polygon points="58.1,58.9 79.9,62.8 79.9,66.3 58.1,62.4" fill="#F5E000"/></svg></span><div><div class="ttl">Let\'s English</div></div></div>' +
      '<div class="spacer"></div></div>' +

      '<div class="strip">' +
      '<span class="pill">' + window.HKico('flame', 13) + ' ' + stk + ' يوم</span>' +
      '<span class="pill">' + mins + ' من ' + goal + ' دقيقة النهاردة</span>' +
      (s.words ? '<span class="pill">' + s.words + ' كلمة</span>' : '') +
      '</div>' +

      (lst ? '<button class="bigcard" data-open-story="' + lst.id + '">' +
        '<span class="bc-scene">' + HK.art(HK.coverFor(lst)) + '</span>' +
        '<span class="bc-body">' +
        '<span class="bc-kicker">كمّل قرايتك</span>' +
        '<b>' + E(V.titleOf(lst)) + '</b>' +
        '<span class="bc-meta">' + V.lvl(lst.level) + ' الفصل ' + ((last.ch || 0) + 1) + ' من ' + totalN + ' · <bdi dir="ltr">' + pctStory + '%</bdi></span>' +
        '<span class="bar"><i style="width:' + Math.max(4, pctStory) + '%"></i></span>' +
        '<span class="bc-cta">' + (readN ? 'كمّل القراءة' : 'ابدأ القراءة') + '</span>' +
        '</span></button>' : '') +

      '<div class="two">' +
      '<button class="tile" data-nav="#/test"><span class="tile-ico">' + window.HKico('target', 22) + '</span>' +
      '<b>اختبر مستواك</b><span class="tile-sub">' + (lvl ? 'مستواك: ' + lvl : '20 سؤال · 5 دقايق') + '</span></button>' +
      '<button class="tile" data-nav="#/library"><span class="tile-ico">' + window.HKico('book', 22) + '</span>' +
      '<b>المكتبة</b><span class="tile-sub">' + HK.STORIES.length + ' قصة · 5 مستويات</span></button>' +
      '</div>' +

      (due.length ? '<button class="rowlink" data-nav="#/review"><span class="rl-ico">' + window.HKico('refresh', 18) + '</span>' +
        '<span class="rl-t"><b>' + due.length + ' كلمة مستنية مراجعة</b><span>مراجعة بتباعد: 3 أيام · أسبوع · شهر</span></span>' +
        '<span class="rl-go">›</span></button>' : '') +

      '<div class="sec"><div class="sec-head"><h2>المستويات</h2><a class="more" href="#/library">كل القصص</a></div>' +
      '<div class="levels">' + HK.LEVELS.map(function (lv) {
        var list = HK.STORIES.filter(function (x) { return x.level === lv.id; });
        var done = list.filter(HK.storyDone).length;
        var p = list.length ? Math.round(done / list.length * 100) : 0;
        return '<button class="level-row" data-nav="#/library?level=' + lv.id + '">' +
          '<span class="lv" style="background:' + lv.c + '">' + lv.id + '</span>' +
          '<span class="mid"><b>' + lv.name + '</b>' +
          '<span class="bar"><i style="width:' + p + '%;background:' + lv.c + '"></i></span></span>' +
          '<span class="pct">' + done + '/' + list.length + '</span></button>';
      }).join('') + '</div></div></div>';
    return html;
  };

  V.titleOf = function (st) { return HK.lang === 'en' ? st.titleEn : st.title; };
  V.aboutOf = function (st) { return HK.lang === 'en' ? ('Original story · ' + st.level + ' · ' + st.chapters.length + ' chapters') : st.about; };
  V.chTitleOf = function (c) { return HK.lang === 'en' ? c.titleEn : c.title; };

  V.levelLocked = function (levelId) {
    var idx = -1;
    for (var i = 0; i < HK.LEVELS.length; i++) if (HK.LEVELS[i].id === levelId) idx = i;
    if (idx <= 0) return false;
    return !!(V.levelState && V.levelState(idx).key === 'lock');
  };
  V.storyCard = function (st) {
    var read = HK.storyRead(st), total = st.chapters.length, done = HK.storyDone(st);
    if (V.levelLocked(st.level)) {
      return '<button class="story locked" data-locked="1">' + V.thumb(st) +
        '<span class="body"><b>' + E(V.titleOf(st)) + '</b><span class="en">' + E(st.titleEn) + '</span>' +
        '<span class="row">' + V.lvl(st.level) + V.badge('مقفول') + '</span></span></button>';
    }
    return '<button class="story" data-open-story="' + st.id + '">' +
      V.thumb(st) +
      '<span class="body"><b>' + E(V.titleOf(st)) + '</b><span class="en">' + E(st.titleEn) + '</span>' +
      '<span class="row">' + V.lvl(st.level) + V.badge('🌍 كلاسيكيات') + V.badge(total + ' فصول') +
      (done ? V.badge('خلصتها ✓', 'done') : (read ? V.badge('كملت ' + read + '/' + total, 'new') : '')) +
      '</span></span></button>';
  };

  /* ---------- library ---------- */
  V.library = function (filter) {
    var feat = HK.STORIES.filter(function (x) { return !HK.storyDone(x); })[0] || HK.STORIES[0];
    var html = '<div class="screen lib">' +
      '<div class="lib-hero">' +
      '<div class="lh-art">' + HK.art(HK.coverFor(feat)) + '</div>' +
      '<div class="lh-body">' +
      '<span class="lh-chip">' + V.lvl(feat.level) + '</span>' +
      '<b class="lh-t" dir="ltr">' + E(feat.titleEn) + '</b>' +
      '<span class="lh-ar">' + E(V.titleOf(feat)) + '</span>' +
      '<button class="lh-cta" ' + (V.levelLocked(feat.level) ? 'data-locked="1"' : 'data-open-story="' + feat.id + '"') + '>إبدأ التعلم</button>' +
      '</div></div>' +
      '<div class="lib-thumbs">' + HK.STORIES.slice(0, 8).map(function (st) {
        return '<button class="lt" ' + (V.levelLocked(st.level) ? 'data-locked="1"' : 'data-open-story="' + st.id + '"') + '><span class="lt-c">' + HK.art(HK.coverFor(st)) + '</span></button>';
      }).join('') + '</div>' +
      '<div class="libsheet">' +
      '<div class="ls-head"><b>المكتبة</b>' +
      '<button class="ls-filter" data-filter="1">' + window.HKico('search', 14) + ' التصفية</button></div>' +
      '<div class="search"><span class="si">' + window.HKico('search', 18) + '</span><input id="q" type="search" placeholder="دوّر باسم القصة أو المؤلف" value="' + E(filter.q) + '" inputmode="search"></div>' +
      '<div class="chips" id="chips"><button class="chip ' + (filter.level === 'all' ? 'on' : '') + '" data-lv="all">كل المستويات</button>' +
      HK.LEVELS.map(function (lv) {
        return '<button class="chip ' + (filter.level === lv.id ? 'on' : '') + '" data-lv="' + lv.id + '">' + lv.id + ' · ' + lv.name + '</button>';
      }).join('') + '</div>' +
      caro() +
      '<div id="libList"></div>' +
      '<div class="suggestbar"><button class="btn block" data-mact="suggest">' + window.HKico('plus', 17) + ' اقترح كتابًا</button></div>' +
      '</div></div>';
    return html;
  };
  /* عروض مميزة: قصة من كل مستوى لسه ما بدأتهاش */
  function caro() {
    var picks = [];
    HK.LEVELS.forEach(function (lv) {
      var st = HK.STORIES.filter(function (x) { return x.level === lv.id && !HK.storyRead(x); })[0];
      if (st) picks.push(st);
    });
    if (!picks.length) picks = HK.STORIES.slice(0, 5);
    return '<div class="sec" style="margin-top:2px"><div class="sec-head"><h2>عروض مميزة</h2><span class="more">مختارة لك</span></div>' +
      '<div class="caro">' + picks.map(function (st) {
        return '<button class="caro-card" data-open-story="' + st.id + '">' +
          '<span class="cc-cover">' + HK.art(HK.coverFor(st)) + '</span>' +
          '<span class="cc-body"><b>' + E(V.titleOf(st)) + '</b>' +
          '<span class="cc-en" dir="ltr">' + E(st.titleEn) + '</span>' +
          '<span class="cc-row">' + V.lvl(st.level) + V.badge(st.chapters.length + ' فصول') + '</span></span></button>';
      }).join('') + '</div></div>';
  }
  V.libraryList = function (filter) {
    var q = (filter.q || '').toLowerCase();
    var list = HK.STORIES.filter(function (st) {
      if (filter.level !== 'all' && st.level !== filter.level) return false;
      if (!q) return true;
      return (st.title + ' ' + st.titleEn + ' ' + st.level + ' ' + (st.about || '')).toLowerCase().indexOf(q) >= 0;
    });
    var up = HK.UPCOMING.filter(function (u) {
      if (filter.level !== 'all' && u.level !== filter.level) return false;
      if (!q) return true;
      return (u.title + ' ' + u.en).toLowerCase().indexOf(q) >= 0;
    });
    var html = '';
    if (!list.length && !up.length) {
      return '<div class="empty"><span class="big">' + window.HKico('search', 30) + '</span>مفيش قصة بالاسم ده.<br>جرّب كلمة تانية أو غيّر المستوى.</div>';
    }
    if (list.length) {
      html += '<div class="sec" style="margin-top:0"><div class="sec-head"><h2>قصص جاهزة (' + list.length + ')</h2></div><div class="story-list">' + list.map(V.storyCard).join('') + '</div></div>';
    }
    if (up.length) {
      html += '<div class="sec"><div class="sec-head"><h2>قريب</h2></div><div class="story-list">' + up.map(function (u) {
        return '<button class="story" data-soon="1">' + V.thumb(null, u) +
          '<span class="body"><b>' + E(u.title) + '</b><span class="en">' + E(u.en) + '</span>' +
          '<span class="row">' + V.lvl(u.level) + V.badge('قريب', 'soon') + '</span></span></button>';
      }).join('') + '</div></div>';
    }
    return html;
  };

  /* ---------- story ---------- */
  V.AUTHORS = {
    'a1-1': 'Daniel Defoe', 'a1-2': 'Mark Twain', 'a1-3': 'Robert Louis Stevenson', 'a1-4': 'Lewis Carroll',
    'a2-1': 'Arthur Conan Doyle', 'a2-2': 'Jules Verne', 'a2-3': 'Jules Verne', 'a2-4': 'Oscar Wilde',
    'b1-1': 'Charles Dickens', 'b1-2': 'Arthur Conan Doyle', 'b1-3': 'Charles Dickens', 'b1-4': 'H. G. Wells',
    'b2-1': 'Mary Shelley', 'b2-2': 'Robert Louis Stevenson', 'b2-3': 'Alexandre Dumas', 'b2-4': 'F. Scott Fitzgerald',
    'c1-1': 'Oscar Wilde', 'c1-2': 'Joseph Conrad', 'c1-3': 'Herman Melville', 'c1-4': 'Jane Austen'
  };
  V._about = {};

  V.story = function (id) {
    var st = HK.storyById(id);
    if (!st) return V.library({ level: 'all', q: '', type: 'all' });
    var read = HK.storyRead(st), total = st.chapters.length;
    var pct = Math.round(read / total * 100);
    var fu = HK.firstUnread(st);
    var cur = fu < total ? fu : total - 1;
    var rawQ = (st.chapters[0] && st.chapters[0].lines[0]) ? st.chapters[0].lines[0][0] : '';
    var quote = rawQ.length > 150 ? rawQ.slice(0, 148).replace(/\s+\S*$/, '') + '…' : rawQ;
    var author = (st.source && st.source.author) || V.AUTHORS[st.id] || '';
    var openA = !!V._about[st.id];

    var rows = st.chapters.map(function (c, k) {
      var done = !!(HK.state.read[st.id] && HK.state.read[st.id][k]);
      var locked = HK.chLocked(st, k);
      var isCur = (k === cur) && !done && !locked;
      var mark = done ? '<span class="chmk ok">' + window.HKico('check', 15) + '</span>'
        : (locked ? '<span class="chmk lock">' + window.HKico('lock', 15) + '</span>'
          : '<span class="chmk read">' + window.HKico('play', 15) + '</span>');
      return '<div class="chrow' + (done ? ' done' : '') + (locked ? ' locked' : '') + (isCur ? ' cur' : '') + '"' +
        (locked ? ' data-lock="1" role="button" tabindex="0"' : ' data-read="' + st.id + '" data-ch="' + k + '" role="button" tabindex="0"') + '>' +
        '<span class="chmain">' +
        '<span class="chnum">الفصل ' + (k + 1) + '</span>' +
        '<span class="chen" dir="ltr">' + E(c.titleEn) + '</span>' +
        '<span class="char">' + E(c.title) + '</span>' +
        '<span class="chdur">' + window.HKico('clock', 12) + ' <bdi dir="ltr">' + HK.fmtDur(HK.chSec(c)) + '</bdi></span>' +
        '</span>' + mark +
        (isCur ? '<span class="chcta">' + window.HKico('play', 15) + ' ' + (read ? 'واصل التعلم' : 'إبدأ التعلم') + '</span>' : '') +
        '</div>';
    }).join('');

    return '<div class="screen storypg">' +
      '<div class="sheettop"><button class="iconbtn" data-nav="#/library" aria-label="إغلاق">✕</button>' +
      '<div class="sheettop-t"><b dir="ltr">' + E(st.titleEn) + '</b>' +
      (author ? '<span class="byline"><span>بواسطة</span><bdi dir="ltr">' + E(author) + '</bdi></span>' : '') + '</div>' +
      '<button class="iconbtn" data-share="' + st.id + '" aria-label="مشاركة">' + window.HKico('share', 18) + '</button></div>' +
      '<div class="scov">' + HK.art(HK.coverFor(st)) + '</div>' +
      '<div class="sbody">' +
      '<div class="sovh">نظرة عامة</div>' +
      '<p class="sabout">' + E(V.aboutOf(st)) + '</p>' +
      '<div class="sqh">مقتطف من القصة</div>' +
      '<div class="squote" dir="ltr">' + E(quote) + '</div>' +
      (st.source ? '<div class="ssrc">المصدر: ' + E(st.source.title + ' — ' + st.source.author + ' (' + st.source.year + ')') + ' · ملكية عامة</div>' : '') +
      '<div class="sprog"><span class="bar"><i style="width:' + Math.max(3, pct) + '%"></i></span>' +
      '<span class="spnum">' + read + '/' + total + ' فصول</span></div>' +
      '<div class="chlist">' + rows + '</div>' +
      '</div></div>';
  };

  /* ---------- reader: continuous book text ---------- */
  V.reader = function (id, chIdx, page) {
    var st = HK.storyById(id);
    if (!st) return V.library({ level: 'all', q: '', type: 'all' });
    var ch = st.chapters[chIdx];
    if (!ch) return V.story(id);
    if (HK.chLocked(st, chIdx)) return V.story(id);
    var lines = ch.lines, total = st.chapters.length;
    var pct = Math.round(((chIdx + 1) / total) * 100);
    var R = HK.state.reader || {};
    var size = R.size || 100;
    var hard = {};
    Object.keys(ch.words || {}).forEach(function (w) { hard[String(w).toLowerCase()] = 1; });
    /* real paragraphs: split each source line into sentences, then group 3 sentences per paragraph */
    function splitSents(t) {
      var out = [], buf = '', q = '"\u201D\u2019\'';
      for (var i = 0; i < t.length; i++) {
        var c = t[i]; buf += c;
        if (c === '.' || c === '!' || c === '?') {
          var j = i + 1;
          while (j < t.length && q.indexOf(t[j]) >= 0) { buf += t[j]; j++; }
          var prev = buf.slice(0, -1).split(/\s+/).pop().toLowerCase();
          var abbr = (c === '.' && ['mr', 'mrs', 'dr', 'st', 'vs', 'etc', 'no'].indexOf(prev) >= 0);
          if (!abbr && (j >= t.length || t[j] === ' ' || t[j] === '\n')) { out.push(buf.trim()); buf = ''; i = j - 1; }
        }
      }
      if (buf.trim()) out.push(buf.trim());
      return out;
    }
    var paras = [];
    lines.forEach(function (ln, li) {
      var sents = splitSents(String(ln[0]).replace(/\s+/g, ' ').trim());
      var per = st.paraLines ? 3 : 3;
      for (var k = 0; k < sents.length; k += per) paras.push({ i: li, s: sents.slice(k, k + per) });
    });
    var body = paras.map(function (p) {
      var inner = p.s.map(function (t) {
        return '<span class="sentence" data-i="' + p.i + '">' + V.words(t, hard) + '</span> ';
      }).join('');
      return '<p class="para">' + inner + '</p>';
    }).join('');
    var cls = 'screen reader' + (R.dark ? ' dark' : '') + (R.font === 'sans' ? ' font-sans' : '') +
      (R.layout === 'narrow' ? ' narrow' : '') + (R.hl === 0 ? ' no-hl' : '');

    return '<div class="' + cls + '" style="--rfs:' + Math.round(17 * size / 100) + 'px">' +
      '<div class="rhead"><div class="l1">' +
      '<button class="iconbtn" data-nav="#/story/' + st.id + '" aria-label="إغلاق">✕</button>' +
      '<div class="stitle"><b dir="ltr">' + E(st.titleEn) + '</b></div>' +
      '<button class="iconbtn" data-act="r-menu" aria-label="خيارات القراءة">⋯</button>' +
      '</div>' +
      '<div class="wcounts">' +
      '<span class="wc"><b id="wcKnown"><bdi dir="ltr">' + HK.wordCounts().known + '</bdi></b> أعرف</span>' +
      '<span class="wc learn"><b id="wcLearn"><bdi dir="ltr">' + HK.wordCounts().learn + '</bdi></b> أتعلم</span>' +
      '<span class="wc tot"><b id="wcTotal"><bdi dir="ltr">' + HK.wordCounts().total + '</bdi></b> الكلمات</span>' +
      '</div>' +
      '<div class="rbar"><i style="width:' + pct + '%"></i></div></div>' +

      '<div class="prose">' +
      '<h1 class="chead" dir="ltr">Chapter ' + (chIdx + 1) + ': ' + E(ch.titleEn) + '</h1>' +
      '<div class="chead-ar">' + E(ch.title) + '</div>' +
      '<div class="crule"></div>' +
      body + '</div>' +

      '<div class="readerfoot">' +
      '<button class="btn block" data-act="to-quiz">الأسئلة (' + ch.quiz.length + ') ›</button>' +
      '<button class="btn ghost block finish-b" data-act="finish-ch"><span>الانتهاء من القراءة</span><i>يسجّل الفصل كمكتمل</i></button>' +
      '<div class="rnav">' +
      (chIdx > 0 ? '<button class="btn ghost" data-nav="#/read/' + st.id + '/' + (chIdx - 1) + '/0">‹ الفصل السابق</button>' : '<span></span>') +
      (chIdx + 1 < total ? '<button class="btn ghost" data-nav="#/read/' + st.id + '/' + (chIdx + 1) + '/0">الفصل اللي بعده ›</button>' : '<span></span>') +
      '</div></div>' +

      '<div class="rbar2" data-sid="' + st.id + '" data-ch="' + chIdx + '">' +
      '<div class="rb2-tabs">' +
      '<button class="rb2-tab on" data-rbmode="read">' + window.HKico('book', 15) + ' القراءة</button>' +
      '<button class="rb2-tab" data-rbmode="listen">' + window.HKico('sound', 15) + ' استماع</button>' +
      '</div>' +
      '<div class="rb2-ctl">' +
      '<span class="rb2-t" id="pcur">00:00</span>' +
      '<button class="rb2-sk" data-pact="back5" aria-label="خمس ثواني لورا">↺</button>' +
      '<button class="rb2-big" id="pbig" data-pact="toggle" aria-label="تشغيل">' + window.HKico('play', 20) + '</button>' +
      '<button class="rb2-sk" data-pact="fwd5" aria-label="خمس ثواني لقدام">↻</button>' +
      '<span class="rb2-t" id="ptot">--:--</span>' +
      '<button class="rb2-rate" id="prate" data-pact="rate"><bdi dir="ltr">1.0x</bdi></button>' +
      '<button class="rb2-sk" id="pmute" data-pact="mute" aria-label="كتم الصوت">' + window.HKico('sound', 16) + '</button>' +
      '</div></div>' +
      '</div>';
  };

  /* ---------- reader menu + appearance sheets ---------- */
  function togRow(label, key, on) {
    return '<div class="mrow-card"><span class="mrl">' + label + '</span>' +
      '<button class="mtoggle ' + (on ? 'on' : '') + '" data-rtog="' + key + '" aria-label="' + label + '"><i></i></button></div>';
  }
  V.readerMenu = function () {
    var R = HK.state.reader || {};
    V.sheetOpen('<div class="msheet">' +
      '<button class="mrow-card" data-act="r-appearance"><span class="mrl">إعدادات المظهر</span><span class="mri">Aa</span></button>' +
      togRow('تكرار الصوت تلقائياً', 'repeat', !!R.repeat) +
      togRow('موسيقى الفصل', 'music', R.music !== 0) +
      togRow('تظليل النص', 'hl', R.hl !== 0) +
      '</div>');
  };
  V.openAppearance = function () {
    var R = HK.state.reader || {};
    var size = R.size || 100;
    var dark = !!R.dark, sans = R.font === 'sans', narrow = R.layout === 'narrow';
    V.sheetOpen('<div class="ahead"><button class="iconbtn" data-sheet-close="1" aria-label="إغلاق">✕</button><b>إعدادات المظهر</b></div>' +
      '<div class="arow"><span class="mrl">حجم الخط</span>' +
      '<span class="astep"><button data-rsize="-10" aria-label="أصغر">−</button><b><bdi dir="ltr">' + size + '%</bdi></b><button data-rsize="10" aria-label="أكبر">+</button></span></div>' +
      '<div class="arow"><span class="mrl">وضع القراءة</span>' +
      '<span class="asw"><button class="sw-dot dark ' + (dark ? 'on' : '') + '" data-rdark="1" aria-label="غامق"></button>' +
      '<button class="sw-dot light ' + (dark ? '' : 'on') + '" data-rdark="0" aria-label="فاتح"></button></span></div>' +
      '<div class="arow"><span class="mrl">نوع الخط</span>' +
      '<span class="asw"><button class="fchip serif ' + (sans ? '' : 'on') + '" data-rfont="serif">Example</button>' +
      '<button class="fchip sans ' + (sans ? 'on' : '') + '" data-rfont="sans">Example</button></span></div>' +
      '<div class="arow"><span class="mrl">طريقة عرض القراءة</span>' +
      '<span class="asw"><button class="lchip wide ' + (narrow ? '' : 'on') + '" data-rlayout="wide" aria-label="عريض"><i></i><i></i><i></i></span>' +
      '<button class="lchip narrow ' + (narrow ? 'on' : '') + '" data-rlayout="narrow" aria-label="ضيق"><i></i><i></i><i></i></span></span></div>');
  };

  V.ico = function (n, s) { return window.HKico ? window.HKico(n, s) : ''; };
  V.thumb = function (st, up, cls) {
    var c = cls || 'thumb';
    if (st) return '<span class="' + c + '">' + HK.art(HK.coverFor(st)) + '</span>';
    var spec = { p: up && up.type === 'world' ? 'sea' : 'day', els: ['city', 'hills'] };
    return '<span class="' + c + '">' + HK.art(spec) + '</span>';
  };

  V.words = function (sentence, hard) {
    return sentence.split(/(\s+)/).map(function (tok) {
      if (/^\s+$/.test(tok) || tok === '') return tok;
      var w = HK.cleanWord(tok);
      if (!w) return '<span>' + E(tok) + '</span>';
      var ws = HK.wordState(w);
      var cls = 'w' + (hard && hard[w] ? ' hard' : '') + (HK.state.words[w] ? ' saved' : '') +
        (ws === 'known' ? ' w-known' : ws === 'learn' ? ' w-learn' : '');
      return '<span class="' + cls + '" data-w="' + E(w) + '">' + E(tok) + '</span>';
    }).join('');
  };
})();
