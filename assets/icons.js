/* Let's English — line icons (no emoji in the interface) */
(function () {
  'use strict';
  var P = {
    home: '<path d="M4 11.2 12 4l8 7.2V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
    book: '<path d="M5 4.5h9a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path d="M17 7.5h2v12.5h-2"/>',
    bookmark: '<path d="M7 4h10v16l-5-3.6L7 20z"/>',
    chart: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 19v-6"/><path d="M12.5 19V8"/><path d="M17 19v-9"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
    play: '<path d="M8 5.5v13l11-6.5z"/>',
    stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="2"/>',
    mic: '<rect x="9" y="3.5" width="6" height="10" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3"/>',
    sound: '<path d="M4 9.5h3.5L13 5v14l-5.5-4.5H4z"/><path d="M16.5 9a4.5 4.5 0 0 1 0 6"/>',
    music: '<circle cx="7" cy="17" r="2.5"/><circle cx="17.5" cy="15" r="2.5"/><path d="M9.5 17V7l10-2v10"/>',
    mute: '<path d="M4 9.5h3.5L13 5v14l-5.5-4.5H4z"/><path d="M16.5 10l4 4M20.5 10l-4 4"/>',
    save: '<path d="M6 4h12v16l-6-4-6 4z"/>',
    trash: '<path d="M5 7h14"/><path d="M9 7V4.5h6V7"/><path d="M7 7l1 13h8l1-13"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    flame: '<path d="M12 3.5c3 4 5 6 5 9a5 5 0 0 1-10 0c0-1.6.7-3 2-4.6.3 1.4 1 2.2 2 2.6-.4-2.4 0-4.6 1-7z"/>',
    eye: '<path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    spark: '<path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"/>',
    cards: '<rect x="4" y="7" width="11" height="14" rx="2"/><path d="M8 4.5h9a2 2 0 0 1 2 2V17"/>',
    user: '<circle cx="12" cy="8.5" r="3.7"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 14.5a7.6 7.6 0 0 0 0-5l1.6-1.4-2-3.4-2 .8a7.6 7.6 0 0 0-4.3-2.5L12.3 1h-4l-.4 2a7.6 7.6 0 0 0-4.3 2.5l-2-.8-2 3.4L4.6 9.5a7.6 7.6 0 0 0 0 5l-1.6 1.4 2 3.4 2-.8a7.6 7.6 0 0 0 4.3 2.5l.4 2h4l.4-2a7.6 7.6 0 0 0 4.3-2.5l2 .8 2-3.4z"/>',
    star: '<path d="M12 4l2.5 5.2 5.5.8-4 3.9 1 5.6-5-2.8-5 2.8 1-5.6-4-3.9 5.5-.8z"/>',
    abc: '<path d="M3 17V9.5h3.2a2.4 2.4 0 0 1 0 4.8H3"/><path d="M3 14.3h3.4"/><path d="M10.5 17V9.5h2.6a2.2 2.2 0 0 1 0 4.4h-2.6"/><path d="M10.5 13.9h2.9a2.2 2.2 0 0 1 0 3.1h-2.9"/><path d="M21 13.6a2.6 2.6 0 1 0 0 2.4"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 1.8"/>',
    bell: '<path d="M6.5 10a5.5 5.5 0 0 1 11 0c0 4 1.5 5.5 1.5 5.5H5S6.5 14 6.5 10z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
    share: '<path d="M12 4v11"/><path d="M8.5 7.5 12 4l3.5 3.5"/><path d="M5 13v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><circle cx="12" cy="8" r=".9" fill="currentColor" stroke="none"/>',
    dots: '<circle cx="6" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
    bolt: '<path d="M13 3 6 13h5l-1 8 7-10h-5z"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    arrow: '<path d="M5 12h13"/><path d="M13 6.5 18.5 12 13 17.5"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4.5V10h-5.4"/>'
  };
  window.HKico = function (name, size) {
    var d = P[name] || P.spark;
    var s = size || 20;
    return '<svg class="ico" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  };
})();
