/*
 * Point of Sale: offline helper.
 * Keeps a copy of the app page on the device so it opens without internet.
 * Every time the app opens with internet, the copy is refreshed in the background,
 * so a new version you upload to GitHub reaches every device on its next opening.
 * Sales never pass through here: they go straight to the shop's Apps Script.
 */
const CACHE = 'pos-app-v1';
const FONTS = 'pos-fonts-v1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== FONTS).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: keep a copy once downloaded
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone());
      return res;
    }).catch(() => new Response('', { status: 504 })))));
    return;
  }
  if (url.origin !== self.location.origin) return;

  // The app's own files: open the saved copy at once, refresh it in the background
  const isPage = req.mode === 'navigate';
  const key = isPage ? './index.html' : req;
  e.respondWith(caches.open(CACHE).then((c) => c.match(key, { ignoreSearch: isPage }).then((hit) => {
    const fresh = fetch(isPage ? './index.html' : req.url, { cache: 'no-cache' }).then((res) => {
      if (res && res.ok) c.put(key, res.clone());
      return res;
    });
    if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
    return fresh.catch(() => c.match('./index.html'));
  })));
});
