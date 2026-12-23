// İnternet kesilse de ekranın açılabilmesi için sayfayı tablette saklar. Fiyatlar burada saklanmaz.
const DEPO = 'kuban-1', DOSYA = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(DEPO).then(d => d.addAll(DOSYA))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin) ||/(veri|surum)\.json/.test(e.request.url)) return;
  e.respondWith(fetch(e.request).then(y => {
    if (y.ok) { const k = y.clone(); e.waitUntil(caches.open(DEPO).then(d => d.put(e.request, k))); }
    return y;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
