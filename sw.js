// Tafaal · Team Tasks: shows a notice on the phone and opens the right place when it is pressed. Upload beside index.html.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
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
