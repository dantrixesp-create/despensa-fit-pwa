/* ==========================================================================
   DESPENSA FIT - MICRO-ARCHIVO: MODAL DE PRODUCTO, FOTOS OFICIALES & NUTRI-SCORE
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_FOTOS_PROD = 'despensa_fit_prod_fotos_v1';
  const STORAGE_CACHE_OFF = 'despensa_fit_off_cache_v1';

  /* ------------------------------------------------------------------------
     URLS OFICIALES DE BÚSQUEDA POR CADENA (PUNTO 7)
     ------------------------------------------------------------------------ */
  function obtenerUrlOficialSuper(prod) {
    const q = encodeURIComponent(prod.nombre || '');
    const urls = {
      mercadona: `https://tienda.mercadona.es/search-results?query=${q}`,
      lidl: `https://www.lidl.es/es/search?query=${q}`,
      dia: `https://www.dia.es/search?q=${q}`,
      carrefour: `https://www.carrefour.es/?q=${q}`,
      spar: `https://www.spar.es/buscar?q=${q}`,
      alcampo: `https://www.compraonline.alcampo.es/search?q=${q}`
    };
    return prod.urlOficial || urls[prod.supermercado] || `https://www.google.com/search?q=${q}`;
  }

  /* ------------------------------------------------------------------------
     FOTOS PERSONALIZADAS Y CACHÉ DE OPEN FOOD FACTS
     ------------------------------------------------------------------------ */
  function leerFotosProductos() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_FOTOS_PROD) || '{}');
    } catch {
      return {};
    }
  }

  function guardarFotoProducto(prodId, url) {
    try {
      const fotos = leerFotosProductos();
      if (!url) {
        delete fotos[prodId];
      } else {
        fotos[prodId] = url;
      }
      localStorage.setItem(STORAGE_FOTOS_PROD, JSON.stringify(fotos));
    } catch (e) {
      console.warn('No se pudo guardar la foto del producto:', e);
    }
  }

  function leerCacheOFF() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_CACHE_OFF) || '{}');
    } catch {
      return {};
    }
  }

  function guardarCacheOFF(prodId, data) {
    try {
      const cache = leerCacheOFF();
      cache[prodId] = data;
      localStorage.setItem(STORAGE_CACHE_OFF, JSON.stringify(cache));
    } catch (e) {
      console.warn('No se pudo guardar caché de imágenes:', e);
    }
  }

  function obtenerImagenFallbackProducto(nombre, cadenaNombre) {
    const iniciales = (cadenaNombre || 'DF').slice(0, 2).toUpperCase();
    const tituloCorto = String(nombre || 'Producto').slice(0, 28);
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 190">` +
        `<rect width="360" height="190" fill="#EAE3D5"/>` +
        `<circle cx="180" cy="74" r="34" fill="#1F6F50" opacity="0.16"/>` +
        `<text x="180" y="82" font-family="Arial,sans-serif" font-weight="900" font-size="26" text-anchor="middle" fill="#154E38">${iniciales}</text>` +
        `<text x="180" y="134" font-family="Arial,sans-serif" font-weight="700" font-size="14" text-anchor="middle" fill="#1C1917">${tituloCorto.replace(/[<>&"]/g, '')}</text>` +
        `<text x="180" y="156" font-family="Arial,sans-serif" font-weight="600" font-size="11" text-anchor="middle" fill="#57534E">Pulsa "📷 Foto" para añadir imagen manual</text>` +
      `</svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  /* ------------------------------------------------------------------------
     CONSULTA AUTOMÁTICA A OPEN FOOD FACTS CON BLINDAJE (PUNTOS 1 y 6)
     ------------------------------------------------------------------------ */
  function limpiarPalabrasClave(texto) {
    const stop = new Set(['de', 'del', 'la', 'el', 'los', 'las', 'en', 'con', 'sin', 'por', 'para', 'pack', 'natural', 'extra', 'y', 'o']);
    return normalizarTexto(texto)
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !stop.has(w));
  }

  async function buscarFotosOficialesOFF(prod) {
    const cache = leerCacheOFF();
    if (cache[prod.id]) return cache[prod.id];

    const query = encodeURIComponent(prod.nombre);
    const url = `https://es.openfoodfacts.org/cgi/search.pl?search_terms=${query}&search_simple=1&action=process&json=1&page_size=6&fields=product_name,brands,image_front_url,image_nutrition_url,image_ingredients_url`;

    try {
      const resp = await fetch(url);
      if (!resp.ok) return { front: '', back: '' };
      const data = await resp.json();
      const productos = Array.isArray(data.products) ? data.products : [];
      const palabrasBuscadas = limpiarPalabrasClave(prod.nombre);

      let mejor = null;
      let mejorScore = 0;

      productos.forEach((p) => {
        if (!p.image_front_url) return;
        const txt = normalizarTexto(`${p.product_name || ''} ${p.brands || ''}`);
        const coincidencias = palabrasBuscadas.filter((w) => txt.includes(w)).length;
        const ratio = palabrasBuscadas.length > 0 ? coincidencias / palabrasBuscadas.length : 0;

        // Blindaje: exigimos al menos 50% de coincidencia real de palabras clave
        if (ratio >= 0.5 && coincidencias > mejorScore) {
          mejorScore = coincidencias;
          mejor = p;
        }
      });

      const resultado = mejor
        ? {
            front: mejor.image_front_url || '',
            back: mejor.image_nutrition_url || mejor.image_ingredients_url || ''
          }
        : { front: '', back: '' };

      guardarCacheOFF(prod.id, resultado);
      return resultado;
    } catch {
      return { front: '', back: '' };
    }
  }

  /* ------------------------------------------------------------------------
     FÓRMULA PROPIA: NUTRI-SCORE HONESTO (SIN MARKETING DEL SÚPER)
     ------------------------------------------------------------------------ */
  function obtenerNutricion(prod) {
    if (prod.nutricion && typeof prod.nutricion === 'object') {
      return { ...prod.nutricion, esEstimada: false };
    }

    const txt = `${prod.nombre} ${prod.etiquetaSalud || ''}`.toLowerCase();
    if (txt.includes('pavo') || txt.includes('pollo') || txt.includes('atún') || txt.includes('atun') || txt.includes('clara')) {
      return { kcal: 115, prot: 22, hc: 1.5, azucar: 0.5, grasa: 2.2, sal: 1.1, esEstimada: true };
    }
    if (txt.includes('yogur') || txt.includes('queso') || txt.includes('skyr') || txt.includes('kefir') || txt.includes('proteic')) {
      return { kcal: 68, prot: 9.5, hc: 4.5, azucar: 3.5, grasa: 0.8, sal: 0.15, esEstimada: true };
    }
    if (txt.includes('avena') || txt.includes('arroz') || txt.includes('pan') || txt.includes('tortita')) {
      return { kcal: 345, prot: 10, hc: 62, azucar: 2.2, grasa: 4.5, sal: 0.4, esEstimada: true };
    }
    if (txt.includes('aguacate') || txt.includes('nuec') || txt.includes('almendra') || txt.includes('cacahuete')) {
      return { kcal: 560, prot: 18, hc: 12, azucar: 4.0, grasa: 48, sal: 0.05, esEstimada: true };
    }
    return { kcal: 180, prot: 8, hc: 18, azucar: 5.0, grasa: 6.0, sal: 0.6, esEstimada: true };
  }

  function calcularNutriScoreHonesto(prod) {
    const n = obtenerNutricion(prod);
    const txt = `${prod.nombre} ${prod.etiquetaSalud || ''}`.toLowerCase();

    let pts = 70;
    pts += Math.min(24, (Number(n.prot) || 0) * 1.15);
    if ((Number(n.azucar) || 0) <= 2) pts += 8;

    const azucar = Number(n.azucar) || 0;
    if (azucar > 5) pts -= (azucar - 5) * 2.8;

    const sal = Number(n.sal) || 0;
    if (sal > 0.8) pts -= (sal - 0.8) * 14;

    const sat = Number(n.sat);
    if (!Number.isNaN(sat) && sat > 2.5) pts -= (sat - 2.5) * 3.2;

    if ((Number(n.kcal) || 0) > 400 && (Number(n.prot) || 0) < 12) pts -= 12;

    if (txt.includes('sirope') || txt.includes('azúcar añadido') || txt.includes('galleta') || txt.includes('bollería')) {
      pts -= 16;
    }

    if (txt.includes('sin azúcar') || txt.includes('0% azúcares') || txt.includes('100%')) {
      pts += 5;
    }

    const score = Math.max(0, Math.min(100, Math.round(pts)));
    let letra = 'C';
    if (prod.nutriHonesto && ['A', 'B', 'C', 'D', 'E'].includes(prod.nutriHonesto)) {
      letra = prod.nutriHonesto;
    } else if (score >= 82) {
      letra = 'A';
    } else if (score >= 68) {
      letra = 'B';
    } else if (score >= 52) {
      letra = 'C';
    } else if (score >= 36) {
      letra = 'D';
    } else {
      letra = 'E';
    }

    const veredictos = {
      A: 'Excelente elección real: buena densidad nutricional y sin trampas evidentes.',
      B: 'Muy buena opción para el día a día. Revisa solo la ración si vigilas calorías.',
      C: 'Aceptable con moderación: cumple, pero no es tan “fit” como suele parecer.',
      D: 'Ojo con el marketing: exceso de azúcar, sal o procesado para uso diario.',
      E: 'Mejor dejarlo como capricho muy puntual.'
    };

    return {
      letra,
      score,
      veredicto: prod.veredicto || veredictos[letra],
      nutricion: n
    };
  }

  /* ------------------------------------------------------------------------
     CONSTRUCCIÓN DEL MODAL (BOTTOM SHEET)
     ------------------------------------------------------------------------ */
  let productoActivo = null;
  let fotosActuales = { front: '', back: '' };
  let tabActiva = 'front';

  function actualizarImagenModal() {
    if (!productoActivo) return;
    const cadenaInfo = CADENAS_SUPERMERCADO[productoActivo.supermercado] || { nombre: productoActivo.supermercado };
    const fallback = obtenerImagenFallbackProducto(productoActivo.nombre, cadenaInfo.nombre);
    const photoEl = document.getElementById('prod-modal-photo');
    if (!photoEl) return;

    const url = tabActiva === 'back' ? fotosActuales.back : fotosActuales.front;
    photoEl.src = url || fallback;
    photoEl.alt = tabActiva === 'back' ? `Etiqueta de ${productoActivo.nombre}` : productoActivo.nombre;
    photoEl.onerror = () => {
      photoEl.onerror = null;
      photoEl.src = fallback;
    };

    document.querySelectorAll('.prod-photo-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.photoTab === tabActiva);
    });
  }

  function asegurarModalDOM() {
    let overlay = document.getElementById('prod-modal-overlay');
    if (overlay) return overlay;

    overlay = document.createElement('div');
    overlay.id = 'prod-modal-overlay';
    overlay.className = 'prod-modal-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <div class="prod-modal-sheet" role="dialog" aria-modal="true" aria-labelledby="prod-modal-title">
        <div class="prod-modal-handle" aria-hidden="true"></div>

        <div class="prod-modal-top">
          <span class="super-card__logo-wrap" id="prod-modal-logo-wrap">
            <img class="super-card__logo-img" id="prod-modal-logo" src="" alt="">
          </span>
          <button type="button" class="prod-modal-close" id="prod-modal-close" aria-label="Cerrar ficha">×</button>
        </div>

        <div class="prod-photo-tabs hidden" id="prod-photo-tabs">
          <button type="button" class="prod-photo-tab active" data-photo-tab="front">📷 Producto</button>
          <button type="button" class="prod-photo-tab" data-photo-tab="back">🏷️ Etiqueta trasera</button>
        </div>

        <div class="prod-modal-photo-wrap">
          <img class="prod-modal-photo" id="prod-modal-photo" src="" alt="">
          <button type="button" class="prod-modal-edit-photo" id="prod-modal-edit-photo">📷 Foto</button>
        </div>

        <h3 class="prod-modal-title" id="prod-modal-title">Producto</h3>
        <div class="prod-modal-price-row">
          <span class="prod-modal-meta" id="prod-modal-meta"></span>
          <span class="prod-modal-price" id="prod-modal-price"></span>
        </div>

        <div class="honest-score-box">
          <div class="honest-score-header">
            <span class="honest-score-title">Nutri-Score Honesto</span>
            <span class="honest-score-pts" id="prod-modal-pts"></span>
          </div>
          <div class="nutri-bar" id="prod-modal-nutri-bar">
            <div class="nutri-seg score-bg-A" data-letra="A">A</div>
            <div class="nutri-seg score-bg-B" data-letra="B">B</div>
            <div class="nutri-seg score-bg-C" data-letra="C">C</div>
            <div class="nutri-seg score-bg-D" data-letra="D">D</div>
            <div class="nutri-seg score-bg-E" data-letra="E">E</div>
          </div>
          <p class="honest-score-verdict" id="prod-modal-verdict"></p>
        </div>

        <div class="macros-grid" id="prod-modal-macros"></div>

        <button type="button" class="btn-primary-vivid btn-full" id="prod-modal-add-list">
          + Añadir a mi lista de la compra
        </button>

        <a href="#" target="_blank" rel="noopener noreferrer" class="prod-modal-official-link" id="prod-modal-official-link">
          🌐 Ver en la web oficial del supermercado →
        </a>
      </div>
    `;

    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) cerrarModal();
    });

    document.getElementById('prod-modal-close')?.addEventListener('click', cerrarModal);

    document.querySelectorAll('.prod-photo-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        tabActiva = btn.dataset.photoTab || 'front';
        actualizarImagenModal();
      });
    });

    document.getElementById('prod-modal-edit-photo')?.addEventListener('click', () => {
      if (!productoActivo) return;
      const fotos = leerFotosProductos();
      const actual = fotos[productoActivo.id] || fotosActuales.front || '';
      const nueva = window.prompt(
        'Pega la URL de la foto real de este producto (déjalo vacío para restaurar la automática):',
        actual
      );
      if (nueva === null) return;
      const limpia = nueva.trim();
      guardarFotoProducto(productoActivo.id, limpia);
      fotosActuales.front = limpia || productoActivo.foto || '';
      tabActiva = 'front';
      actualizarImagenModal();
      window.DespensaApp?.mostrarToast?.(limpia ? 'Foto del producto guardada ✓' : 'Foto restaurada');
    });

    document.getElementById('prod-modal-add-list')?.addEventListener('click', (e) => {
      if (!productoActivo || !window.DespensaApp) return;
      const { estado, guardarEstado, actualizarContadoresHeader, lanzarParticulas, mostrarToast } = window.DespensaApp;
      const cadenaInfo = CADENAS_SUPERMERCADO[productoActivo.supermercado] || { nombre: productoActivo.supermercado };
      const texto = `${productoActivo.nombre} (${cadenaInfo.nombre})`;
      const yaExiste = estado.listaCompra.some(
        (i) => !i.comprado && normalizarTexto(i.texto) === normalizarTexto(texto)
      );
      if (yaExiste) {
        mostrarToast('Ya lo tenías apuntado en tu lista');
        return;
      }
      estado.listaCompra.unshift({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        texto,
        ingredienteId: productoActivo.ingredienteId || null,
        comprado: false
      });
      guardarEstado();
      actualizarContadoresHeader();
      lanzarParticulas(e.currentTarget, ['🛒', '✨', '💚']);
      mostrarToast('Añadido a tu lista 🛒');
    });

    return overlay;
  }

  function abrirProducto(prod) {
    if (!prod) return;
    productoActivo = prod;
    const idActual = prod.id;
    tabActiva = 'front';

    const overlay = asegurarModalDOM();
    const cadenaInfo = CADENAS_SUPERMERCADO[prod.supermercado] || {
      nombre: prod.supermercado,
      logoUrl: '',
      logoFallback: ''
    };

    const logoEl = document.getElementById('prod-modal-logo');
    if (logoEl) {
      logoEl.src = cadenaInfo.logoUrl || cadenaInfo.logoFallback;
      logoEl.alt = cadenaInfo.nombre;
      logoEl.onerror = () => {
        logoEl.onerror = null;
        logoEl.src = cadenaInfo.logoFallback;
      };
    }

    // Link oficial del supermercado
    const officialLink = document.getElementById('prod-modal-official-link');
    if (officialLink) {
      officialLink.href = obtenerUrlOficialSuper(prod);
      officialLink.textContent = `🌐 Buscar en la web oficial de ${cadenaInfo.nombre} →`;
    }

    const fotosCustom = leerFotosProductos();
    fotosActuales = {
      front: fotosCustom[prod.id] || prod.foto || '',
      back: prod.fotoEtiqueta || ''
    };

    const tabsEl = document.getElementById('prod-photo-tabs');
    if (tabsEl) tabsEl.classList.toggle('hidden', !fotosActuales.back);
    actualizarImagenModal();

    // Si no hay foto manual, intentamos traer foto frontal + trasera verificada
    if (!fotosCustom[prod.id] && (!fotosActuales.front || !fotosActuales.back)) {
      buscarFotosOficialesOFF(prod).then((off) => {
        if (!productoActivo || productoActivo.id !== idActual) return;
        if (!fotosActuales.front && off.front) fotosActuales.front = off.front;
        if (!fotosActuales.back && off.back) fotosActuales.back = off.back;
        if (tabsEl) tabsEl.classList.toggle('hidden', !fotosActuales.back);
        actualizarImagenModal();
      });
    }

    document.getElementById('prod-modal-title').textContent = prod.nombre;
    const metaPartes = [prod.formato, prod.precioUnidad].filter(Boolean).join(' · ');
    document.getElementById('prod-modal-meta').textContent = metaPartes || 'Referencia 100 g';
    document.getElementById('prod-modal-price').textContent = `${Number(prod.precio).toFixed(2).replace('.', ',')} €`;

    const evalScore = calcularNutriScoreHonesto(prod);
    document.getElementById('prod-modal-pts').textContent = `${evalScore.score}/100 pts${evalScore.nutricion.esEstimada ? ' · est.' : ''}`;
    document.getElementById('prod-modal-verdict').textContent = evalScore.veredicto;

    document.querySelectorAll('#prod-modal-nutri-bar .nutri-seg').forEach((seg) => {
      seg.classList.toggle('is-active', seg.dataset.letra === evalScore.letra);
    });

    const n = evalScore.nutricion;
    const macrosEl = document.getElementById('prod-modal-macros');
    if (macrosEl) {
      macrosEl.innerHTML = `
        <div class="macro-tile"><span class="macro-tile__val">${n.kcal ?? '-'}</span><span class="macro-tile__lbl">kcal / 100g</span></div>
        <div class="macro-tile"><span class="macro-tile__val">${n.prot ?? '-'} g</span><span class="macro-tile__lbl">Proteína</span></div>
        <div class="macro-tile"><span class="macro-tile__val">${n.hc ?? '-'} g</span><span class="macro-tile__lbl">Hidratos</span></div>
        <div class="macro-tile"><span class="macro-tile__val">${n.azucar ?? '-'} g</span><span class="macro-tile__lbl">Azúcares</span></div>
        <div class="macro-tile"><span class="macro-tile__val">${n.grasa ?? '-'} g</span><span class="macro-tile__lbl">Grasas</span></div>
        <div class="macro-tile"><span class="macro-tile__val">${n.sal ?? '-'} g</span><span class="macro-tile__lbl">Sal</span></div>
      `;
    }

    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
  }

  function cerrarModal() {
    const overlay = document.getElementById('prod-modal-overlay');
    if (!overlay) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  window.SuperModal = {
    abrirProducto,
    cerrarModal,
    calcularNutriScoreHonesto
  };
})();