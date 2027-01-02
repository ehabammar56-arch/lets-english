import fs from 'fs';
const src = 'data-src/carol300';
const files = fs.readdirSync(src).filter(f => /^ch\d+\.json$/.test(f)).sort((a,b)=>parseInt(a.slice(2))-parseInt(b.slice(2))).map(f => f.replace(/\.json$/,''));
const chs = files.map(f => JSON.parse(fs.readFileSync(`${src}/${f}.json`,'utf8')));
const wc = c => (c.paras || c.lines.map(l => l[0])).reduce((a,p)=>a+p.split(/\s+/).filter(Boolean).length,0);
const totalWords = chs.reduce((a,c)=>a+wc(c),0);
const story = {
  id: 'a2-1', level: 'A2', title: 'ترنيمة عيد الميلاد', titleEn: 'A Christmas Carol', emoji: '', minutes: Math.round(totalWords/137),
  paraLines: true,
  about: 'سكروج راجل بخيل بيكره الكريسماس، وفي ليلة عيد بيزوره شبح شريكه القديم ويقول له إن تلات أرواح هتيجي. الرحلة دي بتوريه ماضيه وحاضره ومستقبله، وبعدها بيتغير للأبد.',
  source: { title: 'A Christmas Carol', author: 'Charles Dickens · إعادة كتابة مبسطة', year: 1843, url: 'https://www.gutenberg.org/ebooks/46', licence: 'Public domain — simplified retelling written for this app' },
  chapters: chs.map(c => ({
    title: c.titleAr || c.title, titleEn: c.titleEn,
    lines: (c.paras ? c.paras.map(p => [p, '']) : c.lines),
    words: c.words,
    quiz: c.quiz || c.questions || []
  }))
};
const trBlocks = chs.map((c,i) => `  window.HK_TR['a2-1:${i}'] = ${JSON.stringify(c.tr, null, 1).replace(/\n/g,'\n  ')};`).join('\n');

const out = `/* Let's English — A Christmas Carol (Charles Dickens, 1843), retold in simple graded English.
   The original is in the public domain (Project Gutenberg #46). This is our own simplified
   retelling: the English text, the Arabic sentence translations, the questions and the
   hard-word glosses are all written for this app. No text is copied from any publisher. */
window.HK_CAROL = ${JSON.stringify(story, null, 1)};

/* sentence translations, one per English sentence, keyed by the exact sentence text */
window.HK_TR = window.HK_TR || {};
(function () {
${trBlocks}
})();

(function () {
  if (!window.HEKAYA_STORIES) return;
  var s = window.HK_CAROL, ids = {};
  ids[s.id] = 1;
  window.HEKAYA_STORIES = [s].concat(window.HEKAYA_STORIES.filter(function (x) { return !ids[x.id]; }));
  var S = window.HEKAYA_SCENES;
  if (S) {
    S['a2-1:cover'] = { p: 'night', els: ['city', 'moon', 'stars', 'p1'] };
    S['a2-1:0'] = [{ p: 'indoor', els: ['desk', 'p1', 'p2'] }, { p: 'night', els: ['city', 'moon', 'p1'] }, { p: 'night', els: ['house', 'stars', 'p1'] }];
    S['a2-1:1'] = [{ p: 'night', els: ['bed', 'candle', 'p1'] }, { p: 'dawn', els: ['window', 'p1'] }, { p: 'warm', els: ['school', 'tree', 'p1'] }];
    S['a2-1:2'] = [{ p: 'warm', els: ['house', 'tree', 'p1'] }, { p: 'indoor', els: ['table', 'candle', 'p1', 'p2'] }, { p: 'indoor', els: ['table', 'p1'] }];
    S['a2-1:3'] = [{ p: 'warm', els: ['city', 'shop', 'p1'] }, { p: 'indoor', els: ['table', 'candle', 'p1', 'p2'] }, { p: 'dusk', els: ['house', 'p1'] }];
    S['a2-1:4'] = [{ p: 'rain', els: ['city', 'p1'] }, { p: 'night', els: ['wall', 'p1'] }, { p: 'night', els: ['house', 'stars', 'p1'] }];
    S['a2-1:5'] = [{ p: 'dawn', els: ['window', 'p1'] }, { p: 'warm', els: ['shop', 'p1'] }, { p: 'day', els: ['city', 'tree', 'p1', 'p2'] }];
  }
})();
`;
fs.writeFileSync('assets/data/carol.js', out);
console.log('written', out.length, 'story words', totalWords, 'minutes', story.minutes);
