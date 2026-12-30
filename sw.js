// AirDock offline mode
const CACHE = 'airdock-offline';
const LIBS = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'unpkg.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  const own = url.origin === location.origin, lib = LIBS.includes(url.hostname);
  if (req.method !== 'GET' || !(own || lib)) return; // live data always comes from the internet
  e.respondWith((async () => {
    if (!(await caches.has(CACHE))) return fetch(req);
    const cache = await caches.open(CACHE);
    const saved = await cache.match(req, { ignoreSearch: own, ignoreVary: true });
    if (lib && saved) return saved;
    try {
      const res = await fetch(req, own ? { signal: AbortSignal.timeout?.(5000) } : undefined);
      if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
      return res;
    } catch (err) {
      if (saved) return saved;
      throw err;
    }
  })());
});
