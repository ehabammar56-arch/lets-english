/* Let's English — practice: flashcards + multiple choice + skill results */
(function () {
  var HK = window.HK, V = window.V;
  var E = HK.esc;
  function LTR(n) { return '<bdi dir="ltr">' + n + '</bdi>'; }
  function pool() {
    var out = [];
    Object.keys(HK.state.words).forEach(function (w) {
      var o = HK.state.words[w];
      if (!o || typeof o !== 'object') return;
      var ar = o.ar;
      if (!ar || ar === 'قريب' || ar.length < 2) return;   /* only real meanings */
      out.push({ w: w, ar: ar });
    });
    return out;
  }
  function distractors(correctAr, n) {
    var seen = {}, out = [];
    seen[correctAr] = 1;
    Object.keys(HK.DICT || {}).forEach(function (k) {
      var v = HK.DICT[k];
      if (!v || seen[v] || v.length < 2 || out.length >= n * 3) return;
      seen[v] = 1; out.push(v);
    });
    shuffle(out);
    return out.slice(0, n);
  }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  V.startPractice = function (mode) {
    var items = shuffle(pool()).slice(0, 10);
    if (!items.length) { HK.toast('لسه مفيش كلمات — أضف كلمات من أي قصة الأول'); return; }
    V._prac = { mode: mode, i: 0, items: items, answers: [], total: items.length };
    HK.go(mode === 'mcq' ? '#/mcq' : '#/flash');
  };

  V.practiceChooser = function () {
    var n = pool().length;
    return '<div class="screen">' +
      '<div class="phead"><button class="iconbtn" data-nav="#/words" aria-label="رجوع">›</button><div class="ttl">تدرّب</div></div>' +
      '<div class="pch-intro">' + LTR(n) + ' كلمة محفوظة — اختار طريقة المراجعة.</div>' +
      '<button class="pch-card" data-prac="flash"><span class="pch-ico">' + window.HKico('cards', 22) + '</span>' +
      '<span class="pch-tx"><b>بطاقات الاستذكار</b><span>خمّن المعنى، بعدين اكشف الإجابة</span></span><span class="mchev">‹</span></button>' +
      '<button class="pch-card" data-prac="mcq"><span class="pch-ico">' + window.HKico('check', 22) + '</span>' +
      '<span class="pch-tx"><b>اختيار من متعدد</b><span>اختار المعنى الصح من تلات اختيارات</span></span><span class="mchev">‹</span></button>' +
      '</div>';
  };

  V.flash = function () {
    var P = V._prac;
    if (!P || P.mode !== 'flash') return V.practiceChooser();
    if (P.i >= P.items.length) return V.presults();
    var it = P.items[P.i];
    var shown = !!P.shown;
    return '<div class="screen">' +
      '<div class="phead"><button class="iconbtn" data-nav="#/practice" aria-label="إغلاق">✕</button><div class="ttl">بطاقات الاستذكار</div></div>' +
      '<div class="pbar"><i style="width:' + Math.round(P.i / P.total * 100) + '%"></i></div>' +
      '<div class="fcard">' +
      '<div class="fcard-lbl">خمّن معنى الكلمة</div>' +
      '<div class="fcard-w" dir="ltr">' + E(it.w) + '</div>' +
      '<button class="wc-ico2" data-prac-say="' + E(it.w) + '" aria-label="نطق">' + window.HKico('sound', 17) + '</button>' +
      (shown ? '<div class="fcard-ar">' + E(it.ar) + '</div>' +
        '<div class="fcard-ask">عرفت معناها؟</div>' +
        '<div class="fgrid"><button class="fbtn ok" data-flash="1">صح</button><button class="fbtn no" data-flash="0">خطأ</button></div>'
        : '<button class="btn primary block" data-flash-show="1">إظهار الإجابة</button>') +
      '</div>' +
      '<div class="pcount">' + LTR(P.i + 1) + ' من ' + LTR(P.total) + '</div>' +
      '</div>';
  };

  V.mcq = function () {
    var P = V._prac;
    if (!P || P.mode !== 'mcq') return V.practiceChooser();
    if (P.i >= P.items.length) return V.presults();
    var it = P.items[P.i];
    if (!P.opts || P.optsFor !== it.w) {
      var others = shuffle(pool().filter(function (x) { return x.ar !== it.ar; })).slice(0, 2).map(function (x) { return x.ar; });
      if (others.length < 2) others = others.concat(distractors(it.ar, 2 - others.length));
      P.opts = shuffle([it.ar].concat(others));
      P.optsFor = it.w;
      P.picked = null;
      P.checked = false;
    }
    return '<div class="screen">' +
      '<div class="phead"><button class="iconbtn" data-nav="#/practice" aria-label="إغلاق">✕</button><div class="ttl">اختيار من متعدد</div></div>' +
      '<div class="pbar"><i style="width:' + Math.round(P.i / P.total * 100) + '%"></i></div>' +
      '<div class="fcard">' +
      '<div class="fcard-lbl">اختار المعنى الصح</div>' +
      '<div class="fcard-w" dir="ltr">' + E(it.w) + '</div>' +
      '<div class="opts mcq">' + P.opts.map(function (o, i) {
        var cls = 'opt' + (P.picked === i ? ' picked' : '');
        if (P.checked) {
          if (o === it.ar) cls += ' ok';
          else if (P.picked === i) cls += ' bad';
        }
        return '<button class="' + cls + '" data-mcq="' + i + '"><span class="k">' + 'ABC'[i] + '</span><span class="val">' + E(o) + '</span></button>';
      }).join('') + '</div>' +
      (P.checked
        ? '<div class="fb ' + (P.opts[P.picked] === it.ar ? 'good' : 'bad') + '">' + (P.opts[P.picked] === it.ar ? 'رائع، هذا صحيح!' : 'إجابة خاطئة!') + '</div>' +
          '<button class="btn primary block" data-mcq-next="1">' + (P.i + 1 < P.total ? 'الكلمة اللي بعدها ›' : 'النتيجة ›') + '</button>'
        : '<button class="btn primary block" id="mcqCheck" data-mcq-check="1"' + (P.picked == null ? ' disabled' : '') + '>تحقق من إجابتك</button>') +
      '</div>' +
      '<div class="pcount">' + LTR(P.i + 1) + ' من ' + LTR(P.total) + '</div>' +
      '</div>';
  };

  V.presults = function () {
    var P = V._prac;
    if (!P) return V.practiceChooser();
    var ok = P.answers.filter(Boolean).length, total = P.answers.length || 1;
    var pct = Math.round(ok / total * 100);
    var grade = pct >= 90 ? 'A+' : pct >= 80 ? 'A' : pct >= 70 ? 'B' : pct >= 60 ? 'C' : 'D';
    var rows = P.items.slice(0, P.answers.length).map(function (it, i) {
      var sk = HK.wordSkills(it.w);
      var segs = sk.map(function (v, k) {
        return '<span class="skseg' + (v >= 2 ? ' full' : v === 1 ? ' half' : '') + '" title="' + HK.SKILLS[k] + ' ' + v + '/2"></span>';
      }).join('');
      var first = 0;
      for (var z = 0; z < 6; z++) if (sk[z] < 2) { first = z; break; }
      return '<div class="pres-row">' +
        '<div class="pres-w"><b dir="ltr">' + E(it.w) + '</b><span>' + E(it.ar) + '</span></div>' +
        '<div class="pres-sk"><span class="pres-lbl">' + HK.SKILLS[first] + ' ' + sk[first] + '/2</span>' +
        '<span class="segs">' + segs + '</span></div>' +
        '</div>';
    }).join('');
    return '<div class="screen">' +
      '<div class="phead"><button class="iconbtn" data-nav="#/words" aria-label="إغلاق">✕</button><div class="ttl">نتائج اختباراتك</div></div>' +
      '<div class="pres-top"><div class="pres-done">مكتمل</div>' +
      '<div class="pres-score">النتيجة ' + LTR(ok + '/' + P.answers.length) + '</div>' +
      '<div class="pres-grade">الدرجة ' + grade + '</div></div>' +
      '<div class="pres-list">' + rows + '</div>' +
      '<button class="btn primary block" data-nav="#/words" style="margin-top:14px">رجوع لكلماتي</button>' +
      '</div>';
  };

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-prac]');
    if (b) { V.startPractice(b.getAttribute('data-prac')); return; }
    var sh = e.target.closest('[data-flash-show]');
    if (sh) { V._prac.shown = true; HK.render && HK.render(); window.dispatchEvent(new Event('hashchange')); return; }
    var fl = e.target.closest('[data-flash]');
    if (fl) {
      var P = V._prac; if (!P) return;
      var ok = fl.getAttribute('data-flash') === '1';
      P.answers.push(ok);
      HK.today().prac = (HK.today().prac || 0) + 1; HK.save();
      if (ok) HK.advanceSkill(P.items[P.i].w);
      P.i++; P.shown = false;
      window.dispatchEvent(new Event('hashchange'));
      return;
    }
    var say = e.target.closest('[data-prac-say]');
    if (say) { HK.speak(say.getAttribute('data-prac-say'), { rate: 0.85 }); return; }
    var pick = e.target.closest('[data-mcq]');
    if (pick) {
      var Q = V._prac; if (!Q || Q.checked) return;
      Q.picked = parseInt(pick.getAttribute('data-mcq'), 10);
      window.dispatchEvent(new Event('hashchange'));
      return;
    }
    var chk = e.target.closest('[data-mcq-check]');
    if (chk) {
      var R = V._prac; if (!R || R.picked == null) return;
      R.checked = true;
      var good = R.opts[R.picked] === R.items[R.i].ar;
      R.answers.push(good);
      HK.today().prac = (HK.today().prac || 0) + 1; HK.save();
      if (good) HK.advanceSkill(R.items[R.i].w);
      window.dispatchEvent(new Event('hashchange'));
      return;
    }
    var nx = e.target.closest('[data-mcq-next]');
    if (nx) {
      var S = V._prac; if (!S) return;
      S.i++; S.checked = false; S.picked = null; S.opts = null; S.optsFor = null;
      window.dispatchEvent(new Event('hashchange'));
      return;
    }
  });
})();
