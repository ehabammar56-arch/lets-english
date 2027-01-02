/* Let's English — flat SVG scene engine.
   One consistent illustration style for every story page.
   Art.scene({p:'dawn', els:['shop','river','p1']}) -> svg string
   Palette names: dawn day dusk night indoor warm cool under sea rain
*/
(function () {
  'use strict';

  var PAL = {
    dawn:   { a: '#E6D7AB', b: '#FBEBD8', sun: '#D3B867', far: '#D3BF84', mid: '#A9965D', gnd: '#E7D2B4', ink: '#303030', acc: '#C99A16', warm: '#E0A03C' },
    day:    { a: '#E6D9C0', b: '#F4F1EA', sun: '#DCC475', far: '#C4B9AA', mid: '#A59C81', gnd: '#E2DBCF', ink: '#2A2A2A', acc: '#B28C2D', warm: '#D19945' },
    dusk:   { a: '#DCC685', b: '#EEE3C4', sun: '#D3B969', far: '#B5A26B', mid: '#8A7D56', gnd: '#D9BFA2', ink: '#292929', acc: '#C99A16', warm: '#E39A3F' },
    night:  { a: '#303030', b: '#5F5A4D', sun: '#DED9C8', far: '#464038', mid: '#353535', gnd: '#413D37', ink: '#1C1C1C', acc: '#958869', warm: '#BEA98A' },
    indoor: { a: '#F3E2C7', b: '#FBF1E1', sun: '#E8B05A', far: '#DCC7A6', mid: '#B99A76', gnd: '#C9AE8A', ink: '#303030', acc: '#C99A16', warm: '#D98F3D' },
    warm:   { a: '#F6DFC0', b: '#FDF3E4', sun: '#E9A94E', far: '#DFC5A0', mid: '#B98F63', gnd: '#CDB088', ink: '#2E2E2E', acc: '#C99A16', warm: '#C09E38' },
    cool:   { a: '#DEDBD4', b: '#F4F3F0', sun: '#E4E3DD', far: '#C5C0BA', mid: '#A29B93', gnd: '#D5D2CE', ink: '#2C2C2C', acc: '#9C8343', warm: '#AD9776' },
    under:  { a: '#303030', b: '#6B634A', sun: '#E3B76B', far: '#4A4431', mid: '#282828', gnd: '#57503A', ink: '#151515', acc: '#D8A657', warm: '#C98A3E' },
    sea:    { a: '#CCC0A7', b: '#EDE9E0', sun: '#E0CC8A', far: '#A79986', mid: '#7E7457', gnd: '#D1C5B1', ink: '#2C2C2C', acc: '#AE8B31', warm: '#C49C5F' },
    rain:   { a: '#A6A197', b: '#DEDCD7', sun: '#D5D3CC', far: '#948D85', mid: '#787067', gnd: '#C0BEBB', ink: '#2C2C2C', acc: '#9C8343', warm: '#AA926D' }
  };

  var W = 400, H = 250, G = 178; // ground line

  function rect(x, y, w, h, fill, r) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (r ? ' rx="' + r + '"' : '') + '/>';
  }
  function circle(cx, cy, r, fill) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"/>'; }
  function path(d, fill, op) { return '<path d="' + d + '" fill="' + fill + '"' + (op ? ' opacity="' + op + '"' : '') + '/>'; }
  function line(x1, y1, x2, y2, stroke, w, cap) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + stroke + '" stroke-width="' + (w || 2) + '" stroke-linecap="' + (cap || 'round') + '"/>';
  }
  function ellipse(cx, cy, rx, ry, fill) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"/>'; }

  /* ---------- figures ---------- */
  function person(x, ground, h, col, pose) {
    h = h || 46;
    var headR = h * 0.14, bodyH = h * 0.42, legH = h * 0.38;
    var y = ground - h;
    var s = '';
    s += circle(x, y + headR, headR, col);
    s += rect(x - headR * 1.05, y + headR * 2, headR * 2.1, bodyH, col, headR * 0.7);
    if (pose === 'sit') {
      s += rect(x - headR * 1.05, y + headR * 2 + bodyH, headR * 2.4, headR * 0.9, col, headR * 0.4);
      s += rect(x - headR * 0.2, y + headR * 2 + bodyH + headR * 0.6, headR * 0.8, legH * 0.7, col, headR * 0.3);
    } else if (pose === 'walk') {
      s += line(x - headR * 0.3, y + headR * 2 + bodyH, x - headR * 1.2, ground, col, headR * 0.8);
      s += line(x + headR * 0.3, y + headR * 2 + bodyH, x + headR * 1.1, ground, col, headR * 0.8);
    } else {
      s += rect(x - headR * 0.85, y + headR * 2 + bodyH, headR * 0.7, legH, col, headR * 0.3);
      s += rect(x + headR * 0.2, y + headR * 2 + bodyH, headR * 0.7, legH, col, headR * 0.3);
    }
    return s;
  }
  function cat(x, ground, col) {
    var s = ellipse(x, ground - 6, 10, 6, col);
    s += circle(x + 9, ground - 12, 4.4, col);
    s += path('M' + (x + 12) + ' ' + (ground - 15) + ' l2 -4 l2 4z', col);
    s += path('M' + (x - 10) + ' ' + (ground - 7) + ' q-8 -6 -2 -10', 'none');
    s += '<path d="M' + (x - 9) + ' ' + (ground - 6) + ' q-9 -3 -5 -11" fill="none" stroke="' + col + '" stroke-width="2.4" stroke-linecap="round"/>';
    return s;
  }

  /* ---------- scene pieces ---------- */
  var EL = {};

  EL.stars = function (p) {
    var s = '', seed = 7, x, y;
    for (var i = 0; i < 26; i++) {
      seed = (seed * 9301 + 49297) % 233280;
      x = (seed / 233280) * W;
      seed = (seed * 9301 + 49297) % 233280;
      y = (seed / 233280) * (G - 40);
      s += circle(x.toFixed(1), y.toFixed(1), (i % 4 === 0 ? 1.6 : 1), '#FFFFFF');
    }
    return '<g opacity=".75">' + s + '</g>';
  };
  EL.moon = function (p) { return circle(318, 52, 22, p.sun) + circle(308, 46, 19, p.a); };
  EL.sun = function (p) { return circle(312, 58, 26, p.sun) + '<g opacity=".18">' + circle(312, 58, 40, p.sun) + '</g>'; };
  EL.sunlow = function (p) { return circle(200, 150, 30, p.sun) + '<g opacity=".16">' + circle(200, 150, 54, p.sun) + '</g>'; };
  EL.clouds = function (p) {
    function c(x, y, s) { return '<g opacity=".85">' + ellipse(x, y, 26 * s, 10 * s, '#fff') + ellipse(x + 20 * s, y + 2, 18 * s, 8 * s, '#fff') + '</g>'; }
    return c(70, 60, 1) + c(240, 42, 0.8);
  };
  EL.hills = function (p) {
    return path('M0 ' + G + ' Q70 ' + (G - 62) + ' 150 ' + G + ' Z', p.far, .9) +
      path('M110 ' + G + ' Q220 ' + (G - 84) + ' 330 ' + G + ' Z', p.far, .75) +
      path('M270 ' + G + ' Q340 ' + (G - 50) + ' 400 ' + G + ' Z', p.far, .85);
  };
  EL.city = function (p) {
    var s = '', xs = [10, 52, 96, 140, 186, 230, 274, 318, 360], hs = [54, 34, 72, 44, 88, 40, 60, 96, 50];
    for (var i = 0; i < xs.length; i++) {
      var h = hs[i], x = xs[i], w = 34;
      s += rect(x, G - h, w, h, p.mid);
      for (var r = 0; r < Math.floor(h / 16); r++) {
        for (var c = 0; c < 2; c++) {
          if ((i + r + c) % 3 === 0) s += rect(x + 6 + c * 14, G - h + 8 + r * 16, 8, 7, p.warm, 1);
        }
      }
    }
    return s;
  };
  EL.minaret = function (p) {
    return rect(300, G - 130, 16, 130, p.mid, 3) + circle(308, G - 138, 9, p.mid) + rect(304, G - 120, 8, 6, p.warm, 1);
  };
  EL.shop = function (p) {
    var x = 34, w = 168, top = G - 92;
    var s = rect(x, top, w, 92, p.mid, 3);
    // awning
    s += rect(x - 6, top - 4, w + 12, 22, p.acc, 4);
    for (var i = 0; i < 6; i++) s += rect(x - 4 + i * 28, top - 2, 13, 18, '#fff', 2);
    // door
    s += rect(x + 16, G - 58, 44, 58, p.ink, 2);
    s += circle(x + 52, G - 28, 2.4, p.warm);
    // window with warm light
    s += rect(x + 74, G - 56, 74, 40, p.warm, 2);
    s += line(x + 111, G - 56, x + 111, G - 16, p.mid, 2.5);
    // sign band
    s += rect(x + 74, G - 72, 74, 10, p.ink, 2);
    return s;
  };
  EL.stall = function (p) {
    var s = '';
    for (var i = 0; i < 2; i++) {
      var x = 60 + i * 130;
      s += rect(x, G - 58, 92, 6, p.ink, 2);
      s += rect(x + 4, G - 52, 6, 52, p.mid);
      s += rect(x + 82, G - 52, 6, 52, p.mid);
      s += path('M' + x + ' ' + (G - 58) + ' l0 -18 l92 0 l0 18z', p.acc);
      s += path('M' + (x + 20) + ' ' + (G - 76) + ' l0 18 M' + (x + 46) + ' ' + (G - 76) + ' l0 18 M' + (x + 72) + ' ' + (G - 76) + ' l0 18', '#fff', .55);
      s += circle(x + 26, G - 64, 7, p.warm) + circle(x + 46, G - 64, 7, p.warm) + circle(x + 66, G - 64, 7, p.warm);
    }
    return s;
  };
  EL.house = function (p) {
    var s = rect(240, G - 80, 110, 80, p.mid, 3);
    s += path('M232 ' + (G - 80) + ' L295 ' + (G - 118) + ' L358 ' + (G - 80) + ' Z', p.ink);
    s += rect(262, G - 52, 26, 26, p.warm, 2);
    s += rect(306, G - 52, 22, 52, p.ink, 2);
    return s;
  };
  EL.school = function (p) {
    var s = rect(120, G - 92, 170, 92, p.mid, 3);
    s += rect(120, G - 100, 170, 10, p.ink, 2);
    for (var i = 0; i < 4; i++) s += rect(140 + i * 40, G - 76, 24, 22, p.warm, 2);
    s += rect(190, G - 44, 30, 44, p.ink, 2);
    return s;
  };
  EL.train = function (p) {
    var s = rect(20, G - 92, 360, 74, p.mid, 8);
    s += rect(20, G - 98, 360, 12, p.ink, 5);
    for (var i = 0; i < 6; i++) s += rect(38 + i * 56, G - 76, 40, 30, p.warm, 3);
    s += rect(20, G - 20, 360, 10, p.ink, 3);
    s += circle(80, G - 6, 9, p.ink) + circle(150, G - 6, 9, p.ink) + circle(250, G - 6, 9, p.ink) + circle(320, G - 6, 9, p.ink);
    return s;
  };
  EL.bus = function (p) {
    var s = rect(40, G - 84, 300, 66, p.mid, 10);
    for (var i = 0; i < 4; i++) s += rect(58 + i * 68, G - 70, 52, 26, p.warm, 3);
    s += rect(40, G - 22, 300, 8, p.ink, 3);
    s += circle(96, G - 8, 10, p.ink) + circle(288, G - 8, 10, p.ink);
    return s;
  };
  EL.car = function (p) {
    var s = path('M60 ' + G + ' l0 -26 q6 -18 30 -20 l26 -14 q40 -6 70 0 l24 14 q28 2 32 20 l0 26z', p.mid);
    s += rect(96, G - 58, 44, 20, p.warm, 3) + rect(148, G - 58, 40, 20, p.warm, 3);
    s += circle(96, G - 2, 12, p.ink) + circle(232, G - 2, 12, p.ink);
    return s;
  };
  EL.boat = function (p) {
    var s = path('M120 ' + (G - 26) + ' q60 26 130 0 l-14 22 q-52 12 -104 0z', p.ink);
    s += line(190, G - 26, 190, G - 96, p.ink, 3);
    s += path('M194 ' + (G - 92) + ' l40 56 l-40 0z', '#fff', .92);
    s += path('M186 ' + (G - 92) + ' l-30 52 l30 0z', p.warm, .9);
    return s;
  };
  EL.waves = function (p) {
    var s = '';
    for (var i = 0; i < 4; i++) {
      var y = G - 40 + i * 14;
      s += path('M0 ' + y + ' q40 -10 80 0 t80 0 t80 0 t80 0 t80 0 l0 20 l-400 0z', i % 2 ? p.mid : p.far, 0.9 - i * 0.12);
    }
    return s;
  };
  EL.river = function (p) {
    return rect(0, G - 30, W, 52, p.far, 0) +
      path('M0 ' + (G - 24) + ' q50 -8 100 0 t100 0 t100 0 t100 0', '#ffffff', .25) +
      path('M0 ' + (G - 6) + ' q50 -8 100 0 t100 0 t100 0 t100 0', '#ffffff', .18);
  };
  EL.road = function (p) {
    return rect(0, G - 4, W, 40, p.mid) + path('M20 ' + (G + 16) + ' l40 0 M100 ' + (G + 16) + ' l40 0 M180 ' + (G + 16) + ' l40 0 M260 ' + (G + 16) + ' l40 0', '#ffffff', .55);
  };
  EL.tree = function (p) {
    return rect(20, G - 54, 8, 54, p.ink, 3) + circle(24, G - 68, 24, p.acc) + circle(6, G - 56, 15, p.acc) + circle(42, G - 58, 15, p.acc);
  };
  EL.palm = function (p) {
    var s = path('M330 ' + G + ' q6 -60 14 -84 l6 2 q-8 30 -10 82z', p.ink);
    s += path('M350 ' + (G - 84) + ' q-34 -8 -46 12 q26 -2 46 6z', p.acc);
    s += path('M350 ' + (G - 84) + ' q34 -10 44 12 q-26 -4 -44 4z', p.acc);
    s += path('M350 ' + (G - 84) + ' q-8 -30 10 -38 q6 20 0 38z', p.acc);
    return s;
  };
  EL.flowers = function (p) {
    var s = '';
    for (var i = 0; i < 7; i++) {
      var x = 60 + i * 42, h = 18 + (i % 3) * 8;
      s += line(x, G, x, G - h, p.acc, 2.4);
      s += circle(x, G - h - 3, 4.2, i % 2 ? p.warm : '#D9C27E');
    }
    return s;
  };
  EL.roof = function (p) {
    var s = rect(0, G - 18, W, 18, p.mid, 0);
    for (var i = 0; i < 5; i++) {
      var x = 34 + i * 78;
      s += rect(x, G - 44, 56, 24, p.warm, 3);
      s += circle(x + 14, G - 50, 10, p.acc) + circle(x + 30, G - 52, 12, p.acc) + circle(x + 44, G - 48, 9, p.acc);
    }
    return s;
  };
  EL.desk = function (p) {
    var s = rect(104, G - 44, 190, 10, p.ink, 3);
    s += rect(116, G - 34, 10, 34, p.mid) + rect(272, G - 34, 10, 34, p.mid);
    s += rect(150, G - 78, 56, 34, p.ink, 3);
    s += rect(156, G - 72, 44, 22, p.warm, 2);
    s += rect(226, G - 52, 34, 8, p.warm, 2) + rect(236, G - 60, 12, 8, p.warm, 2);
    return s;
  };
  EL.books = function (p) {
    var s = '', x = 110;
    for (var i = 0; i < 7; i++) {
      var h = 42 + (i % 3) * 12;
      s += rect(x, G - h, 14, h, i % 2 ? p.acc : p.warm, 2);
      x += 18;
    }
    return s;
  };
  EL.shelf = function (p) {
    var s = rect(60, G - 120, 280, 120, p.mid, 3);
    for (var r = 0; r < 3; r++) {
      s += rect(66, G - 112 + r * 40, 268, 4, p.ink);
      for (var c = 0; c < 9; c++) s += rect(74 + c * 29, G - 108 + r * 40, 12, 32, c % 2 ? p.warm : p.acc, 1.5);
    }
    return s;
  };
  EL.letter = function (p) {
    var s = rect(140, G - 90, 120, 78, '#FBF3E2', 4);
    s += path('M140 ' + (G - 90) + ' l60 40 l60 -40', 'none');
    s += '<path d="M140 ' + (G - 90) + ' l60 40 l60 -40" fill="none" stroke="' + p.mid + '" stroke-width="3"/>';
    s += line(156, G - 34, 216, G - 34, p.far, 3) + line(156, G - 26, 200, G - 26, p.far, 3);
    return s;
  };
  EL.phone = function (p) {
    return rect(176, G - 96, 48, 92, p.ink, 8) + rect(182, G - 88, 36, 72, p.warm, 3) + circle(200, G - 8, 3, p.far);
  };
  EL.arch = function (p) {
    var s = path('M40 ' + G + ' l0 -96 q80 -70 160 0 l0 96 l-56 0 l0 -84 q-48 -40 -96 0 l0 84z', p.mid);
    s += rect(0, G - 6, W, 26, p.gnd);
    return s;
  };
  EL.jars = function (p) {
    var s = '';
    for (var i = 0; i < 4; i++) {
      var x = 120 + i * 44;
      s += ellipse(x, G - 4, 16, 6, p.ink);
      s += path('M' + (x - 14) + ' ' + (G - 6) + ' q4 -34 14 -34 q10 0 14 34z', p.warm);
      s += rect(x - 7, G - 44, 14, 6, p.ink, 2);
    }
    return s;
  };
  EL.wall = function (p) {
    var s = rect(0, G - 74, W, 74, p.mid, 0);
    for (var i = 0; i < 8; i++) s += line(i * 50, G - 74, i * 50, G, p.ink, 1.2);
    s += rect(0, G - 80, W, 8, p.ink, 2);
    return s;
  };
  EL.reef = function (p) {
    var s = '';
    for (var i = 0; i < 6; i++) {
      var x = 40 + i * 60;
      s += circle(x, G - 12 - (i % 3) * 6, 16, p.ink) + circle(x + 12, G - 6, 11, p.ink);
    }
    return s;
  };
  EL.fish = function (p) {
    return path('M150 ' + (G - 60) + ' q22 -14 44 0 q-22 14 -44 0z', p.warm) + path('M150 ' + (G - 60) + ' l-12 -8 l0 16z', p.warm) +
      path('M240 ' + (G - 90) + ' q16 -10 32 0 q-16 10 -32 0z', p.acc) + path('M240 ' + (G - 90) + ' l-9 -6 l0 12z', p.acc);
  };
  EL.bench = function (p) {
    return rect(120, G - 30, 160, 8, p.warm, 2) + rect(130, G - 22, 8, 22, p.ink) + rect(262, G - 22, 8, 22, p.ink) + rect(120, G - 56, 160, 7, p.warm, 2);
  };
  EL.bed = function (p) {
    return rect(90, G - 44, 220, 26, '#F6F1E7', 6) + rect(90, G - 62, 60, 20, p.mid, 5) +
      rect(80, G - 18, 10, 18, p.ink) + rect(310, G - 18, 10, 18, p.ink) +
      line(330, G - 96, 330, G - 40, p.ink, 4) + rect(322, G - 96, 16, 12, p.acc, 3);
  };
  EL.table = function (p) {
    return rect(140, G - 40, 120, 8, p.warm, 3) + rect(152, G - 32, 8, 32, p.ink) + rect(240, G - 32, 8, 32, p.ink) +
      rect(184, G - 54, 14, 14, p.acc, 3) + rect(210, G - 52, 16, 12, p.mid, 3);
  };
  EL.plane = function (p) {
    return path('M40 ' + (G - 70) + ' l300 -22 l-16 12 l-120 24 l-40 34 l-14 -4 l14 -30 l-84 6 l-24 16 l-12 -2 l12 -22z', p.mid);
  };
  EL.stairs = function (p) {
    var s = '';
    for (var i = 0; i < 6; i++) s += rect(90 + i * 34, G - 14 - i * 20, 34, 20 + i * 0, p.mid);
    return s;
  };
  EL.window = function (p) {
    var x = 268, y = G - 118, w = 92, h = 76;
    var s = rect(x - 6, y - 6, w + 12, h + 12, p.ink, 6);
    s += rect(x, y, w, h, p.sun, 3);
    s += rect(x, y + h * 0.62, w, h * 0.38, p.warm, 0);
    s += line(x + w / 2, y, x + w / 2, y + h, p.ink, 3.5);
    s += line(x, y + h * 0.55, x + w, y + h * 0.55, p.ink, 3.5);
    return s;
  };
  EL.rain = function () {
    var s = '';
    for (var i = 0; i < 26; i++) {
      var x = (i * 37) % W, y = (i * 53) % (G - 10);
      s += line(x, y, x - 6, y + 14, '#ffffff', 1.6);
    }
    return '<g opacity=".45">' + s + '</g>';
  };


  EL.ship = function (p) {
    var s = path('M60 ' + (G - 14) + ' l280 0 l-34 34 l-212 0z', p.ink);
    s += rect(196, G - 116, 6, 102, p.mid);
    s += path('M202 ' + (G - 112) + ' l54 46 l-54 26z', '#FBF3E2');
    s += path('M196 ' + (G - 100) + ' l-46 40 l46 22z', '#F3E7D3');
    s += rect(120, G - 70, 5, 56, p.mid);
    s += path('M125 ' + (G - 68) + ' l40 34 l-40 18z', '#FBF3E2');
    return s;
  };
  EL.castle = function (p) {
    var s = rect(96, G - 96, 208, 96, p.mid, 2);
    s += rect(80, G - 128, 44, 128, p.mid, 2) + rect(276, G - 128, 44, 128, p.mid, 2);
    for (var i = 0; i < 5; i++) s += rect(100 + i * 42, G - 112, 22, 18, p.mid, 1);
    s += rect(88, G - 144, 28, 18, p.mid, 1) + rect(284, G - 144, 28, 18, p.mid, 1);
    s += path('M186 ' + G + ' l0 -50 q14 -22 28 0 l0 50z', p.ink);
    s += rect(130, G - 78, 22, 26, p.warm, 2) + rect(248, G - 78, 22, 26, p.warm, 2);
    return s;
  };
  EL.cave = function (p) {
    var s = path('M40 ' + G + ' l0 -70 q160 -110 320 0 l0 70z', p.ink);
    s += path('M120 ' + (G - 96) + ' l14 34 l-28 0z', p.ink) + path('M200 ' + (G - 112) + ' l16 38 l-32 0z', p.ink);
    s += ellipse(200, G - 34, 54, 34, p.a);
    return s;
  };
  EL.snow = function (p) {
    var s = '';
    for (var i = 0; i < 26; i++) s += circle(14 + (i * 61) % 372, 22 + (i * 97) % 120, 2.6, '#FFFFFF');
    s += rect(0, G - 10, W, 10, '#FFFFFF', 0);
    return s;
  };
  EL.candle = function (p) {
    var s = rect(192, G - 70, 18, 70, '#FBF3E2', 2);
    s += ellipse(201, G - 80, 7, 13, p.warm);
    s += circle(201, G - 84, 3, '#FFF2C0');
    s += ellipse(201, G - 66, 30, 8, p.warm);
    return s;
  };

  var ORDER = ['stars', 'moon', 'sun', 'sunlow', 'clouds', 'rain', 'hills', 'city', 'minaret', 'waves', 'river', 'road', 'arch', 'wall',
    'reef', 'shelf', 'books', 'train', 'bus', 'car', 'shop', 'house', 'school', 'stall', 'roof', 'tree', 'palm', 'boat',
    'desk', 'bed', 'table', 'bench', 'stairs', 'letter', 'phone', 'window', 'jars', 'flowers', 'fish', 'plane', 'cat',
    'ship', 'castle', 'cave', 'snow', 'candle'];

  var uid = 0;
  function scene(spec) {
    spec = spec || {};
    var p = PAL[spec.p] || PAL.day;
    var els = spec.els || [];
    var inner = '';
    var gid = 'sky' + (++uid);

    // base sky gradient
    var sky = '<linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + p.a + '"/><stop offset="1" stop-color="' + p.b + '"/></linearGradient>';

    for (var i = 0; i < ORDER.length; i++) {
      if (els.indexOf(ORDER[i]) >= 0 && EL[ORDER[i]]) inner += EL[ORDER[i]](p);
    }

    // figures after objects
    for (var j = 0; j < els.length; j++) {
      var e = els[j];
      if (e.indexOf('p:') === 0) {
        var pose = e.split(':')[1] || 'stand';
        inner += person(120 + j * 46, G, 48, p.ink, pose);
      }
      if (e === 'p1') inner += person(140, G, 50, p.ink, 'stand');
      if (e === 'p2') inner += person(196, G, 46, p.ink, 'walk');
      if (e === 'p3') inner += person(250, G, 50, p.ink, 'stand');
    }

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + (spec.alt || 'رسمة الفصل') + '">' +
      '<defs>' + sky + '</defs>' +
      rect(0, 0, W, H, 'url(#' + gid + ')') +
      rect(0, G, W, H - G, p.gnd, 0) +
      inner +
      '<g opacity=".10">' + rect(0, H - 22, W, 22, p.ink) + '</g>' +
      '</svg>';
  }

  window.Art = { scene: scene, palette: PAL };
})();
