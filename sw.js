/* Caches the game after the first online open so Kindle can reload it in airplane mode. */
/* The origin is shared with other pages, so only caches with this prefix are ours. */
var PREFIX = 'kindle-sudoku-';
var CACHE = PREFIX + 'v12';

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(['./', './index.html']);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      var pending = [];
      var i;
      for (i = 0; i < keys.length; i++) {
        if (keys[i].indexOf(PREFIX) === 0 && keys[i] !== CACHE) pending.push(caches.delete(keys[i]));
      }
      return Promise.all(pending);
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  event.respondWith(
    fetch(request).then(function (response) {
      var copy = response.clone();
      caches.open(CACHE).then(function (cache) {
        cache.put(request, copy);
      });
      return response;
    })['catch'](function () {
      return caches.open(CACHE).then(function (cache) {
        return cache.match(request).then(function (cached) {
          return cached || cache.match('./index.html');
        });
      });
    })
  );
});
