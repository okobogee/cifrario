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

async function fetchAndCache(event) {
  const { request } = event;
  const cache = await caches.open(cacheName);
  const network = fetch(request).then(async (response) => {
    if (response.ok) await cache.put(request, response.clone());
    return response;
  });
  // Lets a slow download finish updating the cache after the cached copy was used.
  event.waitUntil(network.catch(() => {}));

  const cached = await cache.match(request, { ignoreSearch: true });
  if (!cached) return network;
  const timeout = new Promise((resolve) => setTimeout(() => resolve(cached), 3000));
  return Promise.race([network.catch(() => cached), timeout]);
}

self.addEventListener('fetch', (event) => {
  if (event.request.method === 'GET') event.respondWith(fetchAndCache(event));
});
