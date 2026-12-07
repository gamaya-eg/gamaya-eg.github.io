const CACHE = 'gamaya-v13';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './icon-maskable.svg'
];

/* Firebase Cloud Messaging (background push) — app keeps working offline if this fails */
try {
  importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
  importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');
  firebase.initializeApp({
    apiKey: 'AIzaSyDFzN6jqAhdkFaNN4onKE68k9mH8Q25XbU',
    projectId: 'hekayet-hobna',
    messagingSenderId: '1007878352752',
    appId: '1:1007878352752:web:2897c98e12fd25281369b5'
  });
  const messaging = firebase.messaging();
  messaging.onBackgroundMessage(payload => {
    const d = (payload && payload.data) || {};
    return self.registration.showNotification(d.title || '🪙 الجمعية', {
      body: d.body || '',
      tag: d.tag || 'gamaya',
      icon: './icon-maskable.svg',
      badge: './icon-maskable.svg',
      dir: 'rtl',
      lang: 'ar',
      data: { link: d.link || './' }
    });
  });
} catch (e) {}

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const link = (e.notification.data && e.notification.data.link) || './';
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
      for (const c of cs) {
        if (c.url.indexOf(self.location.origin) === 0 && 'focus' in c) return c.focus();
      }
      return clients.openWindow(link);
    })
  );
});

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Live data and auth must always hit the network
  if (e.request.url.indexOf('googleapis.com') !== -1) return;
  e.respondWith(
    caches.match(e.request).then(hit => {
      if (hit) return hit;
      return fetch(e.request).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      }).catch(() => {
        // Share links (?p=..&a=..) fall back to the cached app when offline
        if (e.request.mode === 'navigate') return caches.match('./index.html');
        return undefined;
      });
    })
  );
});
  const link = (e.notification.data && e.notification.data.link) || './';
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
      for (const c of cs) {
        if (c.url.indexOf(self.location.origin) === 0 && 'focus' in c) return c.focus();
      }
      return clients.openWindow(link);
    })
  );
});

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Live data and auth must always hit the network
  if (e.request.url.indexOf('googleapis.com') !== -1) return;
  e.respondWith(
    caches.match(e.request).then(hit => {
      if (hit) return hit;
      return fetch(e.request).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      }).catch(() => {
        // Share links (?p=..&a=..) fall back to the cached app when offline
        if (e.request.mode === 'navigate') return caches.match('./index.html');
        return undefined;
      });
    })
  );
});
