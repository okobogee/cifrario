// Network first, so an online visit always gets the latest version. Only the app's files are cached.
const cacheName = 'cifrario-text';
const files = [
  '.',
  'manifest.webmanifest',
  'favicon.ico',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(files)));
});

async function fetchAndCache(request) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch (failure) {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    throw failure;
  }
}

self.addEventListener('fetch', (event) => {
  if (event.request.method === 'GET') event.respondWith(fetchAndCache(event.request));
});
