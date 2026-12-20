// Tafaal · Team Tasks: Push notifications + Offline PWA shell caching (Package 2)
const CACHE = 'tafaal-sales-v2';
const SHELL = ['./', './index.html', './sales.js', './sales-field.js', './sales.css', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).catch(() => {})).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});

self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch { /* an empty notice still has to be shown */ }
  e.waitUntil(self.registration.showNotification(d.title || 'Team Tasks', {body: d.body || 'Something new is waiting', icon: 'icon-192.png', badge: 'icon-192.png', tag: d.go || 'news', data: {go: d.go || 'v=bell'}}));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const go = e.notification.data.go;
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(async all => {
    const c = all.find(x => x.url.startsWith(self.registration.scope));
    if (c) { await c.focus(); c.postMessage({go}); } else await self.clients.openWindow(self.registration.scope + '#' + go);
  }));
});
