/* ==========================================================================
   DESPENSA FIT - MICRO-ARCHIVO: CARGADOR AUTOMÁTICO DE FOTOS (100% COMIDA)
   Usa exclusivamente TheMealDB para evitar documentos o imágenes no culinarias.
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_CACHE_OLD = 'despensa_fit_recetas_fotos_auto_v1';
  const STORAGE_CACHE_FOTOS = 'despensa_fit_recetas_fotos_auto_v2';

  // Búsquedas exactas en TheMealDB + categoría de respaldo (siempre comida real)
  const MAPA_FOTOS = {
    'pollo-limon-airfryer-brocoli': { q: 'Lemon Chicken', cat: 'Chicken' },
    'merluza-microondas-espinacas': { q: 'Baked salmon', cat: 'Seafood' },
    'revuelto-claras-gambas-espinacas': { q: 'Prawn', cat: 'Seafood' },
    'ensalada-templada-lentejas-atun-feta': { q: 'Mediterranean Pasta Salad', cat: 'Seafood' },
    'sandwich-integral-pavo-aguacate-huevo': { q: 'Egg', cat: 'Breakfast' },
    'tofu-crujiente-airfryer-verduras': { q: 'Tofu', cat: 'Vegetarian' },
    'wrap-lechuga-pollo-yogur': { q: 'Chicken', cat: 'Chicken' },
    'bol-cottage-manzana-canela': { q: 'Apple', cat: 'Dessert' },
    'pasta-pollo-cremosa-queso-champis': { q: 'Chicken Alfredo', cat: 'Pasta' },
    'boniato-asado-ternera-aguacate': { q: 'Beef', cat: 'Beef' },
    'batido-hipercalorico-avena-platano-cacahuete': { q: 'Banana', cat: 'Breakfast' },
    'arroz-gambas-huevo-soja': { q: 'Fried Rice', cat: 'Seafood' },
    'tostadas-jamon-serrano-aguacate-huevos': { q: 'Breakfast Potatoes', cat: 'Breakfast' },
    'quinoa-salmon-aguacate-edamame': { q: 'Salmon Avocado Salad', cat: 'Seafood' },
    'tortilla-patata-express-micro-sarten': { q: 'Spanish Tortilla', cat: 'Breakfast' },
    'porridge-avena-cacao-cacahuete': { q: 'Oatmeal', cat: 'Breakfast' },
    'mugcake-chocolate-proteico': { q: 'Chocolate Cake', cat: 'Dessert' },
    'nachos-fit-carne-queso-aguacate': { q: 'Chilli', cat: 'Beef' },
    'panini-integral-atun-mozzarella': { q: 'Tuna', cat: 'Seafood' },
    'patatas-gajo-especiadas-airfryer': { q: 'Potato', cat: 'Side' },
    'manzana-asada-crujiente-avena': { q: 'Apple Crumble', cat: 'Dessert' },
    'helado-expres-platano-cacao': { q: 'Chocolate', cat: 'Dessert' },
    'quesadilla-pavo-queso-champis': { q: 'Fajita', cat: 'Chicken' },
    'tostada-francesa-proteica-fresas': { q: 'French Toast', cat: 'Breakfast' }
  };

  function esImagenPlaceholder(src) {
    return !src || String(src).startsWith('data:image/svg+xml');
  }

  function leerCache() {
    try {
      localStorage.removeItem(STORAGE_CACHE_OLD); // Borra la caché vieja con fotos de Wikimedia
      return JSON.parse(localStorage.getItem(STORAGE_CACHE_FOTOS) || '{}');
    } catch {
      return {};
    }
  }

  function guardarCache(cache) {
    try {
      localStorage.setItem(STORAGE_CACHE_FOTOS, JSON.stringify(cache));
    } catch (e) {
      console.warn('No se pudo guardar caché de fotos:', e);
    }
  }

  async function buscarPorNombreTheMealDB(query) {
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`);
      if (!res.ok) return '';
      const data = await res.json();
      return data?.meals?.[0]?.strMealThumb || '';
    } catch {
      return '';
    }
  }

  async function buscarPorCategoriaTheMealDB(categoria, semillaIdx) {
    try {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(categoria)}`);
      if (!res.ok) return '';
      const data = await res.json();
      const meals = Array.isArray(data?.meals) ? data.meals : [];
      if (meals.length === 0) return '';
      return meals[semillaIdx % meals.length]?.strMealThumb || '';
    } catch {
      return '';
    }
  }

  function aplicarFotoEnDOM(receta, urlFoto) {
    receta.imagen = urlFoto;

    document.querySelectorAll('#contenedor-resultados-recetas .recipe-card').forEach((card) => {
      const titleEl = card.querySelector('.recipe-card__title, h3, h4');
      if (!titleEl) return;
      if (normalizarTexto(titleEl.textContent) !== normalizarTexto(receta.titulo)) return;
      const img = card.querySelector('img');
      if (img && esImagenPlaceholder(img.getAttribute('src'))) {
        img.src = urlFoto;
        img.alt = receta.titulo;
      }
    });

    const detTitulo = document.getElementById('detalle-titulo');
    const detImg = document.getElementById('detalle-imagen');
    if (
      detTitulo &&
      detImg &&
      normalizarTexto(detTitulo.textContent) === normalizarTexto(receta.titulo) &&
      esImagenPlaceholder(detImg.getAttribute('src'))
    ) {
      detImg.src = urlFoto;
      detImg.alt = receta.titulo;
    }
  }

  async function cargarFotosPendientes() {
    if (typeof CATALOGO_RECETAS === 'undefined') return;
    const cache = leerCache();
    const pendientes = CATALOGO_RECETAS.filter((r) => esImagenPlaceholder(r.imagen));

    const porConsultar = [];
    pendientes.forEach((receta, idx) => {
      if (cache[receta.id]) {
        aplicarFotoEnDOM(receta, cache[receta.id]);
      } else {
        porConsultar.push({ receta, idx });
      }
    });

    let cambios = false;
    for (let i = 0; i < porConsultar.length; i += 3) {
      const lote = porConsultar.slice(i, i + 3);
      await Promise.all(
        lote.map(async ({ receta, idx }) => {
          const cfg = MAPA_FOTOS[receta.id] || { q: receta.titulo, cat: 'Chicken' };
          let url = await buscarPorNombreTheMealDB(cfg.q);
          if (!url) url = await buscarPorCategoriaTheMealDB(cfg.cat, idx * 3 + 1);
          if (url) {
            cache[receta.id] = url;
            cambios = true;
            aplicarFotoEnDOM(receta, url);
          }
        })
      );
      if (cambios) {
        guardarCache(cache);
        cambios = false;
      }
    }
  }

  function refrescarDesdeMemoria() {
    if (typeof CATALOGO_RECETAS === 'undefined') return;
    const cache = leerCache();
    CATALOGO_RECETAS.forEach((r) => {
      if (cache[r.id] && esImagenPlaceholder(r.imagen)) {
        aplicarFotoEnDOM(r, cache[r.id]);
      }
    });
  }

  function init() {
    cargarFotosPendientes();
    const resCont = document.getElementById('contenedor-resultados-recetas');
    if (resCont) {
      const obs = new MutationObserver(() => refrescarDesdeMemoria());
      obs.observe(resCont, { childList: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();