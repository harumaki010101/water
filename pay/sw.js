self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('paymentrequest', (event) => {
  event.respondWith(
    new Promise((resolve, reject) => {
      const methodData = event.methodData && event.methodData[0];
      const targetUrl = (methodData && methodData.data && methodData.data.url)
        ? methodData.data.url
        : `${self.location.origin}/viewer.html?url=https://example.com&scale=0`;

      event.openWindow(targetUrl).then((windowClient) => {
        if (!windowClient) {
          reject(new Error('ウィンドウを開けませんでした'));
        }
      }).catch((err) => {
        reject(err);
      });
    })
  );
});
