/* Let's English — views part 4: interactions for ملفي / تعلّم / كلماتي / المزيد / الإعدادات */
(function () {
  'use strict';
  var HK = window.HK, V = window.V;
  var E = HK.esc;

  function rerender() { if (HK.render) HK.render(); }

  /* ---------- sheet ---------- */
  function sheetOpen(html) {
    var sh = document.getElementById('sheet'), bd = document.getElementById('backdrop');
    if (!sh || !bd) return;
    sh.innerHTML = '<div class="grip"></div>' + html;
    bd.hidden = false; sh.hidden = false;
    requestAnimationFrame(function () { bd.classList.add('show'); sh.classList.add('show'); });
  }
  function sheetClose() {
    var sh = document.getElementById('sheet'), bd = document.getElementById('backdrop');
    if (!sh || !bd) return;
    sh.classList.remove('show'); bd.classList.remove('show');
    setTimeout(function () { sh.hidden = true; bd.hidden = true; sh.innerHTML = ''; }, 250);
  }
  V.sheetOpen = sheetOpen;
  V.sheetClose = sheetClose;

  function textSheet(kind) {
    var t = V.sheetText(kind);
    sheetOpen('<div class="stitle">' + E(t[0]) + '</div>' +
      '<div class="stext">' + E(t[1]).replace(/\n/g, '<br>') + '</div>' +
      '<div class="acts"><button class="btn primary block" data-sheet-close="1">تمام</button></div>');
  }

  function share() {
    var url = location.href.split('#')[0];
    var txt = 'Let\'s English — اتعلم إنجليزي بقراءة قصص كلاسيكية عالمية متدرجة';
    if (navigator.share) {
      navigator.share({ title: 'Let\'s English', text: txt, url: url }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { HK.toast('اللينك اتنسخ ✓'); },
        function () { HK.toast(url); });
      return;
    }
    HK.toast(url);
  }

  function refocus() {
    var q = document.getElementById('wq');
    if (q && V._words.q) {
      q.value = V._words.q;
      q.focus();
      try { q.setSelectionRange(q.value.length, q.value.length); } catch (e) {}
    }
  }

  /* ---------- clicks ---------- */
  document.addEventListener('click', function (e) {
    var b;

    if ((b = e.target.closest('[data-sheet-close]'))) { sheetClose(); return; }

    if ((b = e.target.closest('[data-rng]'))) {
      V._profile.range = b.getAttribute('data-rng'); rerender(); return;
    }

    if ((b = e.target.closest('[data-lopen]'))) {
      var lid = b.getAttribute('data-lopen');
      V._learn.open = (V._learn.open === lid) ? 'none' : lid;
      rerender(); return;
    }

    if ((b = e.target.closest('[data-gid]'))) { HK.go('#/grammar/' + b.getAttribute('data-gid')); return; }

    if ((b = e.target.closest('[data-gdone]'))) {
      var gid = b.getAttribute('data-gdone');
      HK.state.grammar = HK.state.grammar || {};
      if (HK.state.grammar[gid]) { delete HK.state.grammar[gid]; HK.toast('شيلنا علامة الإكمال'); }
      else { HK.state.grammar[gid] = 1; HK.toast('الدرس اتسجل ✓'); }
      HK.save(); rerender(); return;
    }

    if ((b = e.target.closest('[data-wtab]'))) { V._words.tab = b.getAttribute('data-wtab'); rerender(); return; }
    if ((b = e.target.closest('[data-wlvl]'))) { V._words.lvl = b.getAttribute('data-wlvl'); rerender(); return; }
    if ((b = e.target.closest('[data-wsort]'))) { V._words.sort = b.getAttribute('data-wsort'); rerender(); return; }
    if ((b = e.target.closest('[data-dict]'))) { V._words.dict = b.getAttribute('data-dict') === '1'; rerender(); return; }
    if ((b = e.target.closest('[data-addw]'))) { V._words.add = true; rerender(); return; }
    if ((b = e.target.closest('[data-exp]'))) {
      var ew = b.getAttribute('data-exp');
      V._words.exp = (V._words.exp === ew) ? '' : ew;
      rerender(); return;
    }
    if ((b = e.target.closest('[data-star]'))) {
      var sw = b.getAttribute('data-star');
      HK.state.fav = HK.state.fav || {};
      if (HK.state.fav[sw]) delete HK.state.fav[sw]; else HK.state.fav[sw] = 1;
      HK.save(); rerender(); return;
    }
    if ((b = e.target.closest('[data-addsave]'))) {
      var en = (document.getElementById('awen') || {}).value || '';
      var arv = (document.getElementById('awar') || {}).value || '';
      var w = HK.cleanWord(en);
      if (!w) { HK.toast('اكتب الكلمة بالإنجليزي الأول'); return; }
      if (HK.state.words[w]) { HK.toast('الكلمة دي موجودة عندك بالفعل'); return; }
      HK.saveWord(w, arv.trim() || 'قريب', null);
      V._words.add = false;
      HK.toast('ضفناها لكلماتي ✓');
      rerender(); return;
    }

    if ((b = e.target.closest('[data-set]'))) {
      var key = b.getAttribute('data-set'), val = b.getAttribute('data-val') === '1';
      if (key === 'notif.on' && val && HK.notifPermission() !== 'granted') {
        HK.askNotif(function (perm) {
          if (perm === 'granted') { HK.state.notif.on = true; HK.save(); HK.toast('التنبيه اتفعّل ✓'); }
          else HK.toast('لازم تسمح بالإشعارات من إعدادات المتصفح');
          rerender();
        });
        return;
      }
      if (key === 'music.on') HK.musicToggle(val);
      if (key.indexOf('.') > 0) {
        var parts = key.split('.');
        HK.state[parts[0]] = HK.state[parts[0]] || {};
        HK.state[parts[0]][parts[1]] = val;
      } else {
        HK.state[key] = val;
      }
      HK.save(); rerender(); return;
    }

    if ((b = e.target.closest('[data-ntime]'))) {
      sheetOpen('<div class="stitle">وقت التذكير اليومي</div>' +
        '<div class="stext">هنبعتلك تنبيه واحد في اليوم بالوقت ده.</div>' +
        '<div style="padding:6px 0 2px"><input type="time" id="ntime3" value="' + E(HK.state.notif.time || '19:00') + '"></div>' +
        '<div class="acts"><button class="btn primary block" data-sheet-close="1">حفظ</button></div>');
      var ti = document.getElementById('ntime3');
      if (ti) ti.addEventListener('change', function () {
        HK.state.notif.time = ti.value || '19:00'; HK.save();
        HK.toast('اتسجل الوقت: ' + HK.state.notif.time);
      });
      return;
    }

    if ((b = e.target.closest('[data-lang]'))) {
      HK.setLang(b.getAttribute('data-lang')); HK.save(); rerender(); return;
    }

    if ((b = e.target.closest('[data-goalpick]'))) {
      var goal = HK.state.goalMin || 5;
      sheetOpen('<div class="stitle">الهدف اليومي</div><div class="stext">اختار عدد الدقايق اللي تحب تقرأها كل يوم.</div>' +
        '<div class="seg big" style="margin:6px 0 4px">' + [5, 10, 15, 20].map(function (n) {
          return '<button data-gset="' + n + '" class="' + (goal === n ? 'on' : '') + '">' + n + '</button>';
        }).join('') + '</div>');
      return;
    }
    if ((b = e.target.closest('[data-gset]'))) {
      HK.state.goalMin = parseInt(b.getAttribute('data-gset'), 10);
      HK.save(); sheetClose(); rerender(); return;
    }

    if ((b = e.target.closest('[data-mact]'))) {
      var m = b.getAttribute('data-mact');
      if (m === 'share') share();
      else if (m === 'about') textSheet('about');
      else if (m === 'guide') textSheet('guide');
      else if (m === 'suggest') textSheet('suggest');
      else if (m === 'rate') HK.toast('لو عاجبك التطبيق، ابعتلنا رأيك على الواتس — بنقراه بنفسنا');
      else if (m === 'soon') HK.toast('الامتحانات لسه بتتجهز — هنعلن لما تبقى جاهزة بأسعار ومواعيد موثقة');
      return;
    }

    if ((b = e.target.closest('[data-share]'))) { share(); return; }

    if ((b = e.target.closest('[data-reset]'))) {
      if (confirm('متأكد؟ ده هيمسح كلماتك وقرايتك ونتايج الاختبار.')) {
        HK.reset();
        V._learn.open = null; V._words.exp = ''; V._words.add = false;
        HK.toast('مسحنا كل حاجة');
        rerender();
      }
      return;
    }
  });

  /* ---------- typing ---------- */
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el && el.id === 'wq') {
      V._words.q = el.value.trim();
      rerender();
      refocus();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.target && e.target.id === 'awar' && e.key === 'Enter') {
      var btn = document.querySelector('[data-addsave]');
      if (btn) btn.click();
    }
  });
})();
