/* ==========================================================================
   DESPENSA FIT - MOTOR PRINCIPAL (PARTE 1: CORE, PORTADA Y RECETARIO)
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'despensa_fit_v3';

  const COLORES_META_TEMA = {
    emerald: '#00B87C',
    coral: '#FF5E3A',
    ocean: '#0088FF',
    berry: '#9333EA'
  };

  /* ------------------------------------------------------------------------
     ESTADO GLOBAL DE LA APLICACIÓN
     ------------------------------------------------------------------------ */
  const estado = {
    vistaActual: 'home',
    historial: [],
    tema: 'emerald',
    nombreUsuario: 'Chef',
    ingredientesSeleccionados: [],
    busquedaIngrediente: '',
    filtroModo: 'todos',
    recetaActivaId: null,
    multiplicador: 1,
    favoritos: [],
    listaCompra: [],
    fotosPersonalizadas: {},
    productosSuperExtra: [],
    superFiltros: [],
    superCadena: 'todos',
    superCategoria: 'todos',
    superBusqueda: '',
    wakeLock: null
  };

  /* ------------------------------------------------------------------------
     PERSISTENCIA LOCAL (LOCALSTORAGE)
     ------------------------------------------------------------------------ */
  function cargarEstadoGuardado() {
    try {
      const raw =
        localStorage.getItem(STORAGE_KEY) ||
        localStorage.getItem('despensa_fit_v2') ||
        localStorage.getItem('despensa_fit_v1');
      if (!raw) return;
      const guardado = JSON.parse(raw);
      if (guardado.tema) estado.tema = guardado.tema;
      if (guardado.nombreUsuario) estado.nombreUsuario = guardado.nombreUsuario;
      if (Array.isArray(guardado.favoritos)) estado.favoritos = guardado.favoritos;
      if (Array.isArray(guardado.listaCompra)) estado.listaCompra = guardado.listaCompra;
      if (guardado.fotosPersonalizadas && typeof guardado.fotosPersonalizadas === 'object') {
        estado.fotosPersonalizadas = guardado.fotosPersonalizadas;
      }
      if (Array.isArray(guardado.productosSuperExtra)) {
        estado.productosSuperExtra = guardado.productosSuperExtra;
      }
    } catch (e) {
      console.warn('No se pudo leer el almacenamiento local:', e);
    }
  }

  function guardarEstado() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          tema: estado.tema,
          nombreUsuario: estado.nombreUsuario,
          favoritos: estado.favoritos,
          listaCompra: estado.listaCompra,
          fotosPersonalizadas: estado.fotosPersonalizadas,
          productosSuperExtra: estado.productosSuperExtra
        })
      );
    } catch (e) {
      console.warn('No se pudo guardar en almacenamiento local:', e);
    }
  }

  /* ------------------------------------------------------------------------
     PERSONALIZACIÓN (TEMAS VIVOS + SALUDO DINÁMICO + MÉTRICAS HUB)
     ------------------------------------------------------------------------ */
  function aplicarTema(temaId) {
    const valido = COLORES_META_TEMA[temaId] ? temaId : 'emerald';
    estado.tema = valido;
    document.documentElement.setAttribute('data-theme', valido);

    const metaTheme = document.getElementById('meta-theme-color');
    if (metaTheme) {
      metaTheme.setAttribute('content', COLORES_META_TEMA[valido]);
    }

    document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeBtn === valido);
    });
  }

  function actualizarHubHome() {
    const inicial = document.getElementById('hub-user-initial');
    if (inicial) {
      inicial.textContent = (estado.nombreUsuario || 'C').charAt(0).toUpperCase();
    }

    const statRecetas = document.getElementById('home-stat-recetas');
    if (statRecetas && typeof CATALOGO_RECETAS !== 'undefined') {
      statRecetas.textContent = String(CATALOGO_RECETAS.length);
    }

    const statCompra = document.getElementById('home-stat-compra');
    if (statCompra) {
      statCompra.textContent = String(estado.listaCompra.filter((i) => !i.comprado).length);
    }
  }

  function actualizarSaludoPersonalizado() {
    const saludoBtn = document.getElementById('texto-saludo-usuario');
    const subtituloHora = document.getElementById('home-time-greeting');

    if (saludoBtn) {
      saludoBtn.textContent = `¡Hola, ${estado.nombreUsuario}! ✏️`;
    }

    if (subtituloHora) {
      const hora = new Date().getHours();
      if (hora >= 6 && hora < 13) {
        subtituloHora.textContent = '☀️ Buenos días · ¿Qué desayunamos o preparamos?';
      } else if (hora >= 13 && hora < 20) {
        subtituloHora.textContent = '⚡ Buenas tardes · Energía y buen sabor';
      } else {
        subtituloHora.textContent = '🌙 Buenas noches · Cena rápida o capricho';
      }
    }

    actualizarHubHome();
  }

  function editarNombreUsuario(evento) {
    const nuevo = window.prompt('¿Cómo quieres que te salude la app?', estado.nombreUsuario);
    if (nuevo === null) return;
    const limpio = nuevo.trim().slice(0, 22);
    estado.nombreUsuario = limpio || 'Chef';
    guardarEstado();
    actualizarSaludoPersonalizado();
    if (evento) lanzarParticulas(evento.currentTarget, ['✨', '💚', '🔥']);
    mostrarToast(`¡Listo, ${estado.nombreUsuario}!`);
  }

  /* ------------------------------------------------------------------------
     ANIMACIÓN DE PARTÍCULAS Y TOAST
     ------------------------------------------------------------------------ */
  function lanzarParticulas(elementoOrigen, emojis = ['✨', '💚', '⚡']) {
    const capa = document.getElementById('particles-layer');
    if (!capa || !elementoOrigen) return;

    const rect = elementoOrigen.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    for (let i = 0; i < 8; i++) {
      const span = document.createElement('span');
      span.className = 'particle-item';
      span.textContent = emojis[i % emojis.length];

      const angulo = (Math.PI * 2 * i) / 8 + (Math.random() * 0.4 - 0.2);
      const distancia = 42 + Math.random() * 44;
      const dx = `${Math.round(Math.cos(angulo) * distancia)}px`;
      const dy = `${Math.round(Math.sin(angulo) * distancia - 16)}px`;
      const rot = `${Math.round(Math.random() * 60 - 30)}deg`;

      span.style.left = `${x}px`;
      span.style.top = `${y}px`;
      span.style.setProperty('--dx', dx);
      span.style.setProperty('--dy', dy);
      span.style.setProperty('--rot', rot);

      capa.appendChild(span);
      setTimeout(() => span.remove(), 900);
    }
  }

  let toastTimeout = null;

  function mostrarToast(mensaje) {
    const toast = document.getElementById('toast-notificacion');
    if (!toast) return;
    toast.textContent = mensaje;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }

  /* ------------------------------------------------------------------------
     UTILIDADES DE FORMATEO
     ------------------------------------------------------------------------ */
  function formatearCantidad(cantidad, multiplicador) {
    const total = Number((cantidad * multiplicador).toFixed(2));
    if (total === 0.25) return '¼';
    if (total === 0.5) return '½';
    if (total === 0.75) return '¾';
    if (total === 1.5) return '1 ½';
    return String(total).replace('.', ',');
  }

  function obtenerImagenReceta(receta) {
    return estado.fotosPersonalizadas[receta.id] || receta.imagen || IMAGEN_FALLBACK_RECETA;
  }

  function obtenerInfoModo(modo) {
    if (modo === 'calorico') {
      return {
        etiquetaCorta: '🔥 Calórico',
        etiquetaLarga: '🔥 Modo Calórico',
        claseBadgeCard: 'recipe-card__badge--calorico',
        claseDetalle: 'is-calorico'
      };
    }
    if (modo === 'capricho') {
      return {
        etiquetaCorta: '🍪 Capricho',
        etiquetaLarga: '🍪 Modo Capricho',
        claseBadgeCard: 'recipe-card__badge--capricho',
        claseDetalle: 'is-capricho'
      };
    }
    return {
      etiquetaCorta: '🥗 Déficit',
      etiquetaLarga: '🥗 Modo Déficit',
      claseBadgeCard: 'recipe-card__badge--deficit',
      claseDetalle: ''
    };
  }

  function actualizarContadoresHeader() {
    const badgeFav = document.getElementById('contador-favoritos');
    const badgeCompra = document.getElementById('contador-compra');
    if (badgeFav) badgeFav.textContent = String(estado.favoritos.length);
    if (badgeCompra) {
      const pendientes = estado.listaCompra.filter((item) => !item.comprado).length;
      badgeCompra.textContent = String(pendientes);
    }
    actualizarHubHome();
  }

  /* ------------------------------------------------------------------------
     NAVEGACIÓN ENTRE PANTALLAS
     ------------------------------------------------------------------------ */
  const TITULOS_VISTA = {
    home: 'Despensa Fit',
    recetario: 'Recetario Inteligente',
    detalle: 'Detalle de Receta',
    compra: 'Lista de la Compra',
    buscador: 'Buscador de Súper'
  };

  function navegarA(vistaDestino, { guardarEnHistorial = true } = {}) {
    if (vistaDestino !== 'detalle' && estado.wakeLock) {
      liberarWakeLock();
    }

    if (guardarEnHistorial && estado.vistaActual !== vistaDestino) {
      estado.historial.push(estado.vistaActual);
    }

    estado.vistaActual = vistaDestino;

    document.querySelectorAll('.view').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${vistaDestino}`);
    });

    const btnVolver = document.getElementById('btn-volver');
    const headerTitle = document.getElementById('header-title');

    if (btnVolver) {
      btnVolver.classList.toggle('hidden', vistaDestino === 'home');
    }
    if (headerTitle) {
      headerTitle.textContent = TITULOS_VISTA[vistaDestino] || 'Despensa Fit';
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (vistaDestino === 'recetario') {
      renderizarCategoriasIngredientes();
      renderizarBandejaSeleccionados();
      renderizarResultadosRecetas();
    } else if (vistaDestino === 'compra') {
      window.DespensaApp?.renderizarListaCompra?.();
    } else if (vistaDestino === 'buscador') {
      window.DespensaApp?.renderizarBarraLogosSuper?.();
      window.DespensaApp?.renderizarBuscadorSuper?.();
    }
  }

  function volverAtras() {
    const anterior = estado.historial.pop() || 'home';
    navegarA(anterior, { guardarEnHistorial: false });
  }

  /* ------------------------------------------------------------------------
     PANTALLA 2: SELECTOR DE INGREDIENTES Y FILTRADO DE RECETAS
     ------------------------------------------------------------------------ */
  function toggleIngrediente(ingredienteId) {
    const idx = estado.ingredientesSeleccionados.indexOf(ingredienteId);
    if (idx === -1) {
      estado.ingredientesSeleccionados.push(ingredienteId);
    } else {
      estado.ingredientesSeleccionados.splice(idx, 1);
    }
    renderizarCategoriasIngredientes();
    renderizarBandejaSeleccionados();
    renderizarResultadosRecetas();
  }

  function renderizarBandejaSeleccionados() {
    const bandeja = document.getElementById('bandeja-seleccionados');
    const contenedorChips = document.getElementById('chips-seleccionados');
    const numSpan = document.getElementById('num-seleccionados');

    if (!bandeja || !contenedorChips || !numSpan) return;

    const total = estado.ingredientesSeleccionados.length;
    numSpan.textContent = String(total);
    bandeja.classList.toggle('hidden', total === 0);

    contenedorChips.innerHTML = '';
    estado.ingredientesSeleccionados.forEach((id) => {
      const ing = obtenerIngredientePorId(id);
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'selected-chip';
      chip.innerHTML = `<span>${ing.icono} ${ing.nombre}</span><span class="selected-chip__remove">×</span>`;
      chip.addEventListener('click', () => toggleIngrediente(id));
      contenedorChips.appendChild(chip);
    });
  }

  function renderizarCategoriasIngredientes() {
    const contenedor = document.getElementById('contenedor-categorias-ingredientes');
    if (!contenedor) return;

    const termino = normalizarTexto(estado.busquedaIngrediente);
    const hayBusqueda = termino.length > 0;

    contenedor.innerHTML = '';

    CATALOGO_INGREDIENTES.forEach((categoria) => {
      const itemsFiltrados = categoria.items.filter((item) =>
        coincideIngredienteConBusqueda(item, termino)
      );

      if (hayBusqueda && itemsFiltrados.length === 0) return;

      const details = document.createElement('details');
      details.className = 'ing-category';
      if (hayBusqueda || categoria.abiertaPorDefecto) {
        details.open = true;
      }

      const seleccionadosEnCat = categoria.items.filter((i) =>
        estado.ingredientesSeleccionados.includes(i.id)
      ).length;

      const badgeTexto =
        seleccionadosEnCat > 0
          ? `${seleccionadosEnCat} sel.`
          : `${itemsFiltrados.length}`;

      details.innerHTML = `
        <summary class="ing-category__header">
          <span class="ing-category__title">${categoria.icono} ${categoria.nombre}</span>
          <span class="ing-category__count">${badgeTexto}</span>
        </summary>
        <div class="ing-chips-grid"></div>
      `;

      const grid = details.querySelector('.ing-chips-grid');
      itemsFiltrados.forEach((item) => {
        const estaSeleccionado = estado.ingredientesSeleccionados.includes(item.id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `ing-chip${estaSeleccionado ? ' selected' : ''}`;
        btn.innerHTML = `<span>${item.icono}</span><span>${item.nombre}</span>`;
        btn.addEventListener('click', () => toggleIngrediente(item.id));
        grid.appendChild(btn);
      });

      contenedor.appendChild(details);
    });
  }

  function crearTarjetaReceta(receta, infoMatch, indiceAnimacion = 0) {
    const esFav = estado.favoritos.includes(receta.id);
    const modoInfo = obtenerInfoModo(receta.modo);

    const card = document.createElement('article');
    card.className = 'recipe-card';
    card.style.setProperty('--stagger-index', String(Math.min(indiceAnimacion, 10)));

    let badgeMatchHtml = '';
    if (infoMatch && estado.ingredientesSeleccionados.length > 0) {
      if (infoMatch.faltantes.length === 0) {
        badgeMatchHtml = `<div class="recipe-card__match recipe-card__match--exact">✓ Tienes todos los ingredientes (${infoMatch.coinciden}/${infoMatch.total})</div>`;
      } else if (infoMatch.faltantes.length === 1) {
        const faltanteObj = obtenerIngredientePorId(infoMatch.faltantes[0]);
        badgeMatchHtml = `<div class="recipe-card__match recipe-card__match--missing">Te falta solo: ${faltanteObj.nombre}</div>`;
      } else {
        badgeMatchHtml = `<div class="recipe-card__match">Tienes ${infoMatch.coinciden} de ${infoMatch.total} ingredientes</div>`;
      }
    }

    card.innerHTML = `
      <div class="recipe-card__img-wrap">
        <img class="recipe-card__img" src="${obtenerImagenReceta(receta)}" alt="${receta.titulo}" loading="lazy">
        <span class="recipe-card__badge ${modoInfo.claseBadgeCard}">
          ${modoInfo.etiquetaCorta}
        </span>
        <button type="button" class="recipe-card__fav" aria-label="Favorito">${esFav ? '♥' : '♡'}</button>
      </div>
      <div class="recipe-card__body">
        <h4 class="recipe-card__title">${receta.titulo}</h4>
        <div class="recipe-card__meta">
          <span>⏱ ${receta.tiempo}</span>
          <span>📊 ${receta.dificultad}</span>
        </div>
        ${badgeMatchHtml}
      </div>
    `;

    const img = card.querySelector('img');
    img.addEventListener('error', () => {
      img.src = IMAGEN_FALLBACK_RECETA;
    });

    const btnFav = card.querySelector('.recipe-card__fav');
    btnFav.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorito(receta.id, btnFav);
      renderizarResultadosRecetas();
    });

    card.addEventListener('click', () => abrirDetalleReceta(receta.id));
    return card;
  }

  function renderizarResultadosRecetas() {
    const grupoExactas = document.getElementById('grupo-exactas');
    const listaExactas = document.getElementById('lista-recetas-exactas');
    const countExactas = document.getElementById('count-exactas');

    const grupoCasi = document.getElementById('grupo-casi');
    const listaCasi = document.getElementById('lista-recetas-casi');
    const countCasi = document.getElementById('count-casi');

    const grupoExplorar = document.getElementById('grupo-explorar');
    const tituloExplorar = document.getElementById('titulo-grupo-explorar');
    const listaExplorar = document.getElementById('lista-recetas-explorar');

    if (!listaExactas || !listaCasi || !listaExplorar) return;

    const recetasFiltradas = CATALOGO_RECETAS.filter((receta) => {
      if (estado.filtroModo === 'deficit') return receta.modo === 'deficit';
      if (estado.filtroModo === 'calorico') return receta.modo === 'calorico';
      if (estado.filtroModo === 'capricho') return receta.modo === 'capricho';
      if (estado.filtroModo === 'favoritos') return estado.favoritos.includes(receta.id);
      return true;
    });

    const haySeleccion = estado.ingredientesSeleccionados.length > 0;

    listaExactas.innerHTML = '';
    listaCasi.innerHTML = '';
    listaExplorar.innerHTML = '';

    if (!haySeleccion) {
      grupoExactas.classList.add('hidden');
      grupoCasi.classList.add('hidden');
      grupoExplorar.classList.remove('hidden');

      tituloExplorar.innerHTML = `Recetas disponibles <span class="count-pill">${recetasFiltradas.length}</span>`;

      if (recetasFiltradas.length === 0) {
        listaExplorar.innerHTML = `<div class="empty-state">No hay recetas en esta categoría todavía.</div>`;
        return;
      }

      recetasFiltradas.forEach((receta, idx) => {
        listaExplorar.appendChild(crearTarjetaReceta(receta, null, idx));
      });
      return;
    }

    const exactas = [];
    const casi = [];
    const resto = [];

    recetasFiltradas.forEach((receta) => {
      const idsNecesarios = receta.ingredientes.map((i) => i.id);
      const coinciden = idsNecesarios.filter((id) =>
        estado.ingredientesSeleccionados.includes(id)
      ).length;
      const faltantes = idsNecesarios.filter(
        (id) => !estado.ingredientesSeleccionados.includes(id)
      );

      const infoMatch = {
        coinciden,
        total: idsNecesarios.length,
        faltantes
      };

      if (faltantes.length === 0) {
        exactas.push({ receta, infoMatch });
      } else if (faltantes.length === 1) {
        casi.push({ receta, infoMatch });
      } else if (coinciden > 0) {
        resto.push({ receta, infoMatch });
      }
    });

    casi.sort((a, b) => b.infoMatch.coinciden - a.infoMatch.coinciden);
    resto.sort((a, b) => b.infoMatch.coinciden - a.infoMatch.coinciden);

    grupoExactas.classList.toggle('hidden', exactas.length === 0);
    countExactas.textContent = String(exactas.length);
    exactas.forEach(({ receta, infoMatch }, idx) => {
      listaExactas.appendChild(crearTarjetaReceta(receta, infoMatch, idx));
    });

    grupoCasi.classList.toggle('hidden', casi.length === 0);
    countCasi.textContent = String(casi.length);
    casi.forEach(({ receta, infoMatch }, idx) => {
      listaCasi.appendChild(crearTarjetaReceta(receta, infoMatch, idx));
    });

    grupoExplorar.classList.remove('hidden');
    tituloExplorar.innerHTML = `Otras recetas con alguno de tus ingredientes <span class="count-pill">${resto.length}</span>`;

    if (exactas.length === 0 && casi.length === 0 && resto.length === 0) {
      listaExplorar.innerHTML = `<div class="empty-state">Ninguna receta coincide con esa combinación exacta. Prueba a quitar algún ingrediente o cambia el filtro superior.</div>`;
    } else {
      resto.forEach(({ receta, infoMatch }, idx) => {
        listaExplorar.appendChild(crearTarjetaReceta(receta, infoMatch, idx));
      });
    }
  }

  /* ------------------------------------------------------------------------
     PANTALLA 3: FICHA DETALLADA DE RECETA Y MODO COCINA
     ------------------------------------------------------------------------ */
  function abrirDetalleReceta(recetaId) {
    const receta = CATALOGO_RECETAS.find((r) => r.id === recetaId);
    if (!receta) return;

    estado.recetaActivaId = recetaId;
    estado.multiplicador = 1;

    document.querySelectorAll('.serving-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mult === '1');
    });

    const img = document.getElementById('detalle-imagen');
    img.src = obtenerImagenReceta(receta);
    img.alt = receta.titulo;
    img.onerror = () => {
      img.src = IMAGEN_FALLBACK_RECETA;
    };

    const badgeModo = document.getElementById('detalle-badge-modo');
    const modoInfo = obtenerInfoModo(receta.modo);
    badgeModo.textContent = modoInfo.etiquetaLarga;
    badgeModo.className = `detail-badge ${modoInfo.claseDetalle}`.trim();

    document.getElementById('detalle-titulo').textContent = receta.titulo;
    document.getElementById('detalle-descripcion').textContent = receta.descripcion;
    document.getElementById('detalle-tiempo').textContent = receta.tiempo;
    document.getElementById('detalle-dificultad').textContent = receta.dificultad;
    document.getElementById('detalle-enfoque').textContent = receta.enfoque;

    actualizarBotonFavoritoDetalle();
    renderizarIngredientesDetalle(receta);
    renderizarCondimentosDetalle(receta);
    renderizarPasosDetalle(receta);
    renderizarVideoDetalle(receta);

    navegarA('detalle');
  }

  function cambiarFotoRecetaActiva() {
    if (!estado.recetaActivaId) return;
    const receta = CATALOGO_RECETAS.find((r) => r.id === estado.recetaActivaId);
    if (!receta) return;

    const actual = estado.fotosPersonalizadas[receta.id] || '';
    const nuevaUrl = window.prompt(
      'Pega la URL de la nueva foto para esta receta (déjalo vacío para restaurar la original):',
      actual
    );

    if (nuevaUrl === null) return;

    const limpia = nuevaUrl.trim();
    if (!limpia) {
      delete estado.fotosPersonalizadas[receta.id];
      mostrarToast('Foto original restaurada');
    } else {
      estado.fotosPersonalizadas[receta.id] = limpia;
      mostrarToast('Foto actualizada ✓');
    }

    guardarEstado();
    const img = document.getElementById('detalle-imagen');
    if (img) img.src = obtenerImagenReceta(receta);
  }

  function renderizarIngredientesDetalle(receta) {
    const lista = document.getElementById('detalle-ingredientes');
    if (!lista) return;
    lista.innerHTML = '';

    receta.ingredientes.forEach((item) => {
      const info = obtenerIngredientePorId(item.id);
      const cantidadStr = formatearCantidad(item.cantidad, estado.multiplicador);
      const notaStr = item.nota ? ` (${item.nota})` : '';
      const loTengo = estado.ingredientesSeleccionados.includes(item.id);

      const li = document.createElement('li');
      li.className = 'check-item';
      li.innerHTML = `
        <span class="check-item__box" aria-hidden="true"></span>
        <span class="check-item__text">
          <span class="check-item__qty">${cantidadStr} ${item.unidad}</span> de ${info.nombre}${notaStr}
        </span>
        ${!loTengo && estado.ingredientesSeleccionados.length > 0 ? '<span class="check-item__status">Falta</span>' : ''}
      `;

      li.addEventListener('click', () => {
        li.classList.toggle('checked');
        const box = li.querySelector('.check-item__box');
        box.textContent = li.classList.contains('checked') ? '✓' : '';
      });

      lista.appendChild(li);
    });
  }

  function renderizarCondimentosDetalle(receta) {
    const lista = document.getElementById('detalle-condimentos');
    const count = document.getElementById('detalle-condimentos-count');
    if (!lista || !count) return;

    const condimentos = receta.condimentos || [];
    count.textContent = String(condimentos.length);
    lista.innerHTML = '';

    condimentos.forEach((texto) => {
      const li = document.createElement('li');
      li.textContent = texto;
      lista.appendChild(li);
    });
  }

  function renderizarPasosDetalle(receta) {
    const lista = document.getElementById('detalle-pasos');
    if (!lista) return;
    lista.innerHTML = '';

    receta.pasos.forEach((paso, index) => {
      const li = document.createElement('li');
      li.className = 'step-item';
      li.innerHTML = `
        <span class="step-item__num">${index + 1}</span>
        <p class="step-item__text">${paso}</p>
      `;
      li.addEventListener('click', () => {
        li.classList.toggle('done');
        if (li.classList.contains('done')) {
          lanzarParticulas(li.querySelector('.step-item__num'), ['✓', '✨']);
        }
      });
      lista.appendChild(li);
    });
  }

  function renderizarVideoDetalle(receta) {
    const secVideo = document.getElementById('detalle-video-section');
    const wrapper = document.getElementById('detalle-video-wrapper');
    if (!secVideo || !wrapper) return;

    if (receta.youtubeId) {
      secVideo.classList.remove('hidden');
      wrapper.className = 'video-container';
      wrapper.innerHTML = `
        <iframe
          src="https://www.youtube-nocookie.com/embed/${receta.youtubeId}"
          title="Vídeo tutorial: ${receta.titulo}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          loading="lazy">
        </iframe>
      `;
    } else if (receta.youtubeBusqueda) {
      secVideo.classList.remove('hidden');
      wrapper.className = '';
      const urlBusqueda = `https://www.youtube.com/results?search_query=${encodeURIComponent(receta.youtubeBusqueda)}`;
      wrapper.innerHTML = `
        <a href="${urlBusqueda}" target="_blank" rel="noopener noreferrer" class="btn-secondary-vivid btn-full" style="text-decoration:none;">
          ▶️ Ver vídeo paso a paso en YouTube
        </a>
      `;
    } else {
      secVideo.classList.add('hidden');
      wrapper.innerHTML = '';
    }
  }

  function toggleFavorito(recetaId, elementoOrigen = null) {
    const idx = estado.favoritos.indexOf(recetaId);
    if (idx === -1) {
      estado.favoritos.push(recetaId);
      if (elementoOrigen) lanzarParticulas(elementoOrigen, ['♥', '💖', '✨']);
      mostrarToast('Guardada en favoritas ♥');
    } else {
      estado.favoritos.splice(idx, 1);
      mostrarToast('Quitada de favoritas');
    }
    guardarEstado();
    actualizarContadoresHeader();
    actualizarBotonFavoritoDetalle();
  }

  function actualizarBotonFavoritoDetalle() {
    const btn = document.getElementById('btn-toggle-favorito');
    if (!btn || !estado.recetaActivaId) return;
    const esFav = estado.favoritos.includes(estado.recetaActivaId);
    btn.textContent = esFav ? '♥' : '♡';
  }

  /* ------------------------------------------------------------------------
     SCREEN WAKE LOCK (EVITA QUE EL IPHONE SE BLOQUEE AL COCINAR)
     ------------------------------------------------------------------------ */
  async function gestionarWakeLock(activar) {
    const toggle = document.getElementById('toggle-wakelock');
    if (!('wakeLock' in navigator)) {
      if (toggle) toggle.checked = false;
      mostrarToast('Tu navegador no soporta bloqueo de pantalla');
      return;
    }

    if (activar) {
      try {
        estado.wakeLock = await navigator.wakeLock.request('screen');
        mostrarToast('Pantalla activa mientras cocinas');
      } catch (err) {
        if (toggle) toggle.checked = false;
        mostrarToast('No se pudo activar pantalla fija');
      }
    } else {
      liberarWakeLock();
    }
  }

  function liberarWakeLock() {
    if (estado.wakeLock) {
      estado.wakeLock.release().catch(() => {});
      estado.wakeLock = null;
    }
    const toggle = document.getElementById('toggle-wakelock');
    if (toggle) toggle.checked = false;
  }

  /* ------------------------------------------------------------------------
     PUENTE COMPARTIDO PARA js/app-super.js
     ------------------------------------------------------------------------ */
  window.DespensaApp = {
    estado,
    guardarEstado,
    actualizarContadoresHeader,
    lanzarParticulas,
    mostrarToast,
    navegarA
  };

  /* ------------------------------------------------------------------------
     INICIALIZACIÓN Y EVENTOS (CORE, PORTADA Y RECETARIO)
     ------------------------------------------------------------------------ */
  function registrarEventosCore() {
    document.getElementById('btn-volver')?.addEventListener('click', volverAtras);
    document.getElementById('card-go-recetario')?.addEventListener('click', () => navegarA('recetario'));
    document.getElementById('card-go-buscador')?.addEventListener('click', () => navegarA('buscador'));
    document.getElementById('btn-ir-compra')?.addEventListener('click', () => navegarA('compra'));
    document.getElementById('home-stat-btn-compra')?.addEventListener('click', () => navegarA('compra'));

    // Personalización de tema vivo y saludo
    document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        aplicarTema(btn.dataset.themeBtn);
        guardarEstado();
        lanzarParticulas(btn, ['🎨', '✨']);
      });
    });

    document.getElementById('btn-editar-nombre')?.addEventListener('click', editarNombreUsuario);

    // Accesos rápidos por objetivo desde la portada
    document.querySelectorAll('[data-quick-modo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const modo = btn.dataset.quickModo;
        estado.filtroModo = modo;
        document.querySelectorAll('[data-filtro-modo]').forEach((b) => {
          b.classList.toggle('active', b.dataset.filtroModo === modo);
        });
        navegarA('recetario');
      });
    });

    document.getElementById('btn-ir-favoritos')?.addEventListener('click', () => {
      estado.filtroModo = 'favoritos';
      document.querySelectorAll('[data-filtro-modo]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.filtroModo === 'favoritos');
      });
      navegarA('recetario');
    });

    document.getElementById('btn-receta-aleatoria')?.addEventListener('click', (e) => {
      const pool = CATALOGO_RECETAS;
      if (pool.length === 0) return;
      lanzarParticulas(e.currentTarget, ['🎲', '🔥', '🥗']);
      const aleatoria = pool[Math.floor(Math.random() * pool.length)];
      abrirDetalleReceta(aleatoria.id);
    });

    const inputBuscar = document.getElementById('input-buscar-ingrediente');
    const btnLimpiarBusqueda = document.getElementById('btn-limpiar-busqueda');

    inputBuscar?.addEventListener('input', (e) => {
      estado.busquedaIngrediente = e.target.value;
      btnLimpiarBusqueda?.classList.toggle('hidden', !estado.busquedaIngrediente);
      renderizarCategoriasIngredientes();
    });

    btnLimpiarBusqueda?.addEventListener('click', () => {
      estado.busquedaIngrediente = '';
      if (inputBuscar) inputBuscar.value = '';
      btnLimpiarBusqueda.classList.add('hidden');
      renderizarCategoriasIngredientes();
    });

    document.getElementById('btn-limpiar-ingredientes')?.addEventListener('click', () => {
      estado.ingredientesSeleccionados = [];
      renderizarCategoriasIngredientes();
      renderizarBandejaSeleccionados();
      renderizarResultadosRecetas();
    });

    document.querySelectorAll('[data-filtro-modo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        estado.filtroModo = btn.dataset.filtroModo;
        document.querySelectorAll('[data-filtro-modo]').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        renderizarResultadosRecetas();
      });
    });

    document.getElementById('btn-toggle-favorito')?.addEventListener('click', (e) => {
      if (estado.recetaActivaId) toggleFavorito(estado.recetaActivaId, e.currentTarget);
    });

    document.getElementById('btn-cambiar-foto')?.addEventListener('click', cambiarFotoRecetaActiva);

    document.querySelectorAll('.serving-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        estado.multiplicador = Number(btn.dataset.mult) || 1;
        document.querySelectorAll('.serving-btn').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        const receta = CATALOGO_RECETAS.find((r) => r.id === estado.recetaActivaId);
        if (receta) renderizarIngredientesDetalle(receta);
      });
    });

    document.getElementById('toggle-wakelock')?.addEventListener('change', (e) => {
      gestionarWakeLock(e.target.checked);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    cargarEstadoGuardado();
    aplicarTema(estado.tema);
    actualizarSaludoPersonalizado();
    actualizarContadoresHeader();
    registrarEventosCore();
    window.DespensaApp?.registrarEventosSuper?.();

    // Puente para abrir una receta directamente desde la pre-portada
    window.abrirRecetaDesdePreportada = (recetaId) => abrirDetalleReceta(recetaId);
  });
})();