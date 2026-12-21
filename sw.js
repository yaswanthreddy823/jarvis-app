const CACHE = 'jarvis-v92';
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

// No push server (declined): notifications are created by the open app only,
// so nothing here can wake JARVIS while it is closed. This handler only
// routes a tap/action on an already-delivered notification.
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const data = event.notification.data || {};
  const kind = data.kind || (data.taskId ? 'task' : '');
  const id = data.id || data.taskId || '';
  const action = event.action === 'done' ? 'done'
    : event.action === 'later' ? 'snooze' : '';
  let url = './';
  if (action && id) {
    url = './#notif-' + action + '=' + kind + ':' + encodeURIComponent(id);
  }
  event.waitUntil((async () => {
    const wins = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    // Prefer a window already showing JARVIS: focus it and hand the action
    // over by message instead of opening a duplicate window.
    for (const win of wins) {
      try {
        const u = new URL(win.url);
        if (u.origin === self.location.origin) {
          if (action && id) {
            win.postMessage({ type: 'jarvis-notif-action', action, kind, id });
          }
          return win.focus();
        }
      } catch (e) { /* fall through to openWindow */ }
    }
    // Cold open: the action rides in the URL hash, which the app reads on
    // load even though the tap arrived before it finished loading.
    return clients.openWindow(url);
  })());
});
