/* ==========================================================================
   MIDA — MODAL DE PRODUCTO (BLINDADO, SIN ERRORES DE SINTAXIS NI 400s)
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_FOTOS_PROD = 'despensa_fit_prod_fotos_v1';
  const STORAGE_CACHE_OFF = 'despensa_fit_off_cache_v2';

  const PALABRAS_RUIDO = new Set([
    'de', 'del', 'la', 'el', 'los', 'las', 'en', 'con', 'sin', 'por', 'para',
    'pack', 'lata', 'frasco', 'bote', 'paquete', 'bolsa', 'bandeja', 'tarro',
    'brik', 'botella', 'escurrido', 'natural', 'extra', 'y', 'o', 'al', 'a',
    'mercadona', 'hacendado', 'lidl', 'crownfield', 'milbona', 'dia',
    'vegecampo', 'carrefour', 'spar', 'alcampo', 'auchan'
  ]);

  const COLORES_CADENA = {
    mercadona: { bg: '#007A33', text: '#FFFFFF', label: 'MERCADONA' },
    lidl:      { bg: '#0050AA', text: '#FFE500', label: 'LIDL' },
    dia:       { bg: '#D6001C', text: '#FFFFFF', label: 'DIA' },
    carrefour: { bg: '#004E9E', text: '#FFFFFF', label: 'Carrefour' },
    spar:      { bg: '#00703C', text: '#FFFFFF', label: 'SPAR' },
    alcampo:   { bg: '#D71920', text: '#FFFFFF', label: 'Alcampo' }
  };

  function normTxt(txt) {
    if (typeof window.normalizarTexto === 'function') return window.normalizarTexto(txt);
    return String(txt || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function obtenerUrlOficialSuper(prod) {
    const q = encodeURIComponent(prod.nombre || '');
    const urls = {
      mercadona: 'https://tienda.mercadona.es/search-results?query=' + q,
      lidl: 'https://www.lidl.es/es/search?query=' + q,
      dia: 'https://www.dia.es/search?q=' + q,
      carrefour: 'https://www.carrefour.es/?q=' + q,
      spar: 'https://www.spar.es/buscar?q=' + q,
      alcampo: 'https://www.compraonline.alcampo.es/search?q=' + q
    };
    return prod.urlOficial || urls[prod.supermercado] || ('https://www.google.com/search?q=' + q);
  }

  function leerFotosProductos() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_FOTOS_PROD) || '{}');
    } catch (e) {
      return {};
    }
  }

  function guardarFotoProducto(prodId, url) {
    try {
      const fotos = leerFotosProductos();
      if (!url) delete fotos[prodId];
      else fotos[prodId] = url;
      localStorage.setItem(STORAGE_FOTOS_PROD, JSON.stringify(fotos));
    } catch (e) {
      console.warn('No se pudo guardar la foto del producto:', e);
    }
  }

  function leerCacheOFF() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_CACHE_OFF) || '{}');
    } catch (e) {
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

  function detectarCategoriaVisual(texto) {
    const t = normTxt(texto);
    if (/(yogur|skyr|kefir|queso|leche|lacteo|cuajada|batido|nata|postre)/.test(t)) {
      return {
        clave: 'lacteo',
        bg1: '#0284C7',
        bg2: '#38BDF8',
        label: 'Lácteo',
        icon: '<path d="M8 2h8l-1 5h2v13a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7h2Z" fill="none" stroke="white" stroke-width="2" stroke-linejoin="round"/>'
      };
    }
    if (/(pollo|pavo|atun|salmon|caballa|sardina|clara|huevo|carne|jamon|tofu|proteina|lomo|merluza|garbanzo|lenteja)/.test(t)) {
      return {
        clave: 'proteina',
        bg1: '#0D9459',
        bg2: '#2BE092',
        label: 'Proteína',
        icon: '<path d="M12 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" fill="none" stroke="white" stroke-width="2" stroke-linejoin="round"/><path d="M2 21c0-3 1.85-5.36 5.08-6" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/>'
      };
    }
    if (/(aguacate|nuez|nueces|almendra|cacahuete|aceite|semilla|chia|pistacho|crema)/.test(t)) {
      return {
        clave: 'grasa',
        bg1: '#B82967',
        bg2: '#F062A3',
        label: 'Grasa buena',
        icon: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" fill="none" stroke="white" stroke-width="2" stroke-linejoin="round"/>'
      };
    }
    return {
      clave: 'despensa',
      bg1: '#EA580C',
      bg2: '#FF8C42',
      label: 'Despensa',
      icon: '<path d="M2 22 16 8" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/><path d="M7 17a3 3 0 1 1 0-4" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/><path d="M11 13a3 3 0 1 1 0-4" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/>'
    };
  }

  function obtenerImagenFallbackProducto(nombreProducto) {
    const cat = detectarCategoriaVisual(nombreProducto);
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 220">' +
      '<defs><linearGradient id="gm" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + cat.bg1 + '"/>' +
      '<stop offset="100%" stop-color="' + cat.bg2 + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="420" height="220" fill="url(#gm)" opacity="0.94"/>' +
      '<circle cx="358" cy="42" r="78" fill="#FFFFFF" opacity="0.12"/>' +
      '<circle cx="62" cy="192" r="64" fill="#000000" opacity="0.10"/>' +
      '<g transform="translate(186,62) scale(2)">' + cat.icon + '</g>' +
      '<text x="210" y="156" font-family="Plus Jakarta Sans,Arial,sans-serif" font-weight="800" font-size="14" letter-spacing="1.4" text-anchor="middle" fill="#FFFFFF" opacity="0.94">' +
      cat.label.toUpperCase() + ' · SIN FOTO</text></svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  function crearLogoBadgeFallback(claveCadena, nombreCadena) {
    const cfg = COLORES_CADENA[claveCadena] || {
      bg: '#101A15',
      text: '#FFFFFF',
      label: String(nombreCadena || 'SUPER').toUpperCase()
    };
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 116 32">' +
      '<rect width="116" height="32" rx="8" fill="' + cfg.bg + '"/>' +
      '<text x="58" y="21" font-family="Plus Jakarta Sans,Arial,sans-serif" font-weight="900" font-size="12" letter-spacing="0.4" text-anchor="middle" fill="' + cfg.text + '">' +
      cfg.label + '</text></svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  function limpiarPalabrasClave(texto) {
    return normTxt(texto)
      .split(/\s+/)
      .filter((w) => w.length >= 3 && !PALABRAS_RUIDO.has(w));
  }

  async function consultarOFF(termino, palabrasBuscadas) {
    const query = encodeURIComponent(termino);
    const url =
      'https://es.openfoodfacts.org/cgi/search.pl?search_terms=' +
      query +
      '&search_simple=1&action=process&json=1&page_size=8&fields=product_name,brands,image_front_url,image_nutrition_url,image_ingredients_url';

    const resp = await fetch(url);
    if (!resp.ok) return null;
    const data = await resp.json();
    const productos = Array.isArray(data.products) ? data.products : [];

    let mejor = null;
    let mejorScore = 0;

    productos.forEach((p) => {
      if (!p.image_front_url) return;
      const txt = normTxt((p.product_name || '') + ' ' + (p.brands || ''));
      const coincidencias = palabrasBuscadas.filter((w) => txt.includes(w)).length;
      const ratio = palabrasBuscadas.length > 0 ? coincidencias / palabrasBuscadas.length : 0;

      if ((ratio >= 0.5 || coincidencias >= 2) && coincidencias > mejorScore) {
        mejorScore = coincidencias;
        mejor = p;
      }
    });

    return mejor
      ? {
          front: mejor.image_front_url || '',
          back: mejor.image_nutrition_url || mejor.image_ingredients_url || ''
        }
      : null;
  }

  async function buscarFotosOficialesOFF(prod) {
    const cache = leerCacheOFF();
    if (cache[prod.id] && typeof cache[prod.id] === 'object') {
      if (cache[prod.id].front) return cache[prod.id];
      if (cache[prod.id].checked) return cache[prod.id];
    }

    const palabras = limpiarPalabrasClave(prod.nombre);
    const terminoLimpio = palabras.slice(0, 4).join(' ') || prod.nombre;

    try {
      let resultado = await consultarOFF(terminoLimpio, palabras);
      if (!resultado && palabras.length >= 2) {
        resultado = await consultarOFF(palabras.slice(0, 2).join(' '), palabras.slice(0, 2));
      }
      const finalRes = resultado
        ? { front: resultado.front, back: resultado.back, checked: true }
        : { front: '', back: '', checked: true };
      guardarCacheOFF(prod.id, finalRes);
      return finalRes;
    } catch (e) {
      return { front: '', back: '', checked: false };
    }
  }

  function obtenerNutricion(prod) {
    if (prod.nutricion && typeof prod.nutricion === 'object') {
      return Object.assign({}, prod.nutricion, { esEstimada: false });
    }
    const txt = (String(prod.nombre || '') + ' ' + String(prod.etiquetaSalud || '')).toLowerCase();
    if (/(pavo|pollo|atun|atún|clara|caballa)/.test(txt)) {
      return { kcal: 115, prot: 22, hc: 1.5, azucar: 0.5, grasa: 2.2, sal: 1.0, esEstimada: true };
    }
    if (/(yogur|queso|skyr|kefir|proteic)/.test(txt)) {
      return { kcal: 68, prot: 9.5, hc: 4.5, azucar: 3.5, grasa: 0.8, sal: 0.15, esEstimada: true };
    }
    if (/(avena|arroz|pan|tortita)/.test(txt)) {
      return { kcal: 345, prot: 10, hc: 62, azucar: 2.2, grasa: 4.5, sal: 0.4, esEstimada: true };
    }
    if (/(aguacate|nuec|almendra|cacahuete)/.test(txt)) {
      return { kcal: 560, prot: 18, hc: 12, azucar: 4.0, grasa: 48, sal: 0.05, esEstimada: true };
    }
    return { kcal: 180, prot: 8, hc: 18, azucar: 5.0, grasa: 6.0, sal: 0.6, esEstimada: true };
  }

  function calcularNutriScoreHonesto(prod) {
    const n = obtenerNutricion(prod);
    const txt = (String(prod.nombre || '') + ' ' + String(prod.etiquetaSalud || '')).toLowerCase();

    let pts = 66;
    pts += Math.min(20, (Number(n.prot) || 0) * 0.95);
    if ((Number(n.azucar) || 0) <= 2) pts += 6;

    const azucar = Number(n.azucar) || 0;
    if (azucar > 4) pts -= (azucar - 4) * 3.0;

    const sal = Number(n.sal) || 0;
    if (sal > 0.5) pts -= (sal - 0.5) * 15;

    const sat = Number(n.sat);
    if (!Number.isNaN(sat) && sat > 2) pts -= (sat - 2) * 3.5;

    if ((Number(n.kcal) || 0) > 390 && (Number(n.prot) || 0) < 12) pts -= 12;
    if (/(sirope|azúcar añadido|galleta|bollería)/.test(txt)) pts -= 18;
    if (/(lata|conserva)/.test(txt)) pts -= 4;
    if (/(sin azúcar|0% azúcares|100%)/.test(txt)) pts += 4;

    const score = Math.max(0, Math.min(96, Math.round(pts)));
    let letra = 'C';
    if (prod.nutriHonesto && ['A', 'B', 'C', 'D', 'E'].includes(prod.nutriHonesto)) {
      letra = prod.nutriHonesto;
    } else if (score >= 80) {
      letra = 'A';
    } else if (score >= 66) {
      letra = 'B';
    } else if (score >= 50) {
      letra = 'C';
    } else if (score >= 34) {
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
      letra: letra,
      score: score,
      veredicto: prod.veredicto || veredictos[letra],
      nutricion: n
    };
  }

  let productoActivo = null;
  let fotosActuales = { front: '', back: '' };
  let tabActiva = 'front';

  function actualizarImagenModal() {
    if (!productoActivo) return;
    const fallback = obtenerImagenFallbackProducto(productoActivo.nombre);
    const photoEl = document.getElementById('prod-modal-photo');
    const wrapEl = photoEl ? photoEl.closest('.prod-modal-photo-wrap') : null;
    if (!photoEl) return;

    const url = tabActiva === 'back' ? fotosActuales.back : fotosActuales.front;
    const esReal = Boolean(url);
    if (wrapEl) wrapEl.classList.toggle('has-real-photo', esReal);

    photoEl.src = esReal ? url : fallback;
    photoEl.alt = tabActiva === 'back' ? 'Etiqueta de ' + productoActivo.nombre : productoActivo.nombre;
    photoEl.onerror = () => {
      photoEl.onerror = null;
      if (wrapEl) wrapEl.classList.remove('has-real-photo');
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
    overlay.innerHTML =
      '<div class="prod-modal-sheet" role="dialog" aria-modal="true" aria-labelledby="prod-modal-title">' +
        '<div class="prod-modal-handle" aria-hidden="true"></div>' +
        '<div class="prod-modal-top">' +
          '<span class="super-card__logo-wrap" id="prod-modal-logo-wrap">' +
            '<img class="super-card__logo-img" id="prod-modal-logo" src="" alt="">' +
          '</span>' +
          '<button type="button" class="prod-modal-close" id="prod-modal-close" aria-label="Cerrar ficha">×</button>' +
        '</div>' +
        '<div class="prod-photo-tabs hidden" id="prod-photo-tabs">' +
          '<button type="button" class="prod-photo-tab active" data-photo-tab="front">Producto</button>' +
          '<button type="button" class="prod-photo-tab" data-photo-tab="back">Etiqueta trasera</button>' +
        '</div>' +
        '<div class="prod-modal-photo-wrap">' +
          '<img class="prod-modal-photo" id="prod-modal-photo" src="" alt="">' +
          '<button type="button" class="prod-modal-edit-photo" id="prod-modal-edit-photo">Cambiar foto</button>' +
        '</div>' +
        '<h3 class="prod-modal-title" id="prod-modal-title">Producto</h3>' +
        '<div class="prod-modal-price-row">' +
          '<span class="prod-modal-meta" id="prod-modal-meta"></span>' +
          '<span class="prod-modal-price" id="prod-modal-price"></span>' +
        '</div>' +
        '<div class="honest-score-box">' +
          '<div class="honest-score-header">' +
            '<span class="honest-score-title">Nutri-Score Honesto</span>' +
            '<span class="honest-score-pts" id="prod-modal-pts"></span>' +
          '</div>' +
          '<div class="nutri-bar" id="prod-modal-nutri-bar">' +
            '<div class="nutri-seg score-bg-A" data-letra="A">A</div>' +
            '<div class="nutri-seg score-bg-B" data-letra="B">B</div>' +
            '<div class="nutri-seg score-bg-C" data-letra="C">C</div>' +
            '<div class="nutri-seg score-bg-D" data-letra="D">D</div>' +
            '<div class="nutri-seg score-bg-E" data-letra="E">E</div>' +
          '</div>' +
          '<p class="honest-score-verdict" id="prod-modal-verdict"></p>' +
        '</div>' +
        '<div class="macros-grid" id="prod-modal-macros"></div>' +
        '<button type="button" class="btn-primary-vivid btn-full" id="prod-modal-add-list">+ Añadir a mi lista de la compra</button>' +
        '<a href="#" target="_blank" rel="noopener noreferrer" class="prod-modal-official-link" id="prod-modal-official-link">' +
          '<span id="prod-modal-official-text">Ver en la web oficial</span>' +
        '</a>' +
      '</div>';

    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) cerrarModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) cerrarModal();
    });

    document.getElementById('prod-modal-close').addEventListener('click', cerrarModal);

    document.querySelectorAll('.prod-photo-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        tabActiva = btn.dataset.photoTab || 'front';
        actualizarImagenModal();
      });
    });

    document.getElementById('prod-modal-edit-photo').addEventListener('click', () => {
      if (!productoActivo) return;
      const fotos = leerFotosProductos();
      const actual = fotos[productoActivo.id] || fotosActuales.front || '';
      const nueva = window.prompt(
        'Pega la URL de la foto real de este producto (vacío para restaurar):',
        actual
      );
      if (nueva === null) return;
      const limpia = nueva.trim();
      guardarFotoProducto(productoActivo.id, limpia);
      fotosActuales.front = limpia || productoActivo.foto || '';
      tabActiva = 'front';
      actualizarImagenModal();
      if (window.DespensaApp && window.DespensaApp.mostrarToast) {
        window.DespensaApp.mostrarToast(limpia ? 'Foto del producto guardada' : 'Foto restaurada');
      }
    });

    document.getElementById('prod-modal-add-list').addEventListener('click', () => {
      if (!productoActivo || !window.DespensaApp) return;
      const { estado, guardarEstado, actualizarContadoresHeader, mostrarToast } = window.DespensaApp;
      const cadenaInfo =
        (typeof CADENAS_SUPERMERCADO !== 'undefined' && CADENAS_SUPERMERCADO[productoActivo.supermercado]) ||
        { nombre: productoActivo.supermercado };
      const texto = productoActivo.nombre + ' (' + cadenaInfo.nombre + ')';
      const yaExiste = estado.listaCompra.some(
        (i) => !i.comprado && normTxt(i.texto) === normTxt(texto)
      );
      if (yaExiste) {
        mostrarToast('Ya lo tenías apuntado en tu lista');
        return;
      }
      estado.listaCompra.unshift({
        id: Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        texto: texto,
        ingredienteId: productoActivo.ingredienteId || null,
        comprado: false
      });
      guardarEstado();
      actualizarContadoresHeader();
      mostrarToast('Añadido a tu lista de la compra');
    });

    return overlay;
  }

  function abrirProducto(prod) {
    if (!prod) return;
    productoActivo = prod;
    const idActual = prod.id;
    tabActiva = 'front';

    const overlay = asegurarModalDOM();
    const cadenaInfo =
      (typeof CADENAS_SUPERMERCADO !== 'undefined' && CADENAS_SUPERMERCADO[prod.supermercado]) || {
        nombre: prod.supermercado
      };

    const logoEl = document.getElementById('prod-modal-logo');
    const logoBadge = crearLogoBadgeFallback(prod.supermercado, cadenaInfo.nombre);
    if (logoEl) {
      logoEl.onerror = null;
      logoEl.src = logoBadge;
      logoEl.alt = cadenaInfo.nombre;
    }

    const officialLink = document.getElementById('prod-modal-official-link');
    const officialText = document.getElementById('prod-modal-official-text');
    if (officialLink) officialLink.href = obtenerUrlOficialSuper(prod);
    if (officialText) officialText.textContent = 'Buscar en la web oficial de ' + cadenaInfo.nombre;

    const fotosCustom = leerFotosProductos();
    fotosActuales = {
      front: fotosCustom[prod.id] || prod.foto || '',
      back: prod.fotoEtiqueta || ''
    };

    const tabsEl = document.getElementById('prod-photo-tabs');
    if (tabsEl) tabsEl.classList.toggle('hidden', !fotosActuales.back);
    actualizarImagenModal();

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
    document.getElementById('prod-modal-price').textContent =
      Number(prod.precio).toFixed(2).replace('.', ',') + ' €';

    const evalScore = calcularNutriScoreHonesto(prod);
    document.getElementById('prod-modal-pts').textContent =
      evalScore.score + '/100 pts' + (evalScore.nutricion.esEstimada ? ' · est.' : '');
    document.getElementById('prod-modal-verdict').textContent = evalScore.veredicto;

    document.querySelectorAll('#prod-modal-nutri-bar .nutri-seg').forEach((seg) => {
      seg.classList.toggle('is-active', seg.dataset.letra === evalScore.letra);
    });

    const n = evalScore.nutricion;
    const macrosEl = document.getElementById('prod-modal-macros');
    if (macrosEl) {
      macrosEl.innerHTML =
        '<div class="macro-tile"><span class="macro-tile__val">' + (n.kcal != null ? n.kcal : '-') + '</span><span class="macro-tile__lbl">kcal / 100g</span></div>' +
        '<div class="macro-tile"><span class="macro-tile__val">' + (n.prot != null ? n.prot : '-') + ' g</span><span class="macro-tile__lbl">Proteína</span></div>' +
        '<div class="macro-tile"><span class="macro-tile__val">' + (n.hc != null ? n.hc : '-') + ' g</span><span class="macro-tile__lbl">Hidratos</span></div>' +
        '<div class="macro-tile"><span class="macro-tile__val">' + (n.azucar != null ? n.azucar : '-') + ' g</span><span class="macro-tile__lbl">Azúcares</span></div>' +
        '<div class="macro-tile"><span class="macro-tile__val">' + (n.grasa != null ? n.grasa : '-') + ' g</span><span class="macro-tile__lbl">Grasas</span></div>' +
        '<div class="macro-tile"><span class="macro-tile__val">' + (n.sal != null ? n.sal : '-') + ' g</span><span class="macro-tile__lbl">Sal</span></div>';
    }

    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    const sheet = overlay.querySelector('.prod-modal-sheet');
    if (sheet) sheet.scrollTop = 0;
  }

  function cerrarModal() {
    const overlay = document.getElementById('prod-modal-overlay');
    if (!overlay) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  window.SuperModal = {
    abrirProducto: abrirProducto,
    cerrarModal: cerrarModal,
    calcularNutriScoreHonesto: calcularNutriScoreHonesto,
    buscarFotosOficialesOFF: buscarFotosOficialesOFF,
    detectarCategoriaVisual: detectarCategoriaVisual,
    crearLogoBadgeFallback: crearLogoBadgeFallback,
    obtenerImagenFallbackProducto: obtenerImagenFallbackProducto
  };
})();
