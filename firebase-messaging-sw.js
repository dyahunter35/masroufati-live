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
messaging.onBackgroundMessage((payload) => {
  const notification = payload.notification || {};
  self.registration.showNotification(notification.title || 'مصروفاتي', {
    body: notification.body || 'لديك إشعار جديد',
    icon: '/icons/Icon-192.png',
    data: payload.data || {},
  });
});
