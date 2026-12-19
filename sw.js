const CACHE = 'jarvis-v64';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon.svg'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  // Network-first so app updates arrive immediately; cache is offline fallback.
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});

// Ready for Web Push: when a push server is connected, notifications
// arrive here even when the app is closed.
self.addEventListener('push', event => {
  let data = { title: 'JARVIS', body: 'You have an update.' };
  try { data = { ...data, ...event.data.json() }; } catch (e) {}
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: 'icon.svg',
      badge: 'icon.svg'
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const id = event.notification.data && event.notification.data.taskId;
  let url = './';
  if (id && event.action === 'done') url = './#task-done=' + encodeURIComponent(id);
  if (id && event.action === 'later') url = './#task-snooze=' + encodeURIComponent(id);
  event.waitUntil(clients.openWindow(url));
});
