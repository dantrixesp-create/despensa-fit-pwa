/* ==========================================================================
   MIDA - MOTOR DE LISTA DE COMPRA Y SUPERMERCADOS (LOGOS SIN 400 + DATA-CAT)
   ========================================================================== */

(() => {
  'use strict';

  const app = window.DespensaApp;
  if (!app) {
    console.warn('DespensaApp no está cargado. Asegúrate de incluir js/app.js antes de js/app-super.js');
    return;
  }

  const {
    estado,
    guardarEstado,
    actualizarContadoresHeader,
    lanzarParticulas,
    mostrarToast,
    navegarA
  } = app;

  const COLORES_CADENA = {
    mercadona: { bg: '#007A33', text: '#FFFFFF', label: 'MERCADONA' },
    lidl:      { bg: '#0050AA', text: '#FFE500', label: 'LIDL' },
    dia:       { bg: '#D6001C', text: '#FFFFFF', label: 'DIA' },
    carrefour: { bg: '#004E9E', text: '#FFFFFF', label: 'Carrefour' },
    spar:      { bg: '#00703C', text: '#FFFFFF', label: 'SPAR' },
    alcampo:   { bg: '#D71920', text: '#FFFFFF', label: 'Alcampo' }
  };

  function obtenerLogoLocalCadena(cadenaId, nombre) {
    if (window.SuperModal && typeof window.SuperModal.crearLogoBadgeFallback === 'function') {
      return window.SuperModal.crearLogoBadgeFallback(cadenaId, nombre);
    }
    const cfg = COLORES_CADENA[cadenaId] || {
      bg: '#101A15',
      text: '#FFFFFF',
      label: String(nombre || 'SUPER').toUpperCase()
    };
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 116 32">' +
      '<rect width="116" height="32" rx="8" fill="' + cfg.bg + '"/>' +
      '<text x="58" y="21" font-family="Plus Jakarta Sans,Arial,sans-serif" font-weight="900" font-size="12" letter-spacing="0.4" text-anchor="middle" fill="' + cfg.text + '">' +
      cfg.label + '</text></svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  function detectarCatVisual(nombre) {
    if (window.SuperModal && typeof window.SuperModal.detectarCategoriaVisual === 'function') {
      return window.SuperModal.detectarCategoriaVisual(nombre).clave;
    }
    const t = normalizarTexto(nombre || '');
    if (/(yogur|skyr|kefir|queso|leche|lacteo|cuajada|batido|nata|postre)/.test(t)) return 'lacteo';
    if (/(pollo|pavo|atun|salmon|caballa|sardina|clara|huevo|carne|jamon|tofu|proteina|lomo|merluza|garbanzo|lenteja)/.test(t)) return 'proteina';
    if (/(aguacate|nuez|nueces|almendra|cacahuete|aceite|semilla|chia|pistacho|crema)/.test(t)) return 'grasa';
    return 'despensa';
  }

  function anadirItemCompra(texto, ingredienteId = null) {
    const limpio = String(texto || '').trim();
    if (!limpio) return false;

    const yaExiste = estado.listaCompra.some(
      (item) => !item.comprado && normalizarTexto(item.texto) === normalizarTexto(limpio)
    );
    if (yaExiste) return false;

    estado.listaCompra.unshift({
      id: Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      texto: limpio,
      ingredienteId: ingredienteId,
      comprado: false
    });

    guardarEstado();
    actualizarContadoresHeader();
    return true;
  }

  function renderizarListaCompra() {
    const ul = document.getElementById('lista-compra-items');
    if (!ul) return;
    ul.innerHTML = '';

    if (estado.listaCompra.length === 0) {
      ul.innerHTML = '<li class="empty-state">Tu lista de la compra está vacía. Añade productos arriba o desde cualquier receta.</li>';
      return;
    }

    estado.listaCompra.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'shopping-item' + (item.comprado ? ' checked' : '');
      li.innerHTML =
        '<div class="shopping-item__left">' +
          '<span class="check-item__box">' + (item.comprado ? '✓' : '') + '</span>' +
          '<span class="shopping-item__label">' + item.texto + '</span>' +
        '</div>' +
        '<button type="button" class="shopping-item__del" aria-label="Eliminar producto">×</button>';

      li.querySelector('.shopping-item__left').addEventListener('click', () => {
        item.comprado = !item.comprado;
        guardarEstado();
        actualizarContadoresHeader();
        renderizarListaCompra();
      });

      li.querySelector('.shopping-item__del').addEventListener('click', () => {
        estado.listaCompra = estado.listaCompra.filter((x) => x.id !== item.id);
        guardarEstado();
        actualizarContadoresHeader();
        renderizarListaCompra();
      });

      ul.appendChild(li);
    });
  }

  function renderizarBarraLogosSuper() {
    const contenedor = document.getElementById('filtro-cadenas-super');
    if (!contenedor) return;
    contenedor.innerHTML = '';

    const btnTodos = document.createElement('button');
    btnTodos.type = 'button';
    btnTodos.className = 'filter-pill' + (estado.superCadena === 'todos' ? ' active' : '');
    btnTodos.dataset.super = 'todos';
    btnTodos.textContent = 'Todos';
    btnTodos.addEventListener('click', () => {
      estado.superCadena = 'todos';
      renderizarBarraLogosSuper();
      renderizarBuscadorSuper();
    });
    contenedor.appendChild(btnTodos);

    Object.values(CADENAS_SUPERMERCADO).forEach((cadena) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'super-logo-pill' + (estado.superCadena === cadena.id ? ' active' : '');
      btn.dataset.super = cadena.id;
      btn.setAttribute('aria-label', cadena.nombre);

      const img = document.createElement('img');
      img.className = 'super-logo-pill__img';
      img.src = obtenerLogoLocalCadena(cadena.id, cadena.nombre);
      img.alt = cadena.nombre;
      img.loading = 'lazy';

      btn.appendChild(img);
      btn.addEventListener('click', () => {
        estado.superCadena = cadena.id;
        renderizarBarraLogosSuper();
        renderizarBuscadorSuper();
      });
      contenedor.appendChild(btn);
    });
  }

  function abrirBuscadorConFiltros(filtros) {
    estado.superFiltros = filtros;
    estado.superCadena = 'todos';
    estado.superCategoria = 'todos';
    estado.superBusqueda = '';

    const inputSuper = document.getElementById('input-buscar-super');
    const btnClearSuper = document.getElementById('btn-limpiar-busqueda-super');
    if (inputSuper) inputSuper.value = '';
    if (btnClearSuper) btnClearSuper.classList.add('hidden');

    document.querySelectorAll('#filtro-categorias-super .filter-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.catSuper === 'todos');
    });

    navegarA('buscador');
  }

  function renderizarBuscadorSuper() {
    const boxBridge = document.getElementById('super-filtro-receta-box');
    const chipsContenedor = document.getElementById('super-chips-buscados');
    const countLabel = document.getElementById('super-count-label');
    const listaResultados = document.getElementById('resultados-supermercado');

    if (!boxBridge || !chipsContenedor || !listaResultados) return;

    const hayFiltros = estado.superFiltros.length > 0;
    boxBridge.classList.toggle('hidden', !hayFiltros);

    chipsContenedor.innerHTML = '';
    estado.superFiltros.forEach((f, idx) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'selected-chip';
      chip.innerHTML = '<span>' + f.nombre + '</span><span class="selected-chip__remove">×</span>';
      chip.addEventListener('click', () => {
        estado.superFiltros.splice(idx, 1);
        renderizarBuscadorSuper();
      });
      chipsContenedor.appendChild(chip);
    });

    const resultados = buscarEnSupermercados({
      productosExtra: estado.productosSuperExtra,
      filtros: estado.superFiltros,
      cadena: estado.superCadena,
      categoria: estado.superCategoria,
      textoBusqueda: estado.superBusqueda
    });

    if (countLabel) {
      countLabel.textContent =
        resultados.length === 1 ? '1 opción saludable' : resultados.length + ' opciones saludables';
    }

    listaResultados.innerHTML = '';

    if (resultados.length === 0) {
      listaResultados.innerHTML =
        '<div class="empty-state">No hay productos que coincidan con ese filtro. Prueba a seleccionar "Todos" o añade el producto desde el botón superior.</div>';
      return;
    }

    resultados.forEach((prod, idx) => {
      const cadenaInfo = CADENAS_SUPERMERCADO[prod.supermercado] || {
        id: prod.supermercado,
        nombre: prod.supermercado
      };

      const evalScore =
        window.SuperModal && typeof window.SuperModal.calcularNutriScoreHonesto === 'function'
          ? window.SuperModal.calcularNutriScoreHonesto(prod)
          : null;
      const miniScoreHtml = evalScore
        ? '<span class="super-card__mini-score score-bg-' + evalScore.letra + '" title="Nutri-Score Honesto: ' + evalScore.letra + '">' + evalScore.letra + '</span>'
        : '';

      const esPersonalizado = Boolean(prod.esPersonalizado);
      const precioTexto = Number(prod.precio).toFixed(2).replace('.', ',') + ' €';
      const metaPartes = [prod.formato, prod.precioUnidad].filter(Boolean).join(' · ');
      const catVisual = detectarCatVisual(prod.nombre);

      const card = document.createElement('article');
      card.className = 'super-card';
      card.dataset.prodId = prod.id;
      card.dataset.catVisual = catVisual;
      card.style.setProperty('--stagger-index', String(Math.min(idx, 12)));

      card.innerHTML =
        '<div class="super-card__header">' +
          '<div class="super-card__badges">' +
            '<span class="super-card__logo-wrap" title="' + cadenaInfo.nombre + '">' +
              '<img class="super-card__logo-img" src="' + obtenerLogoLocalCadena(prod.supermercado, cadenaInfo.nombre) + '" alt="' + cadenaInfo.nombre + '" loading="lazy">' +
            '</span>' +
            miniScoreHtml +
            (esPersonalizado ? '<span class="super-badge--custom">Guardado por ti</span>' : '') +
          '</div>' +
          '<div class="super-card__price-box">' +
            '<span class="super-card__price">' + precioTexto + '</span>' +
            '<button type="button" class="btn-add-super-list" aria-label="Añadir a lista de compra">+ Lista</button>' +
            (esPersonalizado ? '<button type="button" class="btn-del-super-custom" aria-label="Borrar producto propio">×</button>' : '') +
          '</div>' +
        '</div>' +
        '<h3 class="super-card__title">' + prod.nombre + '</h3>' +
        (metaPartes ? '<div class="super-card__meta">' + metaPartes + '</div>' : '') +
        (prod.etiquetaSalud ? '<div class="super-card__health">' + prod.etiquetaSalud + '</div>' : '');

      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-add-super-list, .btn-del-super-custom')) return;
        if (window.SuperModal && typeof window.SuperModal.abrirProducto === 'function') {
          window.SuperModal.abrirProducto(prod);
        }
      });

      const btnAdd = card.querySelector('.btn-add-super-list');
      btnAdd.addEventListener('click', (e) => {
        e.stopPropagation();
        const textoCompra = prod.nombre + ' (' + cadenaInfo.nombre + ')';
        if (anadirItemCompra(textoCompra, prod.ingredienteId || null)) {
          lanzarParticulas(btnAdd, ['✨', '✓']);
          mostrarToast('Añadido a tu lista');
        } else {
          mostrarToast('Ya lo tenías apuntado en tu lista');
        }
      });

      if (esPersonalizado) {
        card.querySelector('.btn-del-super-custom').addEventListener('click', (e) => {
          e.stopPropagation();
          estado.productosSuperExtra = estado.productosSuperExtra.filter((x) => x.id !== prod.id);
          guardarEstado();
          renderizarBuscadorSuper();
          mostrarToast('Producto propio eliminado');
        });
      }

      listaResultados.appendChild(card);
    });
  }

  function registrarEventosSuper() {
    document.getElementById('btn-anadir-faltantes')?.addEventListener('click', (e) => {
      const receta = CATALOGO_RECETAS.find((r) => r.id === estado.recetaActivaId);
      if (!receta) return;
      const faltantes = receta.ingredientes.filter(
        (i) => !estado.ingredientesSeleccionados.includes(i.id)
      );
      const aAnadir = faltantes.length > 0 ? faltantes : receta.ingredientes;

      let agregados = 0;
      aAnadir.forEach((item) => {
        const info = obtenerIngredientePorId(item.id);
        if (anadirItemCompra(info.nombre, item.id)) agregados++;
      });

      if (agregados > 0) {
        lanzarParticulas(e.currentTarget, ['✨', '✓']);
        mostrarToast('Añadidos ' + agregados + ' ingredientes a la lista');
      } else {
        mostrarToast('Esos ingredientes ya estaban en tu lista');
      }
    });

    document.getElementById('btn-buscar-en-super')?.addEventListener('click', () => {
      const receta = CATALOGO_RECETAS.find((r) => r.id === estado.recetaActivaId);
      if (!receta) return;
      const filtros = receta.ingredientes.map((item) => {
        const info = obtenerIngredientePorId(item.id);
        return { id: item.id, nombre: info.nombre };
      });
      abrirBuscadorConFiltros(filtros);
    });

    document.getElementById('form-anadir-compra')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('input-nuevo-item-compra');
      if (!input) return;
      if (anadirItemCompra(input.value)) {
        lanzarParticulas(e.submitter || input, ['✨']);
        input.value = '';
        renderizarListaCompra();
        mostrarToast('Producto añadido');
      }
    });

    document.getElementById('btn-borrar-comprados')?.addEventListener('click', () => {
      estado.listaCompra = estado.listaCompra.filter((item) => !item.comprado);
      guardarEstado();
      actualizarContadoresHeader();
      renderizarListaCompra();
      mostrarToast('Productos tachados eliminados');
    });

    document.getElementById('btn-buscar-lista-super')?.addEventListener('click', () => {
      const pendientes = estado.listaCompra.filter((item) => !item.comprado);
      if (pendientes.length === 0) {
        mostrarToast('No tienes productos pendientes en la lista');
        return;
      }
      const filtros = pendientes.map((item) => ({
        id: item.ingredienteId || null,
        nombre: item.texto
      }));
      abrirBuscadorConFiltros(filtros);
    });

    const inputSuper = document.getElementById('input-buscar-super');
    const btnClearSuper = document.getElementById('btn-limpiar-busqueda-super');

    inputSuper?.addEventListener('input', (e) => {
      estado.superBusqueda = e.target.value;
      btnClearSuper?.classList.toggle('hidden', !estado.superBusqueda);
      renderizarBuscadorSuper();
    });

    btnClearSuper?.addEventListener('click', () => {
      estado.superBusqueda = '';
      if (inputSuper) inputSuper.value = '';
      btnClearSuper.classList.add('hidden');
      renderizarBuscadorSuper();
    });

    document.getElementById('btn-limpiar-filtro-super')?.addEventListener('click', () => {
      estado.superFiltros = [];
      renderizarBuscadorSuper();
    });

    document.querySelectorAll('#filtro-categorias-super .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        estado.superCategoria = btn.dataset.catSuper || 'todos';
        document.querySelectorAll('#filtro-categorias-super .filter-pill').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        renderizarBuscadorSuper();
      });
    });

    document.getElementById('form-nuevo-super')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const cadena = document.getElementById('super-nuevo-cadena')?.value || 'mercadona';
      const categoria = document.getElementById('super-nuevo-categoria')?.value || 'meriendas';
      const nombre = document.getElementById('super-nuevo-nombre')?.value.trim();
      const precioRaw = parseFloat(document.getElementById('super-nuevo-precio')?.value);
      const formato = document.getElementById('super-nuevo-formato')?.value.trim();
      const nota = document.getElementById('super-nuevo-nota')?.value.trim();

      if (!nombre || Number.isNaN(precioRaw) || precioRaw <= 0) return;

      estado.productosSuperExtra.unshift({
        id: 'custom-' + Date.now(),
        ingredienteId: null,
        categoriaSuper: categoria,
        supermercado: cadena,
        nombre: nombre,
        formato: formato || 'Unidad / Pack',
        precio: Number(precioRaw.toFixed(2)),
        precioUnidad: '',
        etiquetaSalud: nota || 'Añadido desde tienda',
        etiquetasBusqueda: [nombre],
        esPersonalizado: true
      });

      guardarEstado();
      e.target.reset();
      const box = document.getElementById('box-nuevo-producto-super');
      if (box) box.open = false;

      renderizarBuscadorSuper();
      lanzarParticulas(e.submitter || box, ['✨', '✓']);
      mostrarToast('Producto guardado en tu buscador');
    });
  }

  app.renderizarListaCompra = renderizarListaCompra;
  app.renderizarBarraLogosSuper = renderizarBarraLogosSuper;
  app.renderizarBuscadorSuper = renderizarBuscadorSuper;
  app.registrarEventosSuper = registrarEventosSuper;
})();
