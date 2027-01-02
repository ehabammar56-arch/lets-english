/* Let's English — service worker: network-first for the shell, cache for assets */
const CACHE = 'lets-english-v79';
const FILES = [
  './', './index.html', './manifest.webmanifest', './assets/styles.css', './assets/screens.css',
  './assets/icons.js', './assets/art.js', './assets/audio.js', './assets/app.js',
  './assets/views.js', './assets/views2.js', './assets/views3.js', './assets/views4.js', './assets/player.js', './assets/main.js',
  './assets/data/dict.js', './assets/data/dict2.js', './assets/data/dict3.js', './assets/data/domains.js',
  './assets/data/classics.js', './assets/data/carol.js', './assets/data/aesop2.js', './assets/data/baldwin.js', './assets/data/prince.js', './assets/data/island.js', './assets/data/alice.js', './assets/data/world.js', './assets/data/centre.js', './assets/data/prince2.js', './assets/data/dict9.js', './assets/data/dict8.js', './assets/data/dict6.js', './assets/data/dict7.js', './assets/data/dict4.js', './assets/data/dict5.js', './assets/data/tr.js', './assets/data/real.js', './assets/data/grammar.js', './assets/data/scenes.js', './assets/data/test.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './assets/fonts/amiri-400.ttf', './assets/fonts/amiri-700.ttf'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;
  const isShell = req.mode === 'navigate' || /\/index\.html$/.test(req.url) || req.url.endsWith('/hekaya/');
  if (isShell) {
    // network-first: the app shell is never stale
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      return res;
    }))
  );
});
