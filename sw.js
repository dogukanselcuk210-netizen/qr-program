self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow('/qr-program/index.html'));
});

self.addEventListener('message', e => {
  if (!e.data || e.data.type !== 'SCHEDULE_NOTIFICATIONS') return;
  e.data.schedule.forEach(item => {
    const delay = item.timestamp - Date.now();
    if (delay > 0) {
      setTimeout(() => {
        self.registration.showNotification('📱 QR Okutma Zamanı!', {
          body: item.name + ' — şimdi okut!',
          icon: '/qr-program/icon-192.png',
          vibrate: [300, 100, 300, 100, 300],
          requireInteraction: true,
          tag: 'qr-' + item.timestamp + '-' + item.name
        });
      }, delay);
    }
  });
});
