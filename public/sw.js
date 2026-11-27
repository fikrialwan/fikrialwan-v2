// Service worker: makes the site installable and readable offline after the first visit.
// Bump VERSION to drop old caches after a deploy that changes non-hashed files.
const VERSION = 'v1';
const CACHE = `fikrialwan-${VERSION}`;

// Module scripts are requested with different headers than the install-time fetch, so a server
// that sends Vary would make the cached copy miss. The URL alone identifies these files.
const MATCH = { ignoreVary: true };

// Files with stable names. Hashed build files are discovered from the home page HTML below.
const SHELL = [
  '/',
  '/profile.webp',
  '/sakuga/button.js',
  '/favicon.svg',
  '/favicon-96x96.png',
  '/web-app-manifest-192x192.png',
  '/web-app-manifest-512x512.png',
  '/site.webmanifest',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(SHELL);
      // Cache the CSS and JS the home page references, whatever their hashes are in this build.
      const html = await (await cache.match('/', MATCH)).text();
      const assets = [...new Set(html.match(/\/assets\/[^"'\s)]+/g) || [])];
      await Promise.all(assets.map((url) => cache.add(url).catch(() => undefined)));
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)));
      await self.clients.claim();
    })(),
  );
});

async function networkFirst(request, fallbackUrl) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch (error) {
    const cached = (await cache.match(request, MATCH)) || (fallbackUrl && (await cache.match(fallbackUrl, MATCH)));
    if (cached) return cached;
    throw error;
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request, MATCH);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok || response.type === 'opaque') cache.put(request, response.clone());
  return response;
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request, MATCH);
  const fresh = fetch(request)
    .then((response) => {
      if (response.ok || response.type === 'opaque') cache.put(request, response.clone());
      return response;
    })
    .catch(() => cached);
  return cached || fresh;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  // Pages: fresh when online, the cached home page when not.
  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, '/'));
    return;
  }

  // Google Fonts stylesheets and font files.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Hashed build files never change, so the cached copy is always right.
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Everything else on this site (images, resume, effects script, route data).
  event.respondWith(staleWhileRevalidate(request));
});
