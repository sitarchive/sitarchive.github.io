const CACHE_NAME = 'sit-archive-v10';
const URLS_TO_CACHE = [
  '/',
  '/index.html',
  '/browse.html',
  '/mocks.html',
  '/css/animations.css',
  '/js/data.js?v=12',
  '/js/paper-stats.js?v=3',
  '/js/study-hub.js?v=5',
  '/js/theme.js?v=2',
  '/js/animations.js?v=2'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
          // ignore errors if a file is missing
          return Promise.allSettled(URLS_TO_CACHE.map(url => cache.add(url)));
      })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    Promise.all([
      clients.claim(),
      caches.keys().then(cacheNames =>
        Promise.all(
          cacheNames.map(cacheName => {
            if (cacheName !== CACHE_NAME) {
              return caches.delete(cacheName);
            }
          })
        )
      )
    ])
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  const isHtml = event.request.mode === 'navigate' || (event.request.headers.get('accept') && event.request.headers.get('accept').includes('text/html'));
  const isDynamicDataOrCode = reqUrl.pathname.startsWith('/data/') || reqUrl.pathname.startsWith('/js/') || reqUrl.pathname.startsWith('/css/');

  // Network-First for HTML, JSON study data, and scripts/styles so partial/stale cache never breaks JSON.parse
  if (isHtml || isDynamicDataOrCode) {
    event.respondWith(
      fetch(event.request).then(response => {
        if (response && response.ok && response.status === 200) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseClone);
          });
        }
        return response;
      }).catch(() => {
        return caches.match(event.request);
      })
    );
    return;
  }

  // Cache-first for immutable media/icon assets
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
