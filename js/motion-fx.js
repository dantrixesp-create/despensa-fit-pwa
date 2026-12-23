/* ==========================================================================
   MIDA — MOTOR v2.1: SPOTLIGHT, CASCADA, COLA DE FOTOS OFF Y DETALLE VIVO
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_FOTOS_PROD = 'despensa_fit_prod_fotos_v1';
  const STORAGE_CACHE_OFF = 'despensa_fit_off_cache_v2';

  const SEL_SPOTLIGHT = '.recipe-card, .super-card, .hub-feature-card, .hub-mode-tile';
  const SEL_STAGGER = '.recipe-card, .super-card, .hub-stat-card, .hub-feature-card, .hub-mode-tile';
  const SEL_RIPPLE = 'button, .btn-primary-vivid, .btn-header-pill, .filter-pill, .super-cat-pill, .hub-mode-tile';

  const colaFotos = [];
  const idsEnCola = new Set();
  let peticionesActivas = 0;
  const MAX_CONCURRENCIA = 2;

  /* ---------- 1. UTILIDADES DE CACHÉ Y PLACEHOLDERS POR CATEGORÍA ---------- */
  function leerJSON(clave) {
    try {
      return JSON.parse(localStorage.getItem(clave) || '{}');
    } catch (e) {
      return {};
    }
  }

  function normalizarClave(txt) {
    return String(txt || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function detectarCategoriaVisual(texto) {
    if (window.SuperModal && typeof window.SuperModal.detectarCategoriaVisual === 'function') {
      return window.SuperModal.detectarCategoriaVisual(texto);
    }
    const t = normalizarClave(texto);
    if (/(yogur|skyr|kefir|queso|leche|lacteo|cuajada|batido|nata|postre)/.test(t)) {
      return { clave: 'lacteo', bg1: '#0284C7', bg2: '#38BDF8', label: 'Lácteo', icon: '<path d="M8 2h8l-1 5h2v13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7h2Z" fill="none" stroke="white" stroke-width="2" stroke-linejoin="round"/>' };
    }
    if (/(pollo|pavo|atun|salmon|caballa|sardina|clara|huevo|carne|jamon|tofu|proteina|lomo|merluza|garbanzo|lenteja)/.test(t)) {
      return { clave: 'proteina', bg1: '#0D9459', bg2: '#2BE092', label: 'Proteína', icon: '<path d="M12 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" fill="none" stroke="white" stroke-width="2" stroke-linejoin="round"/><path d="M2 21c0-3 1.85-5.36 5.08-6" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/>' };
    }
    if (/(aguacate|nuez|nueces|almendra|cacahuete|aceite|semilla|chia|pistacho|crema)/.test(t)) {
      return { clave: 'grasa', bg1: '#B82967', bg2: '#F062A3', label: 'Grasa buena', icon: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" fill="none" stroke="white" stroke-width="2" stroke-linejoin="round"/>' };
    }
    return { clave: 'despensa', bg1: '#EA580C', bg2: '#FF8C42', label: 'Despensa', icon: '<path d="M2 22 16 8" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/><path d="M7 17a3 3 0 1 1 0-4" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/><path d="M11 13a3 3 0 1 1 0-4" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/>' };
  }

  function crearPlaceholderCategoria(titulo) {
    const cat = detectarCategoriaVisual(titulo);
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">' +
        '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="' + cat.bg1 + '"/>' +
          '<stop offset="100%" stop-color="' + cat.bg2 + '"/>' +
        '</linearGradient></defs>' +
        '<rect width="320" height="200" fill="url(#g)" opacity="0.92"/>' +
        '<circle cx="272" cy="36" r="64" fill="#FFFFFF" opacity="0.12"/>' +
        '<circle cx="48" cy="176" r="56" fill="#000000" opacity="0.10"/>' +
        '<g transform="translate(136,58) scale(2)">' + cat.icon + '</g>' +
        '<text x="160" y="148" font-family="Plus Jakarta Sans,Arial,sans-serif" font-weight="700" font-size="14" letter-spacing="1.2" text-anchor="middle" fill="#FFFFFF" opacity="0.92">' + cat.label.toUpperCase() + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  function buscarFotoEnCache(card, fotosCustom, cacheOFF) {
    const id = card.dataset.prodId || card.dataset.id || '';
    if (id) {
      if (fotosCustom[id]) return fotosCustom[id];
      if (cacheOFF[id] && cacheOFF[id].front) return cacheOFF[id].front;
    }

    const titulo = normalizarClave(
      card.querySelector('.super-card__title, .super-card__name, h3, h4')?.textContent || ''
    );
    if (!titulo) return '';

    const lista =
      window.PRODUCTOS_SUPERMERCADO ||
      window.SUPER_PRODUCTOS ||
      window.DATA_SUPERMERCADOS ||
      [];

    if (Array.isArray(lista)) {
      const encontrado = lista.find((p) => {
        const n = normalizarClave(p.nombre);
        return n && (n === titulo || titulo.includes(n) || n.includes(titulo));
      });
      if (encontrado) {
        if (fotosCustom[encontrado.id]) return fotosCustom[encontrado.id];
        if (encontrado.foto) return encontrado.foto;
        if (cacheOFF[encontrado.id] && cacheOFF[encontrado.id].front) {
          return cacheOFF[encontrado.id].front;
        }
      }
    }

    return '';
  }

  /* ---------- 2. COLA AUTOMÁTICA DE FOTOS EN SEGUNDO PLANO (OFF) ---------- */
  function procesarColaFotos() {
    if (peticionesActivas >= MAX_CONCURRENCIA || colaFotos.length === 0) return;
    if (!window.SuperModal || typeof window.SuperModal.buscarFotosOficialesOFF !== 'function') return;

    const tarea = colaFotos.shift();
    if (!tarea || !tarea.id) return;

    peticionesActivas++;
    window.SuperModal.buscarFotosOficialesOFF({ id: tarea.id, nombre: tarea.nombre })
      .then((res) => {
        if (res && res.front) {
          const cards = document.querySelectorAll('.super-card[data-prod-id="' + CSS.escape(tarea.id) + '"]');
          cards.forEach((card) => {
            const media = card.querySelector('.super-card__media');
            const img = card.querySelector('.super-card__img');
            if (media && img && !media.classList.contains('has-photo')) {
              const fallback = img.src;
              img.onerror = () => {
                img.onerror = null;
                media.classList.remove('has-photo');
                img.src = fallback;
              };
              img.src = res.front;
              media.classList.add('has-photo');
            }
          });
        }
      })
      .catch(() => {})
      .finally(() => {
        peticionesActivas--;
        setTimeout(procesarColaFotos, 180);
      });
  }

  function encolarFotoProducto(prodId, nombre) {
    if (!prodId || !nombre || idsEnCola.has(prodId)) return;
    const cache = leerJSON(STORAGE_CACHE_OFF);
    if (cache[prodId] && (cache[prodId].front || cache[prodId].checked)) return;

    idsEnCola.add(prodId);
    colaFotos.push({ id: prodId, nombre: nombre });
    procesarColaFotos();
  }

  const obsVisibles =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const card = entry.target;
              obsVisibles.unobserve(card);
              const id = card.dataset.prodId || '';
              const nombre = card.querySelector('.super-card__title, h3')?.textContent?.trim() || '';
              if (id && nombre) encolarFotoProducto(id, nombre);
            });
          },
          { rootMargin: '180px 0px' }
        )
      : null;

  /* ---------- 3. INYECTAR FOTO GRANDE Y DATA-CAT-VISUAL EN SÚPER ---------- */
  function mejorarTarjetasSuper() {
    const cards = document.querySelectorAll('.super-card');
    if (!cards.length) return;

    const fotosCustom = leerJSON(STORAGE_FOTOS_PROD);
    const cacheOFF = leerJSON(STORAGE_CACHE_OFF);

    cards.forEach((card) => {
      const titulo =
        card.querySelector('.super-card__title, .super-card__name, h3, h4')?.textContent?.trim() ||
        'Producto';

      if (!card.dataset.catVisual) {
        const cat = detectarCategoriaVisual(titulo);
        if (cat && cat.clave) card.dataset.catVisual = cat.clave;
      }

      if (card.querySelector('.super-card__media')) return;

      const urlFoto = buscarFotoEnCache(card, fotosCustom, cacheOFF);
      const fallback = crearPlaceholderCategoria(titulo);

      const media = document.createElement('div');
      media.className = 'super-card__media' + (urlFoto ? ' has-photo' : '');

      const img = document.createElement('img');
      img.className = 'super-card__img';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = titulo;
      img.src = urlFoto || fallback;

      img.onerror = () => {
        img.onerror = null;
        media.classList.remove('has-photo');
        img.src = fallback;
      };

      media.appendChild(img);
      card.insertBefore(media, card.firstChild);

      if (!urlFoto && obsVisibles && card.dataset.prodId) {
        obsVisibles.observe(card);
      }
    });
  }

  /* ---------- 4. COLOR DINÁMICO EN DETALLE DE RECETA + LIMPIEZA DE CLAVES ---------- */
  function mejorarDetalleReceta() {
    const detalle = document.getElementById('view-detalle');
    const badge = document.getElementById('detalle-badge-modo');
    if (detalle && badge) {
      const txt = normalizarClave(badge.textContent || '');
      let modo = 'deficit';
      if (txt.includes('calorico')) modo = 'calorico';
      else if (txt.includes('capricho')) modo = 'capricho';
      detalle.dataset.modoReceta = modo;
    }

    // Limpia visualmente nombres con guión bajo (ej. crema_cacahuete -> crema cacahuete)
    document.querySelectorAll('#detalle-ingredientes li').forEach((li) => {
      if (li.dataset.midaLimpio === '1') return;
      const walker = document.createTreeWalker(li, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walker.nextNode())) {
        if (node.nodeValue && node.nodeValue.includes('_')) {
          node.nodeValue = node.nodeValue.replace(/_/g, ' ');
        }
      }
      li.dataset.midaLimpio = '1';
    });
  }

  /* ---------- 5. STAGGER EN CASCADA PARA TARJETAS ---------- */
  function animarStagger(nodos) {
    const lista = Array.from(nodos || []).slice(0, 24);
    lista.forEach((el, i) => {
      if (el.dataset.midaAnimado === '1') return;
      el.dataset.midaAnimado = '1';
      el.style.setProperty('--stagger-i', i);
      el.classList.add('mida-stagger-in');
    });
  }

  function refrescarStaggerVisible() {
    document.querySelectorAll(SEL_STAGGER).forEach((el, i) => {
      el.dataset.midaAnimado = '0';
      el.classList.remove('mida-stagger-in');
      void el.offsetWidth;
      el.style.setProperty('--stagger-i', Math.min(i, 16));
      el.classList.add('mida-stagger-in');
      el.dataset.midaAnimado = '1';
    });
  }

  /* ---------- 6. SPOTLIGHT QUE SIGUE AL RATÓN ---------- */
  function activarSpotlight() {
    document.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType === 'touch') return;
        const card = e.target.closest(SEL_SPOTLIGHT);
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', x.toFixed(1) + '%');
        card.style.setProperty('--my', y.toFixed(1) + '%');
      },
      { passive: true }
    );
  }

  /* ---------- 7. ONDA (RIPPLE), BUMP DE CONTADORES Y HEART POP ---------- */
  function lanzarRipple(el, evento) {
    if (!el || !evento) return;
    const rect = el.getBoundingClientRect();
    const wave = document.createElement('span');
    wave.className = 'mida-ripple';
    wave.style.left = (evento.clientX - rect.left) + 'px';
    wave.style.top = (evento.clientY - rect.top) + 'px';
    el.classList.add('mida-ripple-host');
    el.appendChild(wave);
    setTimeout(() => wave.remove(), 600);
  }

  function activarInteracciones() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest(SEL_RIPPLE);
      if (btn) lanzarRipple(btn, e);

      const favBtn = e.target.closest('.recipe-card__fav, .btn-fav-floating');
      if (favBtn) {
        favBtn.classList.remove('mida-heart-pop');
        void favBtn.offsetWidth;
        favBtn.classList.add('mida-heart-pop');
      }

      if (e.target.closest('.filter-pill, .super-cat-pill, .super-filter-pill, .category-pill')) {
        setTimeout(() => {
          mejorarTarjetasSuper();
          refrescarStaggerVisible();
        }, 60);
      }

      if (e.target.closest('.btn-add-super-list, #prod-modal-add-list')) {
        const cartBtn = document.getElementById('btn-ir-compra') || document.querySelector('.btn-header-cart');
        if (cartBtn) {
          cartBtn.classList.remove('mida-bump');
          void cartBtn.offsetWidth;
          cartBtn.classList.add('mida-bump');
        }
      }
    });
  }

  /* ---------- 8. OBSERVADOR PARA CAMBIOS DINÁMICOS ---------- */
  function observarCambios() {
    let rafId = null;
    const observer = new MutationObserver(() => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        mejorarTarjetasSuper();
        mejorarDetalleReceta();
        animarStagger(document.querySelectorAll(SEL_STAGGER));
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  function iniciar() {
    activarSpotlight();
    activarInteracciones();
    mejorarTarjetasSuper();
    mejorarDetalleReceta();
    animarStagger(document.querySelectorAll(SEL_STAGGER));
    observarCambios();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
