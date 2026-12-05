const CACHE_NAME = 'ufar-calc-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './average.js',
  './weighted.js',
  './final-needed.js',
  './status.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});const CACHE_NAME = 'ufar-calc-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './average.js',
  './weighted.js',
  './final-needed.js',
  './status.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
