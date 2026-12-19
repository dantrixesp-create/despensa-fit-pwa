/* ==========================================================================
   DESPENSA FIT - MICRO-ARCHIVO: ELECTRODOMÉSTICOS, COCCIÓN, FUENTE & YOUTUBE
   ========================================================================== */

(() => {
  'use strict';

  const electrosActivos = new Set();

  /* ------------------------------------------------------------------------
     1. FILTRO DE ELECTRODOMÉSTICOS EN EL RECETARIO
     ------------------------------------------------------------------------ */
  function renderizarFiltroElectrodomesticos() {
    const cont = document.getElementById('filtro-electrodomesticos');
    const btnLimpiar = document.getElementById('btn-limpiar-electros');
    if (!cont || typeof ELECTRODOMESTICOS_CATALOGO === 'undefined') return;

    cont.innerHTML = '';
    btnLimpiar?.classList.toggle('hidden', electrosActivos.size === 0);

    ELECTRODOMESTICOS_CATALOGO.forEach((el) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `appliance-chip${electrosActivos.has(el.id) ? ' active' : ''}`;
      btn.dataset.electro = el.id;
      btn.innerHTML = `<span>${el.icono}</span><span>${el.nombre}</span>`;
      btn.addEventListener('click', () => {
        if (electrosActivos.has(el.id)) {
          electrosActivos.delete(el.id);
        } else {
          electrosActivos.add(el.id);
        }
        renderizarFiltroElectrodomesticos();
        aplicarFiltroElectrodomesticos();
      });
      cont.appendChild(btn);
    });
  }

  function obtenerRecetaPorTitulo(titulo) {
    if (typeof CATALOGO_RECETAS === 'undefined') return null;
    const norm = normalizarTexto(titulo);
    return CATALOGO_RECETAS.find((r) => normalizarTexto(r.titulo) === norm) || null;
  }

  function aplicarFiltroElectrodomesticos() {
    const cards = document.querySelectorAll('#contenedor-resultados-recetas .recipe-card');
    if (cards.length === 0) return;

    cards.forEach((card) => {
      if (electrosActivos.size === 0) {
        card.style.display = '';
        return;
      }
      const tituloEl = card.querySelector('.recipe-card__title, h3, h4');
      const receta = tituloEl ? obtenerRecetaPorTitulo(tituloEl.textContent) : null;
      const lista = receta?.electrodomesticos || [];
      const encaja = lista.some((id) => electrosActivos.has(id));
      card.style.display = encaja ? '' : 'none';
    });
  }

  /* ------------------------------------------------------------------------
     2. CERRAR PESTAÑAS DE INGREDIENTES AL VOLVER AL RECETARIO
     ------------------------------------------------------------------------ */
  function cerrarPestanasIngredientes() {
    document.querySelectorAll('#contenedor-categorias-ingredientes details').forEach((det) => {
      det.open = false;
    });
  }

  /* ------------------------------------------------------------------------
     3. RELLENAR GUÍA DE COCCIÓN, FUENTE Y TARJETA DE YOUTUBE EN DETALLE
     ------------------------------------------------------------------------ */
  function actualizarDetalleExtra() {
    const app = window.DespensaApp;
    const idActiva = app?.estado?.recetaActivaId;
    const tituloDom = document.getElementById('detalle-titulo')?.textContent || '';
    const receta =
      (idActiva && CATALOGO_RECETAS.find((r) => r.id === idActiva)) ||
      obtenerRecetaPorTitulo(tituloDom);

    if (!receta) return;

    // Guía de cocción y alternativa
    const guideBox = document.getElementById('detalle-coccion-guide');
    const rowCoccion = document.getElementById('detalle-coccion-row');
    const txtCoccion = document.getElementById('detalle-coccion-texto');
    const rowAlt = document.getElementById('detalle-alternativa-row');
    const txtAlt = document.getElementById('detalle-alternativa-texto');

    if (guideBox && txtCoccion && txtAlt) {
      const hayCoccion = Boolean(receta.coccion);
      const hayAlt = Boolean(receta.alternativaCoccion);
      guideBox.classList.toggle('hidden', !hayCoccion && !hayAlt);
      if (rowCoccion) rowCoccion.style.display = hayCoccion ? '' : 'none';
      if (rowAlt) rowAlt.style.display = hayAlt ? '' : 'none';
      txtCoccion.textContent = receta.coccion || '';
      txtAlt.textContent = receta.alternativaCoccion || '';
    }

    // Link a la web oficial / fuente nutricional
    const fuenteWrap = document.getElementById('detalle-fuente-wrapper');
    if (fuenteWrap) {
      const url = receta.fuenteUrl || `https://www.google.com/search?q=${encodeURIComponent(receta.titulo + ' receta')}`;
      const nom = receta.fuenteNombre || 'Referencia nutricional';
      fuenteWrap.innerHTML = `
        <a href="${url}" target="_blank" rel="noopener noreferrer" class="recipe-source-link">
          <span>🌐 Ver receta de referencia en ${nom}</span>
          <span aria-hidden="true">→</span>
        </a>
      `;
    }

    // Tarjeta de YouTube con diseño y espacio
    const videoSection = document.getElementById('detalle-video-section');
    const videoWrap = document.getElementById('detalle-video-wrapper');
    if (videoSection && videoWrap) {
      const query = encodeURIComponent(receta.youtubeBusqueda || `${receta.titulo} receta`);
      const ytUrl = receta.youtubeUrl || `https://www.youtube.com/results?search_query=${query}`;
      videoSection.classList.remove('hidden');
      videoWrap.innerHTML = `
        <a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="youtube-cta-card">
          <div class="youtube-cta-card__left">
            <span class="youtube-cta-card__play" aria-hidden="true">▶</span>
            <div>
              <span class="youtube-cta-card__title">Ver tutorial en YouTube</span>
              <span class="youtube-cta-card__sub">Búsqueda directa paso a paso</span>
            </div>
          </div>
          <span aria-hidden="true">↗</span>
        </a>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     4. INICIALIZACIÓN Y OBSERVADORES LIGEROS
     ------------------------------------------------------------------------ */
  function init() {
    renderizarFiltroElectrodomesticos();
    cerrarPestanasIngredientes();

    document.getElementById('btn-limpiar-electros')?.addEventListener('click', () => {
      electrosActivos.clear();
      renderizarFiltroElectrodomesticos();
      aplicarFiltroElectrodomesticos();
    });

    // Reaplica el filtro de electrodomésticos cuando cambian los resultados
    const resCont = document.getElementById('contenedor-resultados-recetas');
    if (resCont) {
      const obsRes = new MutationObserver(() => aplicarFiltroElectrodomesticos());
      obsRes.observe(resCont, { childList: true, subtree: true });
    }

    // Actualiza la guía de cocción, fuente y YouTube al abrir una receta
    const detTitulo = document.getElementById('detalle-titulo');
    if (detTitulo) {
      const obsDet = new MutationObserver(() => actualizarDetalleExtra());
      obsDet.observe(detTitulo, { childList: true, characterData: true, subtree: true });
    }

    // Al volver a la vista de recetario, cierra las pestañas
    const viewRec = document.getElementById('view-recetario');
    if (viewRec) {
      const obsView = new MutationObserver(() => {
        if (viewRec.classList.contains('active')) {
          cerrarPestanasIngredientes();
          aplicarFiltroElectrodomesticos();
        }
      });
      obsView.observe(viewRec, { attributes: true, attributeFilter: ['class'] });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();