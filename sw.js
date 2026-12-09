const CACHE_NAME = 'gameplan-shell-v3';
const APP_SHELL_FILES = [
  './',
  './index.html',
  './app.js',
  './firebase-sync.js',
  './manifest.webmanifest',
  './icon.svg',
  './pwa-192x192.png',
  './pwa-512x512.png',
  './pwa-maskable-512x512.png',
  './apple-touch-icon.png',
];

function getScopeUrls() {
  const base = self.registration?.scope || self.location.origin + '/';
  return APP_SHELL_FILES.map((file) => new URL(file, base).pathname);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(getScopeUrls())).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never serve stale Firebase config or live Express API routes
  if (
    url.pathname.endsWith('/firebase-applet-config.json') ||
    (url.pathname.includes('/api/') && !url.pathname.endsWith('.json'))
  ) {
    return;
  }

  // Network-first for app shell, navigation, and static JSON snapshots
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(req);
        if (cached) return cached;
        if (req.mode === 'navigate') {
          const fallbackPath = new URL('./index.html', self.registration?.scope || self.location.origin + '/').pathname;
          return caches.match(fallbackPath);
        }
        throw new Error('Offline and not cached');
      })
  );
});
