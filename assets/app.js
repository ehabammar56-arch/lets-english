/* Let's English — core: state, speech, music, spaced repetition, notifications */
(function () {
  'use strict';

  var HK = window.HK || {};
  window.HK = HK;

  /* ---------- content ---------- */
  HK.STORIES = (window.HEKAYA_STORIES || []).slice();
  HK.DICT = window.HEKAYA_DICT || {};
  HK.SCENES = window.HEKAYA_SCENES || {};
  HK.TESTBANK = window.HEKAYA_TEST || [];
  /* the bank ships with the correct answer at index 0 for every question; shuffle
     each question's options once, deterministically, so position carries no signal */
  HK.TESTBANK.forEach(function (q) {
    if (!q.o || q.o.length < 2) return;
    var correct = q.o[q.a], arr = q.o.slice(), seed = 7;
    for (var i = 0; i < q.q.length; i++) seed = (Math.imul(seed, 31) + q.q.charCodeAt(i)) | 0;
    function rnd() { seed ^= seed << 13; seed |= 0; seed ^= seed >>> 17; seed ^= seed << 5; seed |= 0; return (seed >>> 0) / 4294967296; }
    for (var i2 = arr.length - 1; i2 > 0; i2--) {
      var j = Math.floor(rnd() * (i2 + 1)), t = arr[i2]; arr[i2] = arr[j]; arr[j] = t;
    }
    q.o = arr; q.a = arr.indexOf(correct);
  });
  HK.DOMAINS = window.HEKAYA_DOMAINS || [];
  HK.LEVELS = [
    { id: 'A1', name: 'مبتدئ', desc: 'جمل قصيرة جدًا، كلمات الحياة اليومية', c: '#F7D14A' },
    { id: 'A2', name: 'ما قبل المتوسط', desc: 'ماضي ومستقبل بسيط، مواقف يومية', c: '#EFC02E' },
    { id: 'B1', name: 'متوسط', desc: 'حكايات أطول، أفكار وتفاصيل', c: '#E0AC10' },
    { id: 'B2', name: 'فوق المتوسط', desc: 'رأي وحجة، لغة إعلامية', c: '#CE9700' },
    { id: 'C1', name: 'متقدم', desc: 'نصوص فكرية ومجازية', c: '#B8860B' }
  ];
  HK.STORIES.forEach(function (s) { s.type = 'world'; });
  /* library order: A1 first, then A2, then the rest; inside a level, in book order */
  (function () {
    var rank = {};
    HK.LEVELS.forEach(function (l, i) { rank[l.id] = i; });
    HK.STORIES.sort(function (a, b) {
      var d = (rank[a.level] == null ? 9 : rank[a.level]) - (rank[b.level] == null ? 9 : rank[b.level]);
      if (d) return d;
      return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    });
  })();
  /* a story only reaches the library when it is complete: every chapter sentence has
     its own Arabic translation. Anything still unfinished stays hidden until it is
     converted, so nobody opens a half-finished story. */
  HK.splitSentences = function (t) {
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
  };
  HK.storyComplete = function (st) {
    var TR = window.HK_TR || {};
    for (var ci = 0; ci < (st.chapters || []).length; ci++) {
      var ch = st.chapters[ci], tr = TR[st.id + ':' + ci];
      if (!tr) return false;
      var lines = ch.lines || [];
      for (var li = 0; li < lines.length; li++) {
        var sents = HK.splitSentences(String(lines[li][0] || '').replace(/\s+/g, ' ').trim());
        for (var si = 0; si < sents.length; si++) {
          if (!tr[sents[si]]) return false;
        }
      }
    }
    return (st.chapters || []).length > 0;
  };
  HK.HIDDEN_STORIES = HK.STORIES.filter(function (s) { return !HK.storyComplete(s); }).map(function (s) { return s.id; });
  HK.STORIES = HK.STORIES.filter(function (s) { return HK.storyComplete(s); });
  /* every story chapter quiz ships with the correct answer at index 0; shuffle each
     question's options once, deterministically per question, so position carries no
     signal. The answer index moves with the options. */
  HK.STORIES.forEach(function (s) {
    (s.chapters || []).forEach(function (c, ci) {
      (c.quiz || []).forEach(function (q, qi) {
        if (!q.o || q.o.length < 2) return;
        var correct = q.o[q.a], arr = q.o.slice(), seed = 7;
        var key = s.id + '|' + ci + '|' + qi + '|' + q.q;
        for (var i = 0; i < key.length; i++) seed = (Math.imul(seed, 31) + key.charCodeAt(i)) | 0;
        function rnd() { seed ^= seed << 13; seed |= 0; seed ^= seed >>> 17; seed ^= seed << 5; seed |= 0; return (seed >>> 0) / 4294967296; }
        for (var j = arr.length - 1; j > 0; j--) { var k = Math.floor(rnd() * (j + 1)), t = arr[j]; arr[j] = arr[k]; arr[k] = t; }
        q.o = arr; q.a = arr.indexOf(correct);
      });
    });
  });
  HK.UPCOMING_RAW = [
    { level: 'A1', type: 'world', title: 'الحديقة السرية', en: 'The Secret Garden' },
    { level: 'A2', type: 'world', title: 'عشرون ألف فرسخ تحت البحر', en: 'Twenty Thousand Leagues Under the Sea' },
    { level: 'B1', type: 'world', title: 'جين إير', en: 'Jane Eyre' },
    { level: 'B2', type: 'world', title: 'أوليفر تويست', en: 'Oliver Twist' },
    { level: 'C1', type: 'world', title: 'الجريمة والعقاب', en: 'Crime and Punishment' }
  ];
  HK.UPCOMING = HK.UPCOMING_RAW.filter(function (u) {
    return !HK.STORIES.some(function (s) {
      return s.titleEn.toLowerCase() === u.en.toLowerCase() || s.title === u.title;
    });
  });

  /* ---------- state ---------- */
  var KEY = 'hekaya.v2';
  var OLD = 'hekaya.v1';

  function fresh() {
    return {
      v: 2, words: {}, read: {}, quiz: {}, days: {}, goalMin: 5, showTr: null,
      last: null, music: { on: true, vol: 18 }, tests: [], speed: 0.9,
      notif: { on: false, time: '19:00', lastDay: '', eveningDay: '', testDay: '' },
      installed: false, sentences: [], taps: {}, grammar: {}, fav: {}, autoSay: true,
      reader: { size: 100, dark: 0, font: 'serif', layout: 'wide', repeat: 0, music: 1, hl: 1 }
    };
  }
  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!s) {
      var old = null;
      try { old = JSON.parse(localStorage.getItem(OLD) || 'null'); } catch (e) {}
      s = fresh();
      if (old && old.words) {
        Object.keys(old.words).forEach(function (w) {
          var o = old.words[w];
          s.words[w] = { ar: o.ar, level: o.level, story: o.story, ts: o.ts || Date.now(), day: o.day, box: 0, due: Date.now() + 3 * 864e5, seen: 0 };
        });
        s.read = old.read || {};
        s.goalMin = 5;
        s.last = old.last || null;
      }
    }
    var f = fresh();
    Object.keys(f).forEach(function (k) { if (typeof s[k] === 'undefined') s[k] = f[k]; });
    if (typeof s.music !== 'object' || s.music === null) s.music = { on: true, vol: 18 };
    if (typeof s.notif !== 'object' || s.notif === null) s.notif = { on: false, time: '19:00', lastDay: '', eveningDay: '', testDay: '' };
    if (!Array.isArray(s.tests)) s.tests = [];
    return s;
  }
  /* the build number shown in the UI is the same one the page loads (?v=NN), so the
     footer and the deployed bundle can never disagree */
  HK.VERSION = (function () {
    var t = document.querySelector('script[src*="assets/app.js?v="]');
    var m = t && /v=(\d+)/.exec(t.src);
    return m ? 'v' + m[1] : '';
  })();
  HK.state = load();
  if (!HK.state.reader) HK.state.reader = { size: 100, dark: 0, font: 'serif', layout: 'wide', repeat: 0, music: 1, hl: 1 };
  HK.save = function () { try { localStorage.setItem(KEY, JSON.stringify(HK.state)); } catch (e) {} };
  HK.reset = function () { HK.state = fresh(); HK.save(); };

  /* ---------- dates ---------- */
  function dayKey(d) {
    d = d || new Date();
    var m = d.getMonth() + 1, x = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (x < 10 ? '0' + x : x);
  }
  HK.dayKey = dayKey;
  HK.today = function () {
    var k = dayKey(), d = HK.state.days[k];
    if (!d) { d = { min: 0, ch: 0, words: 0 }; HK.state.days[k] = d; }
    return d;
  };
  HK.minutesToday = function () { return Math.round(HK.today().min); };
  HK.wordsToday = function () {
    var k = dayKey(), n = 0;
    Object.keys(HK.state.words).forEach(function (w) { if (HK.state.words[w].day === k) n++; });
    return n;
  };
  HK.streak = function () {
    var n = 0, d = new Date(), guard = 0;
    function active(k) {
      var x = HK.state.days[k];
      return !!(x && (x.min >= 1 || x.ch > 0));
    }
    if (!active(dayKey(d))) d.setDate(d.getDate() - 1);
    while (active(dayKey(d)) && guard < 400) { n++; d.setDate(d.getDate() - 1); guard++; }
    return n;
  };
  HK.addMinutes = function (m) {
    var t = HK.today();
    t.min = (t.min || 0) + m;
    HK.save();
  };

  /* ---------- stats ---------- */
  HK.storyById = function (id) {
    for (var i = 0; i < HK.STORIES.length; i++) if (HK.STORIES[i].id === id) return HK.STORIES[i];
    return null;
  };
  HK.levelInfo = function (id) {
    for (var i = 0; i < HK.LEVELS.length; i++) if (HK.LEVELS[i].id === id) return HK.LEVELS[i];
    return { id: id, name: id, desc: '', c: '#8A6A00' };
  };
  HK.storyDone = function (st) {
    var r = HK.state.read[st.id] || {};
    for (var i = 0; i < st.chapters.length; i++) if (!r[i]) return false;
    return true;
  };
  HK.storyRead = function (st) {
    var r = HK.state.read[st.id] || {}, n = 0;
    for (var i = 0; i < st.chapters.length; i++) if (r[i]) n++;
    return n;
  };
  HK.stats = function () {
    var done = 0, ch = 0, chTotal = 0;
    HK.STORIES.forEach(function (st) {
      chTotal += st.chapters.length;
      ch += HK.storyRead(st);
      if (HK.storyDone(st)) done++;
    });
    return { done: done, ch: ch, chTotal: chTotal, words: Object.keys(HK.state.words).length, stories: HK.STORIES.length };
  };
  HK.pagesOf = function (st, chIdx) {
    var ch = st.chapters[chIdx];
    if (!ch) return [];
    var size = st.level === 'A1' ? 3 : 4;
    var pages = [];
    for (var i = 0; i < ch.lines.length; i += size) pages.push(ch.lines.slice(i, i + size));
    return pages;
  };
  HK.sceneFor = function (st, chIdx, page) {
    var arr = HK.SCENES[st.id + ':' + chIdx];
    if (Array.isArray(arr) && arr.length) return arr[Math.min(page, arr.length - 1)];
    return HK.SCENES[st.id + ':cover'] || { p: 'day', els: ['city'] };
  };
  HK.coverFor = function (st) { return HK.SCENES[st.id + ':cover'] || { p: 'day', els: ['city'] }; };

  /* ---------- chapters: length, duration, locking ---------- */
  HK.chWords = function (ch) {
    var n = 0;
    (ch.lines || []).forEach(function (l) { n += String(l[0] || '').split(/\s+/).filter(Boolean).length; });
    return n;
  };
  HK.chSec = function (ch) {
    var n = HK.chWords(ch), lines = (ch.lines || []).length;
    return Math.round(n / 1.7) + Math.round(lines * 0.35);
  };
  HK.fmtDur = function (sec) {
    sec = Math.max(0, Math.round(sec || 0));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  };
  HK.firstUnread = function (st) {
    var r = HK.state.read[st.id] || {};
    for (var i = 0; i < st.chapters.length; i++) if (!r[i]) return i;
    return st.chapters.length;
  };
  HK.chLocked = function (st, i) {
    var r = HK.state.read[st.id] || {};
    if (r[i]) return false;
    return i > HK.firstUnread(st);
  };

  /* ---------- words ---------- */
  var STEMS = [
    function (w) { return w.replace(/ies$/, 'y'); },
    function (w) { return w.replace(/es$/, ''); },
    function (w) { return w.replace(/s$/, ''); },
    function (w) { return w.replace(/ed$/, ''); },
    function (w) { return w.replace(/ing$/, ''); },
    function (w) { return w.replace(/ing$/, 'e'); },
    function (w) { return w.replace(/ly$/, ''); },
    function (w) { return w.replace(/'s$/, ''); },
    function (w) { return w.replace(/ied$/, 'y'); }
  ];
  HK.cleanWord = function (w) {
    return String(w).toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, '');
  };
  HK.lookup = function (raw, st, ch) {
    var w = HK.cleanWord(raw);
    if (!w) return null;
    if (ch && ch.words && ch.words[w]) return { ar: ch.words[w] };
    if (st && st.dict && st.dict[w]) return { ar: st.dict[w] };
    if (HK.DICT[w]) return { ar: HK.DICT[w] };
    for (var i = 0; i < STEMS.length; i++) {
      var s = STEMS[i](w);
      if (s && s !== w) {
        if (ch && ch.words && ch.words[s]) return { ar: ch.words[s] };
        if (st && st.dict && st.dict[s]) return { ar: st.dict[s] };
        if (HK.DICT[s]) return { ar: HK.DICT[s] };
      }
    }
    return null;
  };
  HK.saveWord = function (word, ar, st) {
    var w = HK.cleanWord(word);
    if (!w) return false;
    if (!ar || ar === 'قريب') return false;
    if (HK.state.words[w]) { delete HK.state.words[w]; HK.save(); return false; }
    HK.state.words[w] = {
      ar: ar || 'قريب', level: st ? st.level : '', story: st ? st.title : '',
      ts: Date.now(), day: dayKey(), box: 0, due: Date.now() + 3 * 864e5, seen: 0
    };
    HK.today().words = (HK.today().words || 0) + 1;
    HK.save();
    return true;
  };
  /* word state: 'known' | 'learn' | null (legacy saved words count as learn) */
  HK.wordState = function (word) {
    var e = HK.state.words[HK.cleanWord(word)];
    if (!e) return null;
    if (typeof e === 'object') return e.st || 'learn';
    return 'learn';
  };
  HK.setWordState = function (word, state, st, ch, ar) {
    var w = HK.cleanWord(word);
    if (!w) return null;
    var cur = HK.state.words[w], e = (cur && typeof cur === 'object') ? cur : {};
    var fresh = !cur;
    if (ar && ar !== 'قريب') e.ar = e.ar || ar;
    e.st = state;
    e.level = st ? st.level : (e.level || '');
    e.story = st ? st.title : (e.story || '');
    e.src = st ? (st.id + (ch != null ? ':' + ch : '')) : (e.src || '');
    if (st) e.srcName = st.title;
    e.ts = e.ts || Date.now();
    e.day = e.day || dayKey();
    e.box = e.box || 0;
    e.due = e.due || (Date.now() + 3 * 864e5);
    e.seen = e.seen || 0;
    HK.state.words[w] = e;
    if (fresh) HK.today().words = (HK.today().words || 0) + 1;
    HK.save();
    return state;
  };
  HK.SKILLS = ['القراءة', 'الاستماع', 'التمييز', 'النطق', 'الاستخدام', 'الإملاء'];
  HK.wordSkills = function (word) {
    var e = HK.state.words[HK.cleanWord(word)];
    if (!e || typeof e !== 'object') return [0, 0, 0, 0, 0, 0];
    var sk = e.sk;
    if (!sk || !sk.length) { sk = [0, 0, 0, 0, 0, 0]; e.sk = sk; }
    while (sk.length < 6) sk.push(0);
    return sk;
  };
  HK.advanceSkill = function (word) {
    var w = HK.cleanWord(word), e = HK.state.words[w];
    if (!e || typeof e !== 'object') return 0;
    var sk = HK.wordSkills(w);
    for (var i = 0; i < 6; i++) { if (sk[i] < 2) { sk[i]++; e.sk = sk; HK.save(); return i; } }
    return 5;
  };
  HK.drillsTotal = function () {
    var n = 0;
    Object.keys(HK.state.days || {}).forEach(function (k) { n += (HK.state.days[k].prac || 0); });
    return n;
  };
  HK.wordCounts = function () {
    var k = 0, l = 0;
    Object.keys(HK.state.words).forEach(function (w) {
      if (HK.wordState(w) === 'known') k++; else l++;
    });
    return { known: k, learn: l, total: k + l };
  };
  HK.SRS_STEPS = [3, 7, 30];
  HK.dueWords = function () {
    var now = Date.now(), out = [];
    Object.keys(HK.state.words).forEach(function (w) {
      var o = HK.state.words[w];
      if ((o.due || 0) <= now) out.push(w);
    });
    return out;
  };
  HK.wordStatus = function (w) {
    var o = HK.state.words[w];
    if (!o) return '';
    if (!o.seen) return 'جديدة';
    if ((o.box || 0) >= 2) return 'متقنة';
    return 'بتتراجع';
  };
  HK.gradeWord = function (w, ok) {
    var o = HK.state.words[w];
    if (!o) return;
    o.seen = (o.seen || 0) + 1;
    if (ok) {
      o.box = Math.min(2, (o.box || 0) + 1);
      o.due = Date.now() + HK.SRS_STEPS[Math.min(o.box, 2)] * 864e5;
    } else {
      o.box = 0;
      o.due = Date.now() + 864e5;
    }
    HK.save();
  };

  HK.tapWord = function (word, ar, st, ch) {
    var w = HK.cleanWord(word);
    if (!w) return;
    var t = HK.state.taps[w] = (HK.state.taps[w] || 0) + 1;
    if (t >= 2 && !HK.state.words[w] && ar && ar !== 'قريب') {
      HK.saveWord(w, ar, st);
      HK.toast('«' + w + '» اتسجلت في محفوظاتك تلقائيًا');
    }
    HK.save();
  };
  HK.sentenceKey = function (en) { return (en || '').slice(0, 60); };
  HK.isSentenceSaved = function (en) {
    var k = HK.sentenceKey(en);
    return HK.state.sentences.some(function (s) { return HK.sentenceKey(s.en) === k; });
  };
  HK.toggleSentence = function (en, ar, st, chIdx) {
    var k = HK.sentenceKey(en), i = -1;
    HK.state.sentences.forEach(function (s, ix) { if (HK.sentenceKey(s.en) === k) i = ix; });
    if (i >= 0) { HK.state.sentences.splice(i, 1); HK.save(); return false; }
    HK.state.sentences.unshift({
      en: en, ar: ar, storyId: st ? st.id : '', story: st ? st.title : '',
      ch: chIdx || 0, ts: Date.now(), day: dayKey()
    });
    HK.save();
    return true;
  };

  /* ---------- speech ---------- */
  var synth = window.speechSynthesis || null;
  var voices = [], playing = null;
  HK.speechOk = function () { return !!(synth && typeof window.SpeechSynthesisUtterance === 'function'); };
  function pickVoice() {
    if (!synth) return null;
    if (!voices.length) { try { voices = synth.getVoices() || []; } catch (e) { voices = []; } }
    var prefer = ['Samantha', 'Google US English', 'Microsoft Aria', 'Microsoft Jenny', 'Karen', 'Daniel'];
    var en = voices.filter(function (v) { return /^en(-|_)/i.test(v.lang || ''); });
    for (var p = 0; p < prefer.length; p++) {
      for (var i = 0; i < en.length; i++) if ((en[i].name || '').indexOf(prefer[p]) >= 0) return en[i];
    }
    for (var j = 0; j < en.length; j++) if (/en-US/i.test(en[j].lang)) return en[j];
    return en[0] || null;
  }
  if (synth && typeof synth.addEventListener === 'function') {
    synth.addEventListener('voiceschanged', function () { try { voices = synth.getVoices() || []; } catch (e) {} });
  }
  HK.speak = function (text, opts) {
    opts = opts || {};
    if (!HK.speechOk()) { HK.toast('النطق مش مدعوم على المتصفح ده'); if (opts.onerror) opts.onerror(); return null; }
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = opts.rate || 0.92;
    var v = pickVoice();
    if (v) u.voice = v;
    var ducked = false;
    if (opts.duck && window.Ambience) { window.Ambience.duck(true); ducked = true; }
    function done() { if (ducked && window.Ambience) window.Ambience.duck(false); }
    u.onend = function () { done(); if (opts.onend) opts.onend(); };
    u.onerror = function () { done(); if (opts.onerror) opts.onerror(); };
    try { synth.speak(u); } catch (e) { done(); }
    return u;
  };
  HK.stopAudio = function () {
    if (synth) { try { synth.cancel(); } catch (e) {} }
    if (playing && playing.stop) playing.stop();
    playing = null;
    if (window.Ambience) window.Ambience.duck(false);
    var el = document.querySelectorAll('.sentence.playing');
    for (var i = 0; i < el.length; i++) el[i].classList.remove('playing');
  };
  HK.setPlaying = function (p) { playing = p; };

  /* ---------- music ---------- */
  HK.musicStart = function () {
    if (!HK.state.music.on) return;
    if (window.Ambience && window.Ambience.available()) {
      window.Ambience.setVolume(HK.state.music.vol);
      window.Ambience.start();
    }
  };
  HK.musicStop = function () { if (window.Ambience) window.Ambience.stop(); };
  HK.musicToggle = function (on) {
    HK.state.music.on = !!on;
    HK.save();
    if (on) HK.musicStart(); else HK.musicStop();
  };
  HK.musicVolume = function (v) {
    HK.state.music.vol = v;
    HK.save();
    if (window.Ambience) window.Ambience.setVolume(v);
  };

  /* ---------- notifications ---------- */
  HK.notifSupported = function () { return typeof window.Notification !== 'undefined'; };
  HK.notifPermission = function () { return HK.notifSupported() ? Notification.permission : 'unsupported'; };
  HK.askNotif = function (cb) {
    if (!HK.notifSupported()) { HK.toast('المتصفح ده مش بيدعم الإشعارات'); if (cb) cb('unsupported'); return; }
    Notification.requestPermission().then(function (p) { if (cb) cb(p); }).catch(function () { if (cb) cb('denied'); });
  };
  HK.notify = function (title, body) {
    if (!HK.notifSupported() || Notification.permission !== 'granted') return false;
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.ready.then(function (reg) {
          reg.showNotification(title, { body: body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', dir: 'rtl', lang: 'ar' });
        }).catch(function () { try { new Notification(title, { body: body }); } catch (e) {} });
        return true;
      }
      new Notification(title, { body: body, icon: 'icons/icon-192.png' });
      return true;
    } catch (e) { return false; }
  };
  HK.notifCountToday = function () {
    var k = dayKey(), n = 0;
    if (HK.state.notif.lastDay === k) n++;
    if (HK.state.notif.eveningDay === k) n++;
    if (HK.state.notif.testDay === k) n++;
    return n;
  };
  HK.quietNow = function () {
    var h = new Date().getHours();
    return h >= 23 || h < 7;
  };
  HK.checkReminders = function () {
    var n = HK.state.notif;
    if (!n.on || HK.notifPermission() !== 'granted' || HK.quietNow()) return;
    var now = new Date(), k = dayKey(), hm = now.getHours() * 60 + now.getMinutes();
    var parts = (n.time || '19:00').split(':');
    var target = parseInt(parts[0], 10) * 60 + parseInt(parts[1] || '0', 10);
    if (n.lastDay !== k && hm >= target && HK.notifCountToday() < 2) {
      n.lastDay = k; HK.save();
      HK.notify('Let\'s English — وقت المذاكرة', 'خمس دقايق قراءة النهاردة بيفرقوا. سلسلتك: ' + HK.streak() + ' يوم.');
      return;
    }
    if (n.eveningDay !== k && hm >= 20 * 60 + 30 && HK.minutesToday() === 0 && HK.notifCountToday() < 2) {
      n.eveningDay = k; HK.save();
      HK.notify('سلسلتك في خطر', 'لسه مقريتش النهاردة. افتح التطبيق واقرا صفحة واحدة على الأقل.');
      return;
    }
    if (n.testDay !== k && hm >= 10 * 60 && HK.testDue() && HK.notifCountToday() < 2) {
      n.testDay = k; HK.save();
      HK.notify('اختبار المستوى مستني', 'عدّى أسبوع من آخر اختبار. جرّبه وشوف مستواك اتغير.');
    }
  };
  HK.testDue = function () {
    var t = HK.state.tests;
    if (!t.length) return false;
    return Date.now() - t[t.length - 1].ts > 7 * 864e5;
  };
  HK.currentLevel = function () {
    var t = HK.state.tests;
    return t.length ? t[t.length - 1].level : null;
  };

  /* ---------- misc ---------- */
  HK.esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var toastEl = null, toastT = null;
  HK.toast = function (msg) {
    if (!toastEl) toastEl = document.getElementById('toast');
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    requestAnimationFrame(function () { toastEl.classList.add('show'); });
    clearTimeout(toastT);
    toastT = setTimeout(function () {
      toastEl.classList.remove('show');
      setTimeout(function () { toastEl.hidden = true; }, 240);
    }, 2200);
  };
  HK.go = function (hash) { location.hash = hash; };
  HK.art = function (spec) { return window.Art ? window.Art.scene(spec) : ''; };
})();
