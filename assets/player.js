/* Let's English — listening sheet: read/listen tabs, progress, play, ±5s, speed */
(function () {
  'use strict';
  var HK = window.HK, V = window.V;

  var PAUSE_ICO = '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="5.5" width="3.6" height="13" rx="1.2"/><rect x="13.4" y="5.5" width="3.6" height="13" rx="1.2"/></svg>';
  var BACK5 = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.4 12a7.4 7.4 0 1 1-2.6-5.6"/><path d="M19.8 4.6v4.2h-4.2"/><text x="12.6" y="15.6" font-size="7.4" font-weight="800" text-anchor="middle" fill="currentColor" stroke="none">5</text></svg>';
  var FWD5 = '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.6 12a7.4 7.4 0 1 0 2.6-5.6"/><path d="M4.2 4.6v4.2h4.2"/><text x="11.4" y="15.6" font-size="7.4" font-weight="800" text-anchor="middle" fill="currentColor" stroke="none">5</text></svg>';

  var RATES = [0.5, 0.75, 0.9, 1, 1.25, 1.5, 1.75, 2];
  var P = { sid: null, ch: 0, i: 0, pos: 0, playing: false, dur: [], base: [], total: 0, timer: null, rate: 1, tok: 0, open: false };

  function wcount(s) { return String(s || '').split(/\s+/).filter(Boolean).length; }

  function build(st, ch) {
    P.dur = []; P.base = []; P.total = 0;
    (ch.lines || []).forEach(function (ln) {
      var d = Math.max(1.4, wcount(ln[0]) / (2.3 * P.rate) + 0.35);
      P.base.push(P.total);
      P.dur.push(d);
      P.total += d;
    });
  }

  function idxAt(sec) {
    for (var i = P.dur.length - 1; i >= 0; i--) if (sec >= P.base[i]) return i;
    return 0;
  }

  function el(id) { return document.getElementById(id); }

  function paint() {
    var cur = el('pcur'), seek = el('pseek'), big = el('pbig'), tot = el('ptot'), rate = el('prate');
    if (cur) cur.textContent = HK.fmtDur(Math.min(P.pos, P.total));
    if (tot) tot.textContent = HK.fmtDur(P.total);
    if (seek) seek.value = String(Math.round(P.total ? (P.pos / P.total) * 1000 : 0));
    if (big) big.innerHTML = P.playing ? PAUSE_ICO : window.HKico('play', 26);
    if (rate) rate.innerHTML = '<bdi dir="ltr">' + P.rate.toFixed(1) + 'x</bdi>';
    var mute = el('pmute');
    if (mute) {
      mute.innerHTML = window.HKico(P.muted ? 'mute' : 'sound', 16);
      mute.setAttribute('aria-label', P.muted ? 'تشغيل الصوت' : 'كتم الصوت');
      mute.style.color = P.muted ? '#9C6A00' : '';
      mute.style.background = P.muted ? '#FFF2B8' : '';
    }
    var sents = document.querySelectorAll('.reader .sentence');
    for (var i = 0; i < sents.length; i++) {
      var on = P.playing && parseInt(sents[i].getAttribute('data-i'), 10) === P.i;
      sents[i].classList.toggle('playing', !!on);
    }
  }

  function clearTick() { clearInterval(P.timer); P.timer = null; }

  function speakFrom(i) {
    var st = HK.storyById(P.sid);
    if (!st) return;
    var ch = st.chapters[P.ch];
    if (!ch) return;
    if (i >= P.dur.length) { finish(); return; }
    P.i = i;
    P.pos = P.base[i];
    var tok = ++P.tok;
    var start = Date.now();
    clearTick();
    P.timer = setInterval(function () {
      if (!P.playing) return;
      P.pos = Math.min(P.base[P.i] + (Date.now() - start) / 1000, P.base[P.i] + P.dur[P.i]);
      paint();
    }, 250);
    HK.speak(ch.lines[i][0], {
      rate: P.rate, duck: true, volume: P.muted ? 0 : 1,
      onend: function () { if (tok !== P.tok || !P.playing) return; speakFrom(P.i + 1); },
      onerror: function () { if (tok !== P.tok || !P.playing) return; speakFrom(P.i + 1); }
    });
    paint();
  }

  function finish() {
    var rep = HK.state.reader && HK.state.reader.repeat;
    clearTick();
    if (window.Ambience) window.Ambience.duck(false);
    if (rep) { P.pos = 0; P.i = 0; play(); return; }
    P.playing = false;
    P.pos = P.total;
    HK.setPlaying(null);
    /* listening a chapter counts toward the day's reading time, once */
    var key = P.sid + ':' + P.ch;
    HK.state.listened = HK.state.listened || {};
    if (!HK.state.listened[key]) {
      HK.state.listened[key] = 1;
      HK.addMinutes(Math.round((P.total || 0) / 60));
      HK.save();
    }
    paint();
  }

  function play() {
    if (!audioOK()) { showNoAudio(); HK.toast('الصوت مش متاح على الجهاز ده'); return; }
    if (!P.dur.length) return;
    if (!HK.speechOk()) { HK.toast('الاستماع مش مدعوم على المتصفح ده'); return; }
    P.playing = true;
    HK.setPlaying({ stop: function () { P.playing = false; clearTick(); P.tok++; } });
    if (P.pos >= P.total - 0.4) P.pos = 0;
    speakFrom(idxAt(P.pos));
  }

  function pause() {
    P.playing = false;
    P.tok++;
    clearTick();
    try { window.speechSynthesis.cancel(); } catch (e) {}
    if (window.Ambience) window.Ambience.duck(false);
    paint();
  }

  function seekTo(sec) {
    P.pos = Math.max(0, Math.min(P.total - 0.1, sec));
    if (P.playing) { P.tok++; try { window.speechSynthesis.cancel(); } catch (e) {} speakFrom(idxAt(P.pos)); }
    else paint();
  }

  function open(sid, chIdx) {
    var st = HK.storyById(sid);
    if (!st || !st.chapters[chIdx]) return;
    if (P.sid !== sid || P.ch !== chIdx) {
      P.sid = sid; P.ch = chIdx; P.pos = 0; P.i = 0; P.playing = false;
    }
    P.rate = RATES.indexOf(HK.state.speed) >= 0 ? HK.state.speed : 1;
    build(st, st.chapters[chIdx]);
    P.open = true;
    V.sheetOpen(
      '<div class="pseg">' +
      '<button class="pseg-b" data-ptab="read">' + window.HKico('book', 16) + ' القراءة</button>' +
      '<button class="pseg-b on" data-ptab="listen">' + window.HKico('sound', 16) + ' استماع</button>' +
      '</div>' +
      '<div class="ptitle" dir="ltr">' + HK.esc(st.chapters[chIdx].titleEn) + '</div>' +
      '<input type="range" class="pseek" id="pseek" min="0" max="1000" value="0" aria-label="موضع الاستماع">' +
      '<div class="ptimes"><span id="pcur">00:00</span><button class="prate" id="prate" data-pact="rate"><bdi dir="ltr">' + P.rate.toFixed(1) + 'x</bdi></button><span id="ptot">' + HK.fmtDur(P.total) + '</span></div>' +
      '<div class="pctl">' +
      '<button class="psk" data-pact="back5" aria-label="خمس ثواني لورا">' + BACK5 + '</button>' +
      '<button class="pbig" id="pbig" data-pact="toggle" aria-label="تشغيل">' + window.HKico('play', 26) + '</button>' +
      '<button class="psk" data-pact="fwd5" aria-label="خمس ثواني لقدام">' + FWD5 + '</button>' +
      '</div>'
    );
    paint();
  }

  function close() {
    if (P.playing) pause();
    P.open = false;
    if (V.sheetClose) V.sheetClose();
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pact]');
    if (b) {
      ensure();
      var a = b.getAttribute('data-pact');
      if (a === 'toggle') { if (P.playing) pause(); else play(); }
      else if (a === 'mute') {
        P.muted = !P.muted;
        if (P.muted) HK.speak('', { volume: 0 });
        HK.toast(P.muted ? 'الصوت مقفول' : 'الصوت رجع');
        paint();
      }
      else if (a === 'back5') seekTo(P.pos - 5);
      else if (a === 'fwd5') seekTo(P.pos + 5);
      else if (a === 'rate') {
        var k = RATES.indexOf(P.rate);
        P.rate = RATES[(k + 1) % RATES.length];
        HK.state.speed = P.rate;
        HK.save();
        build(HK.storyById(P.sid), HK.storyById(P.sid).chapters[P.ch]);
        P.pos = Math.min(P.pos, P.total - 0.1);
        if (P.playing) { P.tok++; try { window.speechSynthesis.cancel(); } catch (e2) {} speakFrom(idxAt(P.pos)); }
        paint();
      }
      return;
    }
    var mode = e.target.closest('[data-rbmode]');
    if (mode) {
      ensure();
      var m = mode.getAttribute('data-rbmode');
      var sibs = mode.parentNode ? mode.parentNode.querySelectorAll('[data-rbmode]') : [];
      for (var si = 0; si < sibs.length; si++) sibs[si].classList.toggle('on', sibs[si] === mode);
      if (m === 'listen') { if (!P.playing) play(); }
      else { if (P.playing) pause(); }
      return;
    }
    var tab = e.target.closest('[data-ptab]');
    if (tab) {
      if (tab.getAttribute('data-ptab') === 'read') close();
      return;
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'pseek') {
      seekTo((parseInt(e.target.value, 10) / 1000) * P.total);
    }
  });

  function audioOK() {
    return typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
  }
  function showNoAudio() {
    var bar = document.querySelector('.rbar2');
    if (!bar || bar.getAttribute('data-noaudio') === '1') return;
    bar.setAttribute('data-noaudio', '1');
    var ctl = bar.querySelector('.rb2-ctl');
    if (ctl) ctl.innerHTML = '<div class="noaudio">الصوت مش متاح على الجهاز ده — تقدر تقرا عادي</div>';
  }
  function mount(sid, chIdx) {
    var st = HK.storyById(sid);
    if (!st || !st.chapters[chIdx]) return;
    if (P.sid === sid && P.ch === chIdx) { paint(); return; }
    P.sid = sid; P.ch = chIdx; P.pos = 0; P.i = 0; P.playing = false;
    P.rate = RATES.indexOf(HK.state.speed) >= 0 ? HK.state.speed : 1;
    build(st, st.chapters[chIdx]);
    paint();
    if (!audioOK()) showNoAudio();
  }
  function ensure() {
    var m = (location.hash || '').match(/#\/read\/([^/]+)\/(\d+)/);
    if (m) mount(m[1], parseInt(m[2], 10));
  }

  window.HKPlayer = {
    open: open,
    mount: mount,
    ensure: ensure,
    play: play,
    pause: pause,
    seekTo: seekTo,
    close: close,
    pause: pause,
    isOpen: function () { return P.open; },
    state: function () { return P; }
  };
  HK.Player = window.HKPlayer;
})();
