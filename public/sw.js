const CACHE_NAME = 'inaka-static-v1';

const PRECACHE_URLS = [
  '/assets/inaka-logo.svg'
];

const CACHEABLE_HOSTS = [
  'unpkg.com',
  'www.gstatic.com'
];

function isCacheableRequest(req) {
  if (req.method !== 'GET') return false;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    return (
      url.pathname.startsWith('/assets/aistudio/defender.glb') ||
      url.pathname.startsWith('/assets/inaka-logo.svg')
    );
  }
  if (CACHEABLE_HOSTS.includes(url.hostname)) {
    return (
      url.pathname.includes('/three@0.170.0/') ||
      url.pathname.includes('/draco/versioned/decoders/1.5.7/')
    );
  }
  return false;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME && key.startsWith('inaka-static-')) {
            return caches.delete(key);
          }
          return null;
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (!isCacheableRequest(request)) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      } catch (err) {
        if (cached) return cached;
        throw err;
      }
    })
  );
});
