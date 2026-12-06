/* Bridge for Flutter web: read update notices saved by the FCM service worker. */
(function () {
  window.masroufatiReadUpdateNotice = async function () {
    try {
      var request = indexedDB.open('masroufati-updates', 1);
      return await new Promise(function (resolve) {
        request.onupgradeneeded = function () {
          request.result.createObjectStore('notices', { keyPath: 'id' });
        };
        request.onsuccess = function () {
          var db = request.result;
          var tx = db.transaction('notices', 'readonly');
          var getAll = tx.objectStore('notices').getAll();
          getAll.onsuccess = function () {
            var notices = getAll.result || [];
            notices.sort(function (a, b) { return String(b.received_at || '').localeCompare(String(a.received_at || '')); });
            db.close();
            resolve(notices[0] ? JSON.stringify(notices[0]) : null);
          };
          getAll.onerror = function () { db.close(); resolve(null); };
        };
        request.onerror = function () { resolve(null); };
      });
    } catch (_) {
      return null;
    }
  };
})();
