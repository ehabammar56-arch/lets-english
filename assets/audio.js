/* Let's English — ambient audio, generated live with Web Audio (no copyrighted files). */
(function () {
  'use strict';

  var ctx = null, master = null, padGain = null, oscs = [], bellTimer = null;
  var started = false, ducked = false, vol = 0.18;

  function ensure() {
    if (ctx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try { ctx = new AC(); } catch (e) { return false; }
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    return true;
  }

  function buildPad() {
    padGain = ctx.createGain();
    padGain.gain.value = 0.14;
    var filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 820;
    filter.Q.value = 0.4;
    padGain.connect(filter);
    filter.connect(master);

    // slow filter movement so the pad breathes
    var lfo = ctx.createOscillator(), lfoGain = ctx.createGain();
    lfo.frequency.value = 0.045;
    lfoGain.gain.value = 260;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    var notes = [110, 164.81, 220, 329.63];
    notes.forEach(function (f, i) {
      var o = ctx.createOscillator();
      o.type = i % 2 ? 'sine' : 'triangle';
      o.frequency.value = f;
      o.detune.value = (i - 1.5) * 4;
      var g = ctx.createGain();
      g.gain.value = i === 3 ? 0.06 : 0.13;
      o.connect(g);
      g.connect(padGain);
      o.start();
      oscs.push(o);
    });

    // soft air layer
    try {
      var len = ctx.sampleRate * 3;
      var buf = ctx.createBuffer(1, len, ctx.sampleRate);
      var data = buf.getChannelData(0);
      var last = 0;
      for (var i = 0; i < len; i++) {
        var white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 2.4;
      }
      var src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      var bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 700;
      bp.Q.value = 0.6;
      var ng = ctx.createGain();
      ng.gain.value = 0.05;
      src.connect(bp); bp.connect(ng); ng.connect(master);
      src.start();
    } catch (e) {}
  }

  function bell() {
    if (!started || !ctx) return;
    var scale = [523.25, 587.33, 698.46, 783.99, 880, 1046.5];
    var f = scale[Math.floor(Math.random() * scale.length)];
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = f;
    g.gain.value = 0;
    var t = ctx.currentTime;
    g.gain.linearRampToValueAtTime(0.045, t + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + 3.6);
    var next = 6000 + Math.random() * 7000;
    bellTimer = setTimeout(bell, next);
  }

  function fade(to, sec) {
    if (!master || !ctx) return;
    var t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), t);
    master.gain.linearRampToValueAtTime(Math.max(0, to), t + (sec || 0.8));
  }

  var Ambience = {
    available: function () { return !!(window.AudioContext || window.webkitAudioContext); },
    start: function () {
      if (!ensure()) return false;
      if (ctx.state === 'suspended') { ctx.resume().catch(function () {}); }
      if (!padGain) buildPad();
      started = true;
      fade(vol, 1.6);
      clearTimeout(bellTimer);
      bellTimer = setTimeout(bell, 3000);
      return true;
    },
    stop: function () {
      started = false;
      clearTimeout(bellTimer);
      bellTimer = null;
      fade(0, 0.6);
    },
    setVolume: function (pct) {
      vol = Math.max(0, Math.min(1, pct / 100));
      if (started && !ducked) fade(vol, 0.4);
    },
    duck: function (on) {
      ducked = !!on;
      if (!started) return;
      fade(on ? vol * 0.22 : vol, on ? 0.35 : 1.1);
    },
    isOn: function () { return started; },
    suspend: function () { if (ctx && ctx.state === 'running') { try { ctx.suspend(); } catch (e) {} } },
    resume: function () { if (ctx && ctx.state === 'suspended' && started) { try { ctx.resume(); } catch (e) {} } }
  };

  window.Ambience = Ambience;
})();
