/* Firebase Messaging service worker for browser background notifications. */
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyCIcHKq1P9bwpwToUzJa0pSYLeeZ9pwzLE',
  authDomain: 'taif-77f67.firebaseapp.com',
  projectId: 'taif-77f67',
  storageBucket: 'taif-77f67.firebasestorage.app',
  messagingSenderId: '285704707126',
  appId: '1:285704707126:web:43237c11c7493fdf8acc97',
});

const messaging = firebase.messaging();
messaging.onBackgroundMessage(async (payload) => {
  const notification = payload.notification || {};
  const data = payload.data || {};
  if (data.type === 'app_update' || data.update_version) {
    await storeUpdateNotice({
      ...data,
      version: data.version || data.update_version,
      id: data.id || payload.messageId || `update-${data.version || data.update_version}`,
      received_at: new Date().toISOString(),
      title: data.title || notification.title || 'تحديث جديد لمصروفاتي',
      body: data.body || notification.body || 'يتوفر تحديث جديد للتطبيق.',
    });
  }
  self.registration.showNotification(notification.title || 'مصروفاتي', {
    body: notification.body || 'لديك إشعار جديد',
    icon: '/icons/Icon-192.png',
    data,
  });
});

function storeUpdateNotice(notice) {
  return new Promise((resolve) => {
    const request = indexedDB.open('masroufati-updates', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('notices', { keyPath: 'id' });
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction('notices', 'readwrite');
      tx.objectStore('notices').put(notice);
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { db.close(); resolve(); };
    };
    request.onerror = () => resolve();
  });
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = event.notification.data?.url || self.registration.scope;
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windows) => {
    const existing = windows.find((client) => 'focus' in client);
    return existing ? existing.focus() : clients.openWindow(target);
  }));
});
