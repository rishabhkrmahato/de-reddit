// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Rishabh Kumar Mahato (rishabhkrm) | https://github.com/rishabhkrmahato/de-reddit
const CACHE_NAME = 'de-reddit-v5.5';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './quick-nuke.js',
  './icons/favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('de-reddit-') && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for page navigations so GitHub Pages updates apply immediately when online
  if (event.request.mode === 'navigate') {
    let cacheWrite = Promise.resolve();
    const responsePromise = fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          cacheWrite = caches.open(CACHE_NAME)
            .then((cache) => cache.put('./index.html', copy))
            .catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.open(CACHE_NAME)
          .then((c) => c.match('./index.html', { ignoreSearch: true }))
          .then((cached) => cached || Response.error())
      );

    event.respondWith(responsePromise);
    event.waitUntil(responsePromise.then(() => cacheWrite));
    return;
  }

  // Stale-while-revalidate for static assets
  const networkFetch = fetch(event.request)
    .then((res) => {
      if (res && res.status === 200 && res.type === 'basic') {
        const copy = res.clone();
        return caches.open(CACHE_NAME)
          .then((cache) => cache.put(event.request, copy))
          .catch(() => {})
          .then(() => res);
      }
      return res;
    })
    .catch(() => null);

  event.waitUntil(networkFetch);
  event.respondWith(
    caches.open(CACHE_NAME)
      .then((c) => c.match(event.request, { ignoreSearch: true }))
      .then((cached) => {
        if (cached) return cached;
        return networkFetch.then((res) => res || Response.error());
      })
  );
});
