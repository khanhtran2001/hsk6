// Keeps a copy of the app on the phone so it opens without internet.
// When online, the newest version is used.
const CACHE = 'hsk6-app-v1';
const FILES = ["./", "index.html", "fsrs.js", "hanzi-writer.min.js", "words.json", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png"].concat(Array.from({ length: 48 }, (_, i) => `strokes/${i}.json`));
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('hsk6-app-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(e.request, { ignoreSearch: true });
    const online = fetch(e.request, { cache: 'no-cache' }).then(r => {
      if (r.ok) cache.put(e.request, r.clone());
      return r;
    });
    if (!saved) return online;
    // On a slow connection, use the saved copy after 3 seconds.
    const slow = new Promise(done => setTimeout(() => done(saved), 3000));
    return Promise.race([online.catch(() => saved), slow]);
  })());
});
