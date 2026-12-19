const CACHE_NAME = 'despensa-fit-v10';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './css/v2-core.css',
  './css/v2-views.css',
  './css/super-modal.css',
  './js/data-ingredientes.js',
  './js/recetas-deficit.js',
  './js/recetas-calorico.js',
  './js/recetas-capricho.js',
  './js/recetas-compactas.js',
  './js/data-recetas.js',
  './js/super-mercadona.js',
  './js/super-lidl.js',
  './js/super-dia.js',
  './js/super-carrefour.js',
  './js/super-spar.js',
  './js/super-alcampo.js',
  './js/super-compacto.js',
  './js/data-supermercados.js',
  './js/app.js',
  './js/app-recetas-extra.js',
  './js/recetas-fotos.js',
  './js/app-super.js',
  './js/super-modal.js',
  './js/preportada.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});