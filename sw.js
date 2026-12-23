const CACHE_NAME = 'despensa-fit-v34';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './css/v2-core.css',
  './css/v2-views.css',
  './css/super-modal.css',
  './css/design-system.css',
  './css/mobile.css',
  './img/bg-recetario.webp',
  './img/bg-buscador.webp',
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
  './js/preportada.js',
  './js/icons.js',
  './js/motion-fx.js',
  './js/mida-features.js',
  './js/mida-expansion.js',
  './js/mobile-ux.js',
  './js/mida-utilities.js'
];

// Opcionales: solo se cachean si existen (no rompen la instalación del SW)
const OPTIONAL_ASSETS = [
  './js/mida-mega-pack.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(ASSETS_TO_CACHE);
      await Promise.allSettled(
        OPTIONAL_ASSETS.map(async (url) => {
          const res = await fetch(url);
          if (res.ok) await cache.put(url, res);
        })
      );
    })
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
  if (!event.request.url.startsWith(self.location.origin)) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});