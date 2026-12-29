const CACHE = 'ekg-v1';
const FILES = ['./', './index.html', './manifest.json', './font-latin.woff2', './font-ext.woff2', './icon-180.png', './icon-192.png', './icon-512.png', './icon-maskable.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ekg-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Netz zuerst, nach 4 s ohne Antwort (Klinik-WLAN) oder offline die Fassung aus dem Cache.
self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  const page = q.mode === 'navigate';
  const net = (page ? fetch(q.url, { cache: 'no-cache' }) : fetch(q)).then(async r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(q, copy)).catch(() => {}); }
    return r;
  });
  const old = () => caches.match(q).then(r => r || (page ? caches.match('./index.html') : undefined));
  e.waitUntil(net.catch(() => {}));
  e.respondWith(Promise.race([net, new Promise(f => setTimeout(f, 4000))]).catch(() => {}).then(async r => r || await old() || net));
});
