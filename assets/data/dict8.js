/* Let's English — dictionary additions: The Prince and the Pauper (a1-2) */
window.HEKAYA_DICT = window.HEKAYA_DICT || {};
(function () {
  var add = {
 "apart": "يفرّق بين",
 "canty": "كانتـي (اسم العيلة)",
 "hendon": "هيندون (اسم)",
 "ladies": "ستات / سيدات",
 "miles": "مايلز (اسم)",
 "offal": "أوفال (اسم حي)"
};
  Object.keys(add).forEach(function (k) { if (!window.HEKAYA_DICT[k]) window.HEKAYA_DICT[k] = add[k]; });
})();
