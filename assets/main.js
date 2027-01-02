/* Let's English — router, events, test engine, word sheet, mic */
(function () {
  'use strict';
  var HK = window.HK, V = window.V;
  var app = document.getElementById('app');
  var tabbar = document.getElementById('tabbar');
  var sheet = document.getElementById('sheet');
  var backdrop = document.getElementById('backdrop');

  var libFilter = { level: 'all', q: '', type: 'all' };
  (function () {
    var stored = null;
    try { stored = localStorage.getItem('le_lang'); } catch (e) {}
    if (stored && window.HK && HK.setLang) HK.setLang(stored);
  })();
  var minuteTimer = null, notifTimer = null, deferredPrompt = null, musicBooted = false;

  /* ---------- word sheet ---------- */
  var sheetCtx = null;
  function openWord(raw, st, ch, sEn, sAr) {
    HK.stopAudio();
    var info = HK.lookup(raw, st, ch);
    var w = HK.cleanWord(raw) || raw;
    var saved = !!HK.state.words[w];
    sheetCtx = { w: w, ar: info ? info.ar : null, st: st };
    sheet.innerHTML = '<div class="grip"></div>' +
      '<div class="wbig">' + HK.esc(w) + '</div>' +
      (info ? '' : '<div class="wphon">الترجمة الحرفية لسه مش مضافة — المعنى من الجملة تحت</div>') +
      '<div class="war">' + HK.esc(info ? info.ar : 'قريب') + '</div>' +
      (sEn ? '<div class="ctx">' + HK.esc(sEn) + (sAr ? '<div class="ctxar">' + HK.esc(sAr) + '</div>' : '') + '</div>' : '') +
      '<div class="acts">' +
      '<button class="btn primary block" data-act="say-word">' + window.HKico('sound', 17) + ' اسمع النطق</button>' +
      '<button class="btn block" data-act="save-word">' + window.HKico('bookmark', 17) + ' ' + (saved ? 'في كلماتي — شيلها' : 'ضيفها لكلماتي') + '</button>' +
      '</div><div class="note">دوس على أي كلمة في القصة تسمع نطقها وتشوف معناها.</div>';
    backdrop.hidden = false; sheet.hidden = false;
    requestAnimationFrame(function () { backdrop.classList.add('show'); sheet.classList.add('show'); });
    if (HK.state.autoSay !== false) HK.speak(w, { rate: 0.85, duck: true });
  }
  function closeSheet() {
    sheet.classList.remove('show'); backdrop.classList.remove('show');
    setTimeout(function () { sheet.hidden = true; backdrop.hidden = true; sheet.innerHTML = ''; }, 250);
    sheetCtx = null;
  }
  backdrop.addEventListener('click', closeSheet);
  sheet.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b || !sheetCtx) return;
    var a = b.getAttribute('data-act');
    if (a === 'say-word') HK.speak(sheetCtx.w, { rate: 0.85, duck: true });
    if (a === 'save-word') {
      var on = HK.saveWord(sheetCtx.w, sheetCtx.ar, sheetCtx.st);
      b.innerHTML = window.HKico('bookmark', 17) + ' ' + (on ? 'في كلماتي — شيلها' : 'ضيفها لكلماتي');
      HK.toast(on ? 'ضفناها لكلماتي ✓' : 'شيلناها من كلماتي');
      paintSaved();
    }
  });


  /* ---------- end of chapter: explicit, named, and it celebrates the goal ---------- */
  function finishChapter(sid, cidx) {
    var st = HK.storyById(sid), ch = st && st.chapters[cidx];
    if (!ch) return;
    var before = HK.state.read[sid] || (HK.state.read[sid] = {});
    var fresh = !before[cidx];
    if (fresh) {
      before[cidx] = true;
      HK.today().ch = (HK.today().ch || 0) + 1;
      HK.addMinutes(Math.round((HK.chSec ? HK.chSec(ch) : 300) / 60));
      HK.save();
    }
    var goal = HK.state.goalMin || 5;
    var today = HK.today();
    var goalHit = (today.min || 0) >= goal;
    var stk = HK.streak();
    var nextCh = cidx + 1;
    var overlay = document.createElement('div');
    overlay.className = 'celebrate';
    overlay.innerHTML =
      '<div class="cel-card">' +
      '<div class="cel-badge">' + window.HKico('check', 26) + '</div>' +
      '<div class="cel-t">' + (stk === 1 ? 'بداية رائعة! استمر في التقدم!' : 'خلصت «' + HK.esc(ch.title) + '»') + '</div>' +
      '<div class="cel-sub">' + HK.esc(st.title) + ' · الفصل ' + (cidx + 1) + ' من ' + st.chapters.length + '</div>' +
      '<div class="cel-rows">' +
      '<div class="cel-r"><b>' + (fresh ? '+20' : '0') + '</b><span>نقطة</span></div>' +
      '<div class="cel-r"><b>' + stk + '</b><span>' + (stk === 1 ? 'يوم واحد ورا بعض' : stk === 2 ? 'يومين ورا بعض' : stk <= 10 ? 'أيام ورا بعض' : 'يوم ورا بعض') + '</span></div>' +
      '<div class="cel-r"><b>' + (today.ch || 0) + '/' + (goal ? 1 : 1) + '</b><span>هدف الفصول</span></div>' +
      '</div>' +
      (goalHit ? '<div class="cel-goal">قفلت هدف النهاردة 🎉</div>' : '<div class="cel-goal soft">فاضل ' + Math.max(0, goal - (today.min || 0)) + ' دقيقة على هدف النهاردة</div>') +
      '<button class="btn primary block" id="celGo">استمر</button>' +
      '</div>';
    document.body.appendChild(overlay);
    var go = document.getElementById('celGo');
    if (go) go.addEventListener('click', function () {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      HK.go(nextCh < st.chapters.length ? '#/read/' + sid + '/' + nextCh + '/0' : '#/story/' + sid);
    });
  }
  /* ---------- inline word card (reader) ---------- */
  var wcardEl = null;
  function closeWordCard() { if (wcardEl && wcardEl.parentNode) wcardEl.parentNode.removeChild(wcardEl); wcardEl = null; }
  function paintWordCounts() {
    var c = HK.wordCounts();
    var a = document.getElementById('wcKnown'), b = document.getElementById('wcLearn'), t = document.getElementById('wcTotal');
    if (a) a.textContent = String(c.known);
    if (b) b.textContent = String(c.learn);
    if (t) t.textContent = String(c.total);
  }
  function showWordCard(el, st, chIdx, ar) {
    closeWordCard();
    var ch = st.chapters[chIdx];
    var raw = el.getAttribute('data-w');
    var state = HK.wordState(raw);
    var meaning = ar || (function () { var i = HK.lookup(raw, st, ch); return i ? i.ar : null; })();
    if (meaning === 'قريب' || meaning === '') meaning = null;
    var card = document.createElement('div');
    card.id = 'iwcard';
    card.className = 'wcard';
    function body() {
      var head = '<div class="iw-top"><span class="iw-flag">EN</span>' +
        '<b class="iw-word" dir="ltr">' + HK.esc(raw) + '</b>' +
        '<button class="iw-say" data-wc="say" aria-label="اسمع النطق">' + window.HKico('sound', 15) + '</button></div>';
      var mean = '<div class="iw-ar">' + HK.esc(meaning || 'المعنى مش متسجل للكلمة دي') + '</div>';
      if (state) {
        return head + mean + '<div class="iw-done">' + window.HKico('check', 14) + ' أُضيفت</div>' +
          '<button class="iw-report" data-wc="report">الإبلاغ عن مشكلة</button>';
      }
      if (!meaning) {
        return head + mean +
          '<div class="iw-note">مش بنحفظ كلمة من غير معنى حقيقي.</div>' +
          '<div class="iw-acts"><button class="iw-b learn" disabled>أتعلم</button>' +
          '<button class="iw-b known" disabled>أعرف</button></div>';
      }
      return head + mean +
        '<div class="iw-acts"><button class="iw-b learn" data-wc="learn">أتعلم</button>' +
        '<button class="iw-b known" data-wc="known">أعرف</button></div>';
    }
    card.innerHTML = body();
    var reader = document.querySelector('.reader') || document.body;
    reader.appendChild(card);
    wcardEl = card;
    card.style.position = 'fixed';
    card.style.zIndex = '70';
    card.style.width = '250px';
    card.style.maxWidth = 'calc(100vw - 20px)';
    var r = el.getBoundingClientRect();
    var cw = card.offsetWidth || 250;
    var chh = card.offsetHeight || 140;
    var vw = window.innerWidth, vh = window.innerHeight;
    var left = Math.min(vw - cw - 8, Math.max(8, r.left + r.width / 2 - cw / 2));
    var top = (r.top - chh - 8 >= 8) ? r.top - chh - 8 : r.bottom + 8;
    if (top + chh > vh - 8) top = Math.max(8, vh - chh - 8);
    card.style.left = left + 'px';
    card.style.top = top + 'px';
    card.addEventListener('click', function (e) {
      var b = e.target.closest('[data-wc]');
      if (!b) return;
      var a = b.getAttribute('data-wc');
      if (a === 'say') { HK.speak(raw, { rate: 0.85, duck: true }); return; }
      if (a === 'report') { HK.toast('وصلنا — شكرًا، هنراجع الكلمة'); closeWordCard(); return; }
      if (a === 'known' || a === 'learn') {
        if (!meaning) { HK.toast('مش بنحفظ كلمة من غير معنى'); return; }
        HK.setWordState(raw, a, st, chIdx, meaning);
        el.classList.remove('w-known', 'w-learn');
        el.classList.add(a === 'known' ? 'w-known' : 'w-learn');
        state = a;
        paintWordCounts();
        HK.toast(a === 'known' ? '«' + raw + '» في أعرف' : '«' + raw + '» في أتعلم');
        card.innerHTML = body();
      }
    });
    if (HK.state.autoSay !== false) HK.speak(raw, { rate: 0.85, duck: true });
  }
  document.addEventListener('scroll', function () { if (wcardEl) closeWordCard(); }, true);
  document.addEventListener('click', function (e) {
    if (!wcardEl) return;
    if (e.target.closest('#iwcard') || e.target.closest('.w[data-w]')) return;
    closeWordCard();
  }, true);
  function openSentence(sEn, sAr, st, ci, before, after) {
    var saved = HK.isSentenceSaved(sEn);
    var trMap = (window.HK_TR || {})[st.id + ':' + ci] || {};
    var trAr = trMap[sEn] || trMap[String(sEn).replace(/\s+/g, ' ').trim()] || '';
    sheet.innerHTML = '<div class="grip"></div>' +
      '<div class="ssen" dir="ltr">' + HK.esc(sEn) + '</div>' +
      (trAr ? '<div class="str-lbl">ترجمة الجملة</div><div class="str">' + HK.esc(trAr) + '</div>' : '') +
      (sAr ? '<div class="ssar-lbl">ملخص الحكاية</div><div class="ssar">' + HK.esc(sAr) + '</div>' : '') +
      '<div class="acts">' +
      '<button class="btn primary block" data-sen-say="1">' + window.HKico('sound', 17) + ' اسمع الجملة</button>' +
      '<button class="btn block" data-sen-save="1">' + window.HKico('bookmark', 17) + ' ' + (saved ? 'محفوظة — شيلها' : 'احفظ الجملة') + '</button>' +
      '</div>' +
      ((before || after) ? '<div class="sctx" dir="ltr">' +
        (before ? '<span class="sctx-b">…' + HK.esc(before) + '</span> ' : '') +
        (after ? '<span class="sctx-a">' + HK.esc(after) + '…</span>' : '') + '</div>' : '') +
      '<div class="note">دوس على أي كلمة لوحدها تشوف معناها.</div>';
    backdrop.hidden = false; sheet.hidden = false;
    requestAnimationFrame(function () { backdrop.classList.add('show'); sheet.classList.add('show'); });
    var say = sheet.querySelector('[data-sen-say]');
    if (say) say.addEventListener('click', function () { HK.speak(sEn, { rate: 0.92, duck: true }); });
    var sv = sheet.querySelector('[data-sen-save]');
    if (sv) sv.addEventListener('click', function () {
      var on = HK.toggleSentence(sEn, sAr, st, ci);
      sv.innerHTML = window.HKico('bookmark', 17) + ' ' + (on ? 'محفوظة — شيلها' : 'احفظ الجملة');
      HK.toast(on ? 'الجملة اتحفظت في محفوظاتك ✓' : 'شيلنا الجملة');
    });
  }
  function paintSaved() {
    var els = document.querySelectorAll('.w[data-w]');
    for (var i = 0; i < els.length; i++) {
      els[i].classList.toggle('saved', !!HK.state.words[els[i].getAttribute('data-w')]);
    }
  }

  /* ---------- mic practice ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function normWords(s) {
    return (s || '').toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean);
  }
  function micPractice(sentence, btn) {
    if (!SR) { HK.toast('التسجيل الصوتي مش مدعوم على المتصفح ده — جرّب كروم أو سفاري'); return; }
    var rec = new SR();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 3;
    var old = btn.textContent;
    btn.textContent = '🎙 بسمعك…';
    btn.disabled = true;
    var finished = false;
    function done(msg) {
      if (finished) return;
      finished = true;
      btn.textContent = old; btn.disabled = false;
      if (msg) HK.toast(msg);
    }
    rec.onresult = function (ev) {
      var said = ev.results[0][0].transcript || '';
      var target = normWords(sentence), got = normWords(said);
      var hit = 0, missed = [];
      target.forEach(function (w, i) {
        if (got[i] === w || got.indexOf(w) >= 0) hit++;
        else missed.push(w);
      });
      var pct = target.length ? Math.round(hit / target.length * 100) : 0;
      var panel = document.getElementById('micres');
      if (panel) {
        panel.hidden = false;
        panel.innerHTML = '<b>' + (pct >= 85 ? 'نطقك ممتاز 👏' : pct >= 55 ? 'قريب — جرّب تاني' : 'لسه محتاج تدريب') + ' · <bdi dir="ltr">' + pct + '%</bdi></b>' +
          '<div class="hint" style="margin-top:6px">إنت قلت: <span style="direction:ltr;display:inline-block">' + HK.esc(said) + '</span></div>' +
          (missed.length ? '<div class="hint">كلمات مش واضحة: <b style="direction:ltr;display:inline-block">' + HK.esc(missed.join(' ')) + '</b></div>' : '') +
          '<div class="hint">الجملة الصح: <span style="direction:ltr;display:inline-block">' + HK.esc(sentence) + '</span></div>' +
          '<div class="rend" style="padding-top:8px"><button class="btn small" data-say="' + HK.esc(sentence) + '">' + window.HKico('sound', 15) + ' اسمعها صح</button></div>';
        panel.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
      done();
    };
    rec.onerror = function (e) {
      done(e && e.error === 'not-allowed' ? 'لازم تسمح بالميكروفون' : 'مش سمعت حاجة — جرّب تاني');
    };
    rec.onend = function () { done(); };
    try { rec.start(); } catch (e) { done('مش قادر أبدأ التسجيل'); }
  }

  function whyHTML(ok, why) {
    var txt = String(why || '');
    var m = txt.match(/^([\s\S]*?[:：])\s*([A-Za-z][\s\S]*)$/);
    var head = '<b class="verdict">' + (ok ? 'صح ✓' : 'مش دقيق') + '</b>';
    if (m) {
      return head + '<span class="whytext" dir="rtl">' + HK.esc(m[1]) + '</span>' +
        '<span class="whyen" dir="ltr">' + HK.esc(m[2]) + '</span>';
    }
    var isEn = !/[\u0600-\u06FF]/.test(txt);
    return head + '<span class="whytext" ' + (isEn ? 'dir="ltr" class="whyen"' : 'dir="rtl"') + '>' + HK.esc(txt) + '</span>';
  }

  function bdiText(s) {
    return HK.esc(s).replace(/([A-Za-z][A-Za-z0-9 ,.\'"!?;:()\-]{3,})/g, '<bdi dir="ltr">$1</bdi>');
  }

  /* ---------- test engine ---------- */
  HK.testRun = null;
  function pickQuestion() {
    var r = HK.testRun, band = Math.max(1, Math.min(5, r.band));
    var tries = [band, band - 1, band + 1, band - 2, band + 2];
    for (var i = 0; i < tries.length; i++) {
      var b = tries[i];
      if (b < 1 || b > 5) continue;
      var pool = HK.TESTBANK.filter(function (q, idx) { return q.d === b && !r.seen[idx]; });
      if (pool.length) {
        var pick = pool[Math.floor(Math.random() * pool.length)];
        r.seen[HK.TESTBANK.indexOf(pick)] = true;
        return pick;
      }
    }
    return null;
  }
  HK.startTest = function () {
    HK.testRun = { items: [], idx: 0, answers: [], band: 2, seen: {}, target: 20 };
    var q = pickQuestion();
    if (q) HK.testRun.items.push(q);
    render();
  };
  HK.computeLevel = function (r) {
    var ok = r.answers.filter(Boolean).length, total = r.answers.length || 1;
    var pct = ok / total * 100;
    var idx = pct >= 85 ? 4 : pct >= 70 ? 3 : pct >= 55 ? 2 : pct >= 35 ? 1 : 0;
    var maxBand = 1;
    for (var i = 0; i < r.answers.length; i++) {
      if (r.answers[i] && r.items[i]) maxBand = Math.max(maxBand, r.items[i].d);
    }
    var cap = maxBand <= 2 ? 1 : maxBand === 3 ? 2 : maxBand === 4 ? 3 : 4;
    return HK.LEVELS[Math.min(idx, cap)].id;
  };

  /* ---------- router ---------- */
  function parse() {
    var h = location.hash.replace(/^#/, '') || '/learn';
    var qi = h.indexOf('?');
    var path = qi >= 0 ? h.slice(0, qi) : h;
    var qs = {};
    if (qi >= 0) {
      h.slice(qi + 1).split('&').forEach(function (kv) {
        if (!kv) return;
        var p = kv.split('=');
        qs[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || '');
      });
    }
    return { parts: path.split('/').filter(Boolean), qs: qs };
  }

  function stopTimers() {
    clearInterval(minuteTimer); minuteTimer = null;
  }

  function render() {
    HK.stopAudio();
    var noLang = false;
    try { noLang = !localStorage.getItem('le_lang'); } catch (e) {}
    if (noLang) { renderLangPicker(); return; }
    stopTimers();
    var r = parse(), p = r.parts, html = '', tab = 'home';
    sheet.hidden = true; backdrop.hidden = true; sheet.innerHTML = '';
    tabbar.hidden = false;

    if (p[0] === 'profile' || p[0] === 'progress') { tab = 'profile'; html = V.profile(); }
    else if (p[0] === 'learn' || p[0] === 'home') { tab = 'learn'; html = V.learn(); }
    else if (p[0] === 'more') { tab = 'more'; html = V.more(); }
    else if (p[0] === 'settings') { tab = 'more'; html = V.settings(); }
    else if (p[0] === 'archive') { tab = 'words'; html = V.archive(); }
    else if (p[0] === 'practice') { tab = 'words'; html = V.practiceChooser(); }
    else if (p[0] === 'flash') { tab = 'words'; html = V.flash(); }
    else if (p[0] === 'mcq') { tab = 'words'; html = V.mcq(); }
    else if (p[0] === 'presults') { tab = 'words'; html = V.presults(); }
    else if (p[0] === 'library') { libFilter.level = r.qs.level || 'all'; libFilter.type = r.qs.type || 'all'; tab = 'library'; html = V.library(libFilter); }
    else if (p[0] === 'story' && p[1]) { tab = 'library'; html = V.story(p[1]); }
    else if (p[0] === 'read' && p[1]) { tabbar.hidden = true; html = V.reader(p[1], parseInt(p[2] || '0', 10), parseInt(p[3] || '0', 10)); }
    else if (p[0] === 'quiz' && p[1]) { tabbar.hidden = true; html = V.quiz(p[1], parseInt(p[2] || '0', 10), parseInt(p[3] || '0', 10)); }
    else if (p[0] === 'words' || p[0] === 'saved') { tab = 'words'; html = V.wordsScreen(); }
    else if (p[0] === 'flash') { tab = 'words'; html = V.flash(parseInt(r.qs.i || '0', 10), r.qs.f === '1'); }
    else if (p[0] === 'domain' && p[1]) { tab = 'words'; html = V.domain(p[1]); }
    else if (p[0] === 'review') { tab = 'words'; html = V.review(); }
    else if (p[0] === 'test') {
      tabbar.hidden = true;
      if (HK.testRun && HK.testRun.items.length) html = V.testQ();
      else html = V.testIntro();
    } else { tab = 'learn'; html = V.learn(); }

    app.innerHTML = html;
    if (window.scrollTo) window.scrollTo(0, 0);
    var scr = app.querySelector('.screen');
    if (scr) scr.scrollTop = 0;
    if (window.HKPlayer && HKPlayer.ensure) HKPlayer.ensure();
    if (HK.translateDom) { HK.translateDom(app); HK.translateDom(tabbar); }
    var tabs = tabbar.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle('on', tabs[i].getAttribute('data-tab') === tab);

    afterRender(p, r.qs);
  }

  function renderLangPicker() {
    tabbar.hidden = true;
    app.innerHTML = '<div class="screen langpick">' +
      '<div class="lp-mark">' + HK.art({ p: 'day', els: ['city', 'hills'] }) + '</div>' +
      '<h1>اختر اللغة</h1><p>تقدر تغيّرها من الإعدادات في أي وقت.</p>' +
      '<div class="lp-btns"><button class="btn primary block" data-pick="ar">العربية</button>' +
      '<button class="btn block" data-pick="en">English</button></div></div>';
    app.querySelectorAll('[data-pick]').forEach(function (b) {
      b.addEventListener('click', function () {
        HK.setLang(b.getAttribute('data-pick'));
        location.hash = '#/learn';
        render();
      });
    });
  }

  function afterRender(p, qs) {
    paintSaved();

    /* reader: minute tracking + autoplay hint */
    if (p[0] === 'read') {
      var mv = document.getElementById('mvol');
      if (mv) {
        mv.addEventListener('input', function () { HK.musicVolume(parseInt(mv.value, 10)); });
      }
      minuteTimer = setInterval(function () {
        if (!document.hidden) HK.addMinutes(0.25);
      }, 15000);
    }

    /* library */
    if (p[0] === 'library') {
      var box = document.getElementById('libList');
      if (box) { box.innerHTML = V.libraryList(libFilter); if (HK.translateDom) HK.translateDom(box); }
      var q = document.getElementById('q');
      if (q) q.addEventListener('input', function () { libFilter.q = q.value.trim(); var b = document.getElementById('libList'); if (b) b.innerHTML = V.libraryList(libFilter); });
      var tchips = document.getElementById('tchips');
      if (tchips) tchips.addEventListener('click', function (e) {
        var b = e.target.closest('[data-type]');
        if (!b) return;
        libFilter.type = b.getAttribute('data-type');
        var cs = tchips.querySelectorAll('.chip');
        for (var i = 0; i < cs.length; i++) cs[i].classList.toggle('on', cs[i] === b);
        var bb = document.getElementById('libList');
        if (bb) { bb.innerHTML = V.libraryList(libFilter); if (HK.translateDom) HK.translateDom(bb); }
      });
      var chips = document.getElementById('chips');
      if (chips) chips.addEventListener('click', function (e) {
        var b = e.target.closest('[data-lv]');
        if (!b) return;
        libFilter.level = b.getAttribute('data-lv');
        var cs = chips.querySelectorAll('.chip');
        for (var i = 0; i < cs.length; i++) cs[i].classList.toggle('on', cs[i] === b);
        var bb = document.getElementById('libList');
        if (bb) { bb.innerHTML = V.libraryList(libFilter); if (HK.translateDom) HK.translateDom(bb); }
      });
    }

    /* saved screen */
    if (p[0] === 'saved' || p[0] === 'words') {
      var sq = document.getElementById('sq');
      if (sq) sq.addEventListener('input', function () { V._saved.q = sq.value.trim(); app.innerHTML = V.saved(); afterRender(['saved'], {}); });
      var seg = document.getElementById('savedseg');
      if (seg) seg.addEventListener('click', function (e) {
        var b = e.target.closest('[data-stab]');
        if (!b) return;
        V._saved.tab = b.getAttribute('data-stab');
        app.innerHTML = V.saved(); afterRender(['saved'], {});
      });
    }

    /* quiz */
    var opts = document.getElementById('opts');
    if (opts && p[0] === 'quiz') {
      var sid = p[1], cidx = parseInt(p[2] || '0', 10);
      var st = HK.storyById(sid), ch = st && st.chapters[cidx];
      var qIdx = parseInt(p[3] || '0', 10);
      var q = ch && ch.quiz[qIdx];
      var answered = false;
      opts.addEventListener('click', function (e) {
        var b = e.target.closest('[data-opt]');
        if (!b || answered || !q) return;
        answered = true;
        var pick = parseInt(b.getAttribute('data-opt'), 10), ok = pick === q.a;
        var all = opts.querySelectorAll('.opt');
        for (var i = 0; i < all.length; i++) {
          all[i].disabled = true;
          var ix = parseInt(all[i].getAttribute('data-opt'), 10);
          if (ix === q.a) all[i].classList.add('ok');
          else if (ix === pick) all[i].classList.add('bad');
        }
        var why = document.getElementById('why');
        why.hidden = false; why.className = 'why';
        why.innerHTML = whyHTML(ok, q.why);
        var nx = document.getElementById('nextQ');
        nx.disabled = false; nx.hidden = false;
        nx.onclick = function () { HK.go('#/quiz/' + sid + '/' + cidx + '/' + (qIdx + 1)); };
        var key = sid + ':' + cidx;
        var rec = HK.state.quiz[key] || { ok: 0, total: ch.quiz.length, seen: {} };
        rec.seen = rec.seen || {};
        rec.seen[qIdx] = ok ? 1 : 0;
        var sum = 0;
        Object.keys(rec.seen).forEach(function (k) { sum += rec.seen[k]; });
        rec.ok = sum; rec.total = ch.quiz.length;
        HK.state.quiz[key] = rec;
        HK.save();
      });
    }

    /* level test question */
    if (p[0] === 'test' && HK.testRun && HK.testRun.items.length) {
      var r2 = HK.testRun;
      var cur = r2.items[r2.idx];
      var playQ = document.getElementById('playQ');
      if (playQ && cur) playQ.addEventListener('click', function () { HK.speak(cur.say || '', { rate: 0.85, duck: true }); });
      if (cur && cur.t === 'l' && !r2.autoPlayed) { r2.autoPlayed = true; setTimeout(function () { HK.speak(cur.say || '', { rate: 0.85, duck: true }); }, 350); }
      var o2 = document.getElementById('opts');
      if (o2 && cur) {
        var answered2 = false;
        o2.addEventListener('click', function (e) {
          var b = e.target.closest('[data-opt]');
          if (!b || answered2) return;
          answered2 = true;
          var pick = parseInt(b.getAttribute('data-opt'), 10), ok = pick === cur.a;
          r2.answers[r2.idx] = ok;
          r2.band = Math.max(1, Math.min(5, r2.band + (ok ? 1 : -1)));
          var all = o2.querySelectorAll('.opt');
          for (var i = 0; i < all.length; i++) {
            all[i].disabled = true;
            var ix = parseInt(all[i].getAttribute('data-opt'), 10);
            if (ix === cur.a) all[i].classList.add('ok');
            else if (ix === pick) all[i].classList.add('bad');
          }
          var why = document.getElementById('why');
          why.hidden = false; why.className = 'why';
          why.innerHTML = whyHTML(ok, cur.why);
          var nx = document.getElementById('nextQ');
          nx.disabled = false; nx.hidden = false;
          nx.onclick = function () {
            if (r2.idx + 1 >= 20) { finishTest(); return; }
            var nq = pickQuestion();
            if (!nq) { finishTest(); return; }
            r2.items.push(nq);
            r2.idx++;
            render();
          };
        });
      }
    }

    /* test intro */
    var startBtn = document.getElementById('startTest');
    if (startBtn) startBtn.addEventListener('click', function () { HK.startTest(); });

    /* progress settings */
    var gseg = document.getElementById('goalseg');
    if (gseg) gseg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-goal]');
      if (!b) return;
      HK.state.goalMin = parseInt(b.getAttribute('data-goal'), 10);
      HK.save(); render();
    });
    var lseg = document.getElementById('langseg');
    if (lseg) lseg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lang]');
      if (!b) return;
      HK.setLang(b.getAttribute('data-lang'));
      HK.save();
      render();
    });
    var trseg = document.getElementById('trseg');
    if (trseg) trseg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tr]');
      if (!b) return;
      HK.state.showTr = b.getAttribute('data-tr') === '1';
      HK.save(); render();
    });
    var mseg = document.querySelector('[data-music]');
    if (mseg) mseg.parentNode.addEventListener('click', function (e) {
      var b = e.target.closest('[data-music]');
      if (!b) return;
      HK.musicToggle(b.getAttribute('data-music') === '1');
      render();
    });
    var mvol2 = document.getElementById('mvol2');
    if (mvol2) {
      mvol2.addEventListener('input', function () { HK.musicVolume(parseInt(mvol2.value, 10)); });
      mvol2.addEventListener('change', function () { render(); });
    }
    var nseg = document.querySelector('[data-notif]');
    if (nseg) nseg.parentNode.addEventListener('click', function (e) {
      var b = e.target.closest('[data-notif]');
      if (!b) return;
      var on = b.getAttribute('data-notif') === '1';
      if (on && HK.notifPermission() !== 'granted') {
        HK.askNotif(function (perm) {
          if (perm === 'granted') { HK.state.notif.on = true; HK.save(); HK.toast('الإشعارات اتفعّلت ✓'); }
          else HK.toast('الإذن مرفوض — لازم تسمح بالإشعارات من إعدادات المتصفح');
          render();
        });
        return;
      }
      HK.state.notif.on = on; HK.save(); render();
    });
    var ntime = document.getElementById('ntime');
    if (ntime) ntime.addEventListener('change', function () { HK.state.notif.time = ntime.value || '19:00'; HK.save(); HK.toast('اتسجل الوقت: ' + HK.state.notif.time); });
    var nask = document.getElementById('nask');
    if (nask) nask.addEventListener('click', function () {
      HK.askNotif(function (perm) {
        HK.toast(perm === 'granted' ? 'الإشعارات مسموحة ✓' : 'الإذن مرفوض');
        if (perm === 'granted') { HK.state.notif.on = true; HK.save(); }
        render();
      });
    });
    var ntest = document.getElementById('ntest');
    if (ntest) ntest.addEventListener('click', function () {
      if (HK.notifPermission() !== 'granted') { HK.toast('لازم تسمح بالإشعارات الأول'); return; }
      var ok = HK.notify("Let's English", 'ده إشعار تجريبي — لو شفته يبقى الإشعارات شغالة.');
      HK.toast(ok ? 'بعتناه — شوف شريط الإشعارات' : 'الإشعارات مش شغالة على المتصفح ده');
    });
    var reset = document.getElementById('reset');
    if (reset) reset.addEventListener('click', function () {
      V.sheetOpen('<div class="ahead"><b>مسح التقدّم</b></div>' +
        '<p style="font-size:13.5px;line-height:1.9;color:#6B635B;margin:8px 0 16px">ده هيمسح كل تقدمك وكلماتك ونتايج الاختبار. مش هينفع نرجّعه.</p>' +
        '<button class="btn primary block" id="resetYes">امسح كل حاجة</button>' +
        '<button class="btn block" id="resetNo" style="margin-top:8px">إلغاء</button>');
      var y = document.getElementById('resetYes'), n2 = document.getElementById('resetNo');
      if (n2) n2.addEventListener('click', function () { V.sheetClose(); });
      if (y) y.addEventListener('click', function () { HK.reset(); V.sheetClose(); HK.toast('مسحنا كل حاجة'); render(); });
    });
    var shareBtn = document.querySelector('[data-share]');
    if (shareBtn) shareBtn.addEventListener('click', function () {
      var url = location.origin + location.pathname + '#/story/' + shareBtn.getAttribute('data-share');
      if (navigator.share) { navigator.share({ title: "Let's English", url: url }).catch(function () {}); }
      else if (navigator.clipboard) { navigator.clipboard.writeText(url); HK.toast('اتنسخ اللينك'); }
      else HK.toast(url);
    });
    var restBtn = document.querySelector('[data-rest="1"]');
    if (restBtn) restBtn.addEventListener('click', function () {
      var t = HK.today();
      t.min = Math.max(t.min || 0, HK.state.goalMin || 5);
      HK.save(); HK.toast('يوم راحة — سجلناه ومش هيكسر السلسلة'); render();
    });
    var nameRow = document.querySelector('[data-name="1"]');
    if (nameRow) nameRow.addEventListener('click', function () {
      V.sheetOpen('<div class="ahead"><b>اسمك في الملف</b></div>' +
        '<input id="nameIn" class="minput" type="text" maxlength="24" value="' + HK.esc(HK.state.name || '') + '" placeholder="اكتب اسمك" dir="rtl">' +
        '<button class="btn primary block" id="nameSave" style="margin-top:12px">احفظ</button>');
      var inp = document.getElementById('nameIn'), sv = document.getElementById('nameSave');
      if (sv) sv.addEventListener('click', function () {
        HK.state.name = (inp && inp.value.trim()) || '';
        HK.save(); V.sheetClose(); render();
      });
    });
    var install = document.getElementById('install');
    if (install) install.addEventListener('click', function () {
      if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; }
      else HK.toast('على الآيفون: زر المشاركة ← إضافة إلى الشاشة الرئيسية');
    });
  }

  function finishTest() {
    var r = HK.testRun;
    var ok = r.answers.filter(Boolean).length, total = r.answers.length || 1;
    var pct = Math.round(ok / total * 100);
    var level = HK.computeLevel(r);
    HK.state.tests.push({ ts: Date.now(), pct: pct, level: level, ok: ok, total: total });
    HK.save();
    r.done = true;
    app.innerHTML = V.testResult();
    afterRender(['test'], {});
  }

  /* ---------- global events ---------- */
  document.addEventListener('click', function (e) {
    var nav = e.target.closest('[data-nav]');
    if (nav) { HK.go(nav.getAttribute('data-nav')); return; }

    var ab = e.target.closest('[data-about]');
    if (ab) {
      var aid = ab.getAttribute('data-about');
      V._about[aid] = !V._about[aid];
      render();
      return;
    }

    var lk = e.target.closest('[data-lock]');
    if (lk) { HK.toast('الفصل ده مقفول — خلّص اللي قبله الأول'); return; }

    var os = e.target.closest('[data-open-story]');
    if (os) { HK.go('#/story/' + os.getAttribute('data-open-story')); return; }

    var dm = e.target.closest('[data-domain]');
    if (dm) { HK.go('#/domain/' + dm.getAttribute('data-domain')); return; }

    var soon = e.target.closest('[data-soon]');
    if (soon) { HK.toast('القصة دي قريب — بنكتبها دلوقتي'); return; }

    var rd = e.target.closest('[data-read]');
    if (rd) { HK.go('#/read/' + rd.getAttribute('data-read') + '/' + (rd.getAttribute('data-ch') || '0') + '/0'); return; }

    var pg = e.target.closest('[data-page]');
    if (pg) {
      var pr = parse().parts;
      var np = parseInt(pg.getAttribute('data-page'), 10);
      if (np >= 0) HK.go('#/read/' + pr[1] + '/' + pr[2] + '/' + np);
      return;
    }

    var trb = e.target.closest('[data-tr]');
    if (trb) {
      var i = trb.getAttribute('data-tr');
      var el = document.querySelector('.tr[data-tri="' + i + '"]');
      if (el) { el.hidden = !el.hidden; trb.classList.toggle('on', !el.hidden); }
      return;
    }

    var texit = e.target.closest('[data-test-exit]');
    if (texit) {
      V.sheetOpen('<div class="ahead"><b>تسيب الاختبار؟</b></div>' +
        '<p style="font-size:13.5px;line-height:1.9;color:#6B635B;margin:8px 0 16px">لو خرجت دلوقتي مش هنحسب المحاولة دي.</p>' +
        '<button class="btn primary block" id="texitYes">اخرج من الاختبار</button>' +
        '<button class="btn block" id="texitNo" style="margin-top:8px">كمّل</button>');
      var y = document.getElementById('texitYes'), n2 = document.getElementById('texitNo');
      if (n2) n2.addEventListener('click', function () { V.sheetClose(); });
      if (y) y.addEventListener('click', function () { HK.testRun = null; V.sheetClose(); HK.go('#/learn'); });
      return;
    }
    var mk = e.target.closest('[data-mkknown]');
    if (mk) {
      var mw = mk.getAttribute('data-mkknown');
      HK.setWordState(mw, 'known', null, null, (HK.state.words[mw] || {}).ar);
      HK.toast('نقلناها إلى أعرف'); render(); return;
    }
    var arch = e.target.closest('[data-arch]');
    if (arch) {
      var aw = arch.getAttribute('data-arch');
      var ao = HK.state.words[aw];
      if (ao && typeof ao === 'object') { ao.arch = 1; HK.save(); }
      HK.toast('انتقلت إلى الأرشيف'); render(); return;
    }
    var un = e.target.closest('[data-unarch]');
    if (un) {
      var uw = un.getAttribute('data-unarch');
      var uo = HK.state.words[uw];
      if (uo && typeof uo === 'object') { delete uo.arch; HK.save(); }
      HK.toast('رجعت لمفرداتي'); render(); return;
    }
    var lkd = e.target.closest('[data-locked]');
    if (lkd) { HK.toast('المستوى ده مقفول — خلّص اللي قبله الأول'); return; }
    var wt = e.target.closest('.w[data-w]');
    if (wt) {
      var pr2 = parse().parts;
      var st = HK.storyById(pr2[1]);
      if (st) {
        var chIdx = parseInt(pr2[2] || '0', 10), page = parseInt(pr2[3] || '0', 10);
        var pages = HK.pagesOf(st, chIdx);
        var lines = pages[page] || [];
        var si = parseInt(wt.closest('.sentence').getAttribute('data-i'), 10);
        var line = st.chapters[chIdx].lines[si] || ['', ''];
        var lk = HK.lookup(wt.getAttribute('data-w'), st, st.chapters[chIdx]);
        HK.tapWord(wt.getAttribute('data-w'), lk ? lk.ar : null, st, st.chapters[chIdx]);
        if (wt.closest('.reader')) showWordCard(wt, st, chIdx, lk ? lk.ar : null);
        else openWord(wt.getAttribute('data-w'), st, st.chapters[chIdx], line[0], line[1]);
      }
      return;
    }

    var sen = e.target.closest('.sentence[data-i]');
    if (sen) {
      var ps = parse().parts;
      var sts = HK.storyById(ps[1]);
      if (sts) {
        var cis = parseInt(ps[2] || '0', 10);
        var sis = parseInt(sen.getAttribute('data-i'), 10);
        var lns = sts.chapters[cis] && sts.chapters[cis].lines[sis];
        if (lns) {
          var sTxt = (sen.textContent || '').trim();
          var full = String(lns[0] || '');
          var at = full.indexOf(sTxt);
          var before = at > 0 ? full.slice(Math.max(0, at - 80), at).replace(/\s+\S*$/, '').trim() : '';
          var after = at >= 0 ? full.slice(at + sTxt.length, at + sTxt.length + 90).replace(/\s+\S*$/, '').trim() : '';
          openSentence(sTxt, lns[1], sts, cis, before, after);
          return;
        }
      }
    }

    var svb = e.target.closest('[data-svs]');
    if (svb) {
      var pr5 = parse().parts;
      var st5 = HK.storyById(pr5[1]);
      if (st5) {
        var ci5 = parseInt(pr5[2] || '0', 10);
        var si5 = parseInt(svb.getAttribute('data-svs'), 10);
        var ln5 = st5.chapters[ci5].lines[si5];
        var on5 = HK.toggleSentence(ln5[0], ln5[1], st5, ci5);
        svb.classList.toggle('on', on5);
        HK.toast(on5 ? 'الجملة اتحفظت في محفوظاتك ✓' : 'شيلنا الجملة');
      }
      return;
    }

    var sortB = e.target.closest('[data-sort]');
    if (sortB) { V._saved.sort = sortB.getAttribute('data-sort'); app.innerHTML = V.saved(); afterRender(['saved'], {}); return; }

    var ctxB = e.target.closest('[data-ctx]');
    if (ctxB) {
      var cparts = ctxB.getAttribute('data-ctx').split(':');
      HK.go('#/read/' + cparts[0] + '/' + cparts[1] + '/0');
      return;
    }

    var dsen = e.target.closest('[data-delsen]');
    if (dsen) {
      HK.state.sentences.splice(parseInt(dsen.getAttribute('data-delsen'), 10), 1);
      HK.save(); app.innerHTML = V.saved(); afterRender(['saved'], {}); return;
    }

    var flip = e.target.closest('[data-flip]');
    if (flip) {
      var fb = document.querySelector('.flash-back');
      if (fb) { fb.hidden = !fb.hidden; flip.textContent = fb.hidden ? 'شوف المعنى' : 'اقلب البطاقة'; }
      return;
    }
    var flashB = e.target.closest('[data-flash]');
    if (flashB) {
      var ni = parseInt(flashB.getAttribute('data-flash'), 10);
      var total = Object.keys(HK.state.words).length + (HK.state.sentences || []).length;
      if (ni >= total) { HK.toast('خلصت مراجعة محفوظاتك ✓'); HK.go('#/saved'); return; }
      app.innerHTML = V.flash(ni, false); return;
    }

    var vc = e.target.closest('[data-vocab]');
    if (vc) { HK.speak(vc.getAttribute('data-vocab'), { rate: 0.85, duck: true }); return; }

    var sy = e.target.closest('[data-say]');
    if (sy) { HK.speak(sy.getAttribute('data-say'), { rate: 0.9, duck: true }); return; }

    var dl = e.target.closest('[data-del]');
    if (dl) {
      delete HK.state.words[dl.getAttribute('data-del')];
      HK.save(); render(); return;
    }
    var sv = e.target.closest('[data-save]');
    if (sv) {
      var word = sv.getAttribute('data-save');
      if (HK.state.words[word]) { delete HK.state.words[word]; HK.toast('شيلناها'); }
      else { HK.saveWord(word, sv.getAttribute('data-ar'), null); HK.toast('ضفناها لكلماتي ✓'); }
      render(); return;
    }

    var rev = e.target.closest('[data-rev]');
    if (rev) {
      var pr3 = parse().parts;
      var due = HK.dueWords();
      var current = HK.state.reviewQueue && HK.state.reviewQueue.length ? HK.state.reviewQueue[0] : due[0];
      if (!current) return;
      var right = rev.getAttribute('data-rev') === HK.state.words[current].ar;
      HK.gradeWord(current, right);
      var all = document.querySelectorAll('[data-rev]');
      for (var k = 0; k < all.length; k++) all[k].disabled = true;
      rev.classList.add(right ? 'ok' : 'bad');
      HK.state.reviewQueue = due.filter(function (x) { return x !== current; });
      HK.toast(right ? 'صح ✓ هترجع بعد ' + HK.SRS_STEPS[Math.min(HK.state.words[current].box, 2)] + ' يوم' : 'مش دقيقة — هترجع بكرة');
      setTimeout(function () { render(); }, 750);
      return;
    }

    /* reader appearance + toggles */
    var rsz = e.target.closest('[data-rsize]');
    if (rsz) {
      var R0 = HK.state.reader = HK.state.reader || {};
      R0.size = Math.max(80, Math.min(160, (R0.size || 100) + parseInt(rsz.getAttribute('data-rsize'), 10)));
      HK.save(); render(); V.openAppearance(); return;
    }
    var rdk = e.target.closest('[data-rdark]');
    if (rdk) { HK.state.reader.dark = rdk.getAttribute('data-rdark') === '1' ? 1 : 0; HK.save(); render(); V.openAppearance(); return; }
    var rft = e.target.closest('[data-rfont]');
    if (rft) { HK.state.reader.font = rft.getAttribute('data-rfont'); HK.save(); render(); V.openAppearance(); return; }
    var rly = e.target.closest('[data-rlayout]');
    if (rly) { HK.state.reader.layout = rly.getAttribute('data-rlayout'); HK.save(); render(); V.openAppearance(); return; }
    var rtg = e.target.closest('[data-rtog]');
    if (rtg) {
      var key = rtg.getAttribute('data-rtog');
      var cur = HK.state.reader[key] ? 0 : 1;
      HK.state.reader[key] = cur;
      if (key === 'music') HK.musicToggle(!!cur);
      HK.save(); render(); V.readerMenu(); return;
    }

    var act = e.target.closest('[data-act]');
    if (act) {
      var a = act.getAttribute('data-act'), pr4 = parse().parts;
      var sid = pr4[1], cidx = parseInt(pr4[2] || '0', 10), pageno = parseInt(pr4[3] || '0', 10);
      if (a === 'toggle-tr') {
        var st2 = HK.storyById(sid);
        var cur = HK.state.showTr === null ? (st2 && (st2.level === 'A1' || st2.level === 'A2')) : HK.state.showTr;
        HK.state.showTr = !cur; HK.save(); render(); return;
      }
      if (a === 'music') { HK._musicOpen = !HK._musicOpen; render(); return; }
      if (a === 'r-menu') { V.readerMenu(); return; }
      if (a === 'r-appearance') { V.openAppearance(); return; }
      if (a === 'menu-vocab') {
        HK._menuOpen = false; render();
        var vc = document.querySelector('.vocab');
        if (vc) vc.scrollIntoView({ block: 'center', behavior: 'smooth' });
        return;
      }
      if (a === 'speed') {
        var cur = HK.state.speed || 0.9;
        HK.state.speed = cur >= 1.1 ? 0.75 : (cur >= 0.9 ? 1.1 : 0.9);
        HK.save(); render();
        HK.toast('سرعة القراءة: ' + HK.state.speed + 'x');
        return;
      }
      if (a === 'music-toggle') {
        HK.musicToggle(!HK.state.music.on);
        HK.toast(HK.state.music.on ? 'الموسيقى شغالة' : 'الموسيقى اتقفلت');
        render(); return;
      }
      if (a === 'player-open') { HK.Player.open(sid, cidx); return; }
      if (a === 'play-page') { playPage(sid, cidx); return; }
      if (a === 'stop-audio') { HK.stopAudio(); HK.toast('وقفنا الصوت'); return; }
      if (a === 'to-quiz') { HK.go('#/quiz/' + sid + '/' + cidx + '/0'); return; }
      if (a === 'finish-ch') { finishChapter(sid, cidx); return; }
      if (a === 'mic') { micPractice(act.getAttribute('data-say'), act); return; }
    }
  });

  /* reader chapter audio: plays the whole chapter, sentence by sentence */
  function playPage(id, chIdx) {
    var st = HK.storyById(id);
    if (!st) return;
    var ch = st.chapters[chIdx];
    if (!ch) return;
    var lines = ch.lines;
    if (!HK.speechOk()) { HK.toast('الاستماع مش مدعوم على المتصفح ده'); return; }
    HK.stopAudio();
    var i = 0, stopped = false;
    HK.setPlaying({ stop: function () { stopped = true; } });
    function next() {
      if (stopped) return;
      var sents = document.querySelectorAll('.sentence');
      for (var k = 0; k < sents.length; k++) sents[k].classList.remove('playing');
      if (i >= lines.length) { HK.setPlaying(null); return; }
      var el = document.querySelector('.sentence[data-i="' + i + '"]');
      if (el) { el.classList.add('playing'); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      HK.speak(lines[i][0], {
        rate: (HK.state.speed || 0.9), duck: true,
        onend: function () { i++; setTimeout(next, 240); },
        onerror: function () { i++; setTimeout(next, 240); }
      });
    }
    next();
  }

  /* music starts on first gesture (browsers require it) */
  function bootMusic() {
    if (musicBooted) return;
    musicBooted = true;
    if (HK.state.music.on) HK.musicStart();
  }
  document.addEventListener('pointerdown', bootMusic, { once: true });

  /* stop audio when leaving / hiding */
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { HK.stopAudio(); if (window.Ambience) window.Ambience.suspend(); }
    else { HK.checkReminders(); if (window.Ambience) window.Ambience.resume(); }
  });
  /* one-time: new sourced stories must start with zero progress */
  (function () {
    if (HK.state.contentV === 2) return;
    ['a1-1', 'a1-2', 'a1-3', 'a1-4'].forEach(function (id) {
      delete HK.state.read[id];
      delete HK.state.quiz[id];
    });
    HK.state.contentV = 2;
    HK.save();
  })();

  HK.render = render;
  window.addEventListener('hashchange', render);
  window.addEventListener('beforeunload', function () { HK.stopAudio(); });

  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredPrompt = e; });

  /* reminders loop */
  notifTimer = setInterval(HK.checkReminders, 60000);

  render();
  setTimeout(HK.checkReminders, 4000);

  /* splash: once a day, skippable, never blocks */
  (function () {
    var el = document.getElementById('splash');
    if (!el) return;
    var hasLang = false;
    try { hasLang = !!localStorage.getItem('le_lang'); } catch (e) {}
    if (!hasLang) { el.remove(); return; }
    var today = HK.dayKey();
    var seen = '';
    try { seen = localStorage.getItem('le_splash') || ''; } catch (e) {}
    if (seen === today) { el.remove(); return; }
    try { localStorage.setItem('le_splash', today); } catch (e) {}
    var done = false;
    function close() {
      if (done) return; done = true;
      el.classList.add('gone');
      setTimeout(function () { if (el.parentNode) el.remove(); }, 550);
    }
    var t = setTimeout(close, 2600);
    el.addEventListener('click', function () { clearTimeout(t); close(); });
    el.addEventListener('touchstart', function () { clearTimeout(t); close(); }, { passive: true });
  })();

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
