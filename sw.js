// Forma offline cache. Bump VERSION whenever you upload new files so phones pick up the update.
const VERSION = 'forma-v2';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'zxing.min.js', 'data/exercises.json', 'data/foods.json',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== 'forma-img').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // Open Food Facts: always live
  if (u.hostname.endsWith('openfoodfacts.org')) return;
  // Exercise pictures: cache after first view
  if (u.hostname === 'raw.githubusercontent.com') {
    e.respondWith(caches.open('forma-img').then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (u.origin !== location.origin) return;
  // App files: serve from cache straight away, refresh the cache in the background
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, {ignoreSearch: true}).then(hit => {
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  })));
});
