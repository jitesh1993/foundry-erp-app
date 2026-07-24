// sw.js
// Minimal service worker — sirf isliye zaroori hai kyunki Chrome/Android ka
// PWA "install" prompt tabhi trigger hota hai jab ek service worker registered
// ho aur usme fetch handler ho. Hum yahan koi offline caching NAHI karte
// (kyunki Foundry ERP ka data hamesha live/fresh chahiye, Google Sheets se),
// isliye har request seedhe network par jaati hai — jaisi normal browsing.

self.addEventListener('install', function (event) {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  event.respondWith(fetch(event.request));
});
