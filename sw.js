const CACHE_NAME = 'cet4-sprint-v1';

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Skip Range requests (browser <audio> partial seeks) so 206 streaming stays native & rock-solid;
  // full asset & JS/CSS/font requests get instant Cache-First (<10ms offline load).
  if (req.headers.has('range')) return;

  const isHashedAsset = url.pathname.includes('/assets/');
  const isStaticMedia = url.pathname.includes('/audio/');

  if (isHashedAsset || isStaticMedia) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const fresh = await fetch(req);
        if (fresh && fresh.status === 200) {
          cache.put(req, fresh.clone());
        }
        return fresh;
      })
    );
    return;
  }

  // HTML navigation: Network-First with instant offline cache fallback
  if (req.mode === 'navigate') {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        try {
          const fresh = await fetch(req);
          if (fresh && fresh.status === 200) {
            cache.put(req, fresh.clone());
          }
          return fresh;
        } catch {
          const cached = await cache.match(req);
          if (cached) return cached;
          throw new Error('Offline and no cached shell available');
        }
      })
    );
  }
});
