/* Service worker for Adults around Bexhill: caches the page, manifest,
   icons and photos so the installed app opens offline after the first
   visit. Bump CACHE below whenever index.html changes, so the next
   visit picks up the new version. */
const CACHE = 'bexhill-adults-v11';
const ASSETS = [
  '/bex-adults/',
  '/bex-adults/index.html',
  '/bex-adults/manifest.webmanifest',
  '/bex-adults/sw.js',
  '/bex-adults/images/icon-192.png',
  '/bex-adults/images/icon-512.png',
  '/bex-adults/images/icon-maskable-512.png',
  '/bex-adults/images/apple-touch-icon.png',
  '/bex-adults/images/book-club.webp',
  '/bex-adults/images/ceramics.webp',
  '/bex-adults/images/choral.webp',
  '/bex-adults/images/common-room.webp',
  '/bex-adults/images/craft-coffee.webp',
  '/bex-adults/images/hastings-runners.webp'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(ASSETS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  var url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  /* Page navigations: try the network first so updates arrive, fall back
     to the cached page when offline. */
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).then(function (response) {
        var copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
        return response;
      }).catch(function () { return caches.match('/bex-adults/index.html'); })
    );
    return;
  }

  /* Everything else: serve from cache first, refresh from the network. */
  event.respondWith(
    caches.match(event.request).then(function (hit) {
      var network = fetch(event.request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
        }
        return response;
      }).catch(function () { return hit; });
      return hit || network;
    })
  );
});
