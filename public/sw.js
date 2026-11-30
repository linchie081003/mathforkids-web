/* Service worker Hitung Bersama: membuat aplikasi bisa dipasang dan tetap terbuka saat sinyal lemah.
   Strategi "jaringan dulu": selalu ambil versi terbaru; cache hanya cadangan saat offline.
   Panggilan API (/api) dan alamat lain tidak disimpan. */
const CACHE = 'hb-v1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api')) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then(hit => hit || caches.match('/')))
  );
});
