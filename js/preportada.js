/* ==========================================================================
   DESPENSA FIT - MICRO-ARCHIVO: PRE-PORTADA DINÁMICA (CARRUSEL 20s SIN REPETIR)
   ========================================================================== */

(() => {
  'use strict';

  const DURACION_SLIDE_MS = 20000; // 20 segundos por foto
  const MAX_SLIDES_SESION = 6;
  const STORAGE_ULTIMAS = 'despensa_fit_preportada_vistas_v1';

  const CONFIG_MOMENTOS = {
    desayuno: {
      saludo: 'Buenos días',
      badge: '☀️ Momento desayuno',
      subtitulo: 'Empieza el día con energía y una idea lista en minutos.',
      palabrasClave: ['tortita', 'tostada', 'avena', 'baked', 'crepe', 'huev', 'desayun', 'café', 'cafe'],
      idsPrioritarios: [
        'tortitas-avena-platano',
        'tostadas-aguacate-huevo-pavo',
        'baked-oats-avena-horneada-chocolate',
        'tostadas-tortilla-francesa-salmon-aguacate'
      ]
    },
    comida: {
      saludo: 'Buenas tardes',
      badge: '🍽️ Momento comida',
      subtitulo: 'Platos completos y equilibrados para rendir el resto del día.',
      palabrasClave: ['arroz', 'pasta', 'poke', 'pollo', 'ternera', 'ensalada', 'lenteja', 'garbanzo', 'salmón', 'salmon'],
      idsPrioritarios: [
        'arroz-salteado-pollo-verduras',
        'poke-bowl-salmon-arroz-aguacate',
        'arroz-ternera-aguacate-huevo',
        'pasta-bolonesa-ternera-queso'
      ]
    },
    merienda: {
      saludo: 'Buenas tardes',
      badge: '🥣 Momento merienda',
      subtitulo: 'Opciones rápidas, saciantes y con buen sabor para recargar pilas.',
      palabrasClave: ['bol', 'yogur', 'mousse', 'crepe', 'queso batido', 'skyr', 'granola', 'batido', 'fruta', 'fresa', 'plátano', 'platano'],
      idsPrioritarios: [
        'bol-queso-batido-frutos-rojos',
        'mousse-proteica-cacao-queso-batido',
        'bol-yogur-griego-granola-cacahuete-platano',
        'crepes-dulces-crema-cacahuete-fresas'
      ]
    },
    cena: {
      saludo: 'Buenas noches',
      badge: '🌙 Momento cena',
      subtitulo: 'Cenas ligeras o caprichos caseros para cerrar el día como toca.',
      palabrasClave: ['salmón', 'salmon', 'pizza', 'calabacín', 'calabacin', 'quesadilla', 'tortilla', 'wrap', 'fajita', 'crema', 'cena', 'atún', 'atun', 'revuelto'],
      idsPrioritarios: [
        'salmon-horno-patata-brocoli',
        'pizza-fit-tortilla-trigo',
        'calabacin-relleno-atun-queso',
        'quesadilla-xxl-ternera-queso'
      ]
    }
  };

  let slidesActivas = [];
  let indiceActual = 0;
  let intervaloId = null;
  let relojId = null;
  let momentoActual = 'desayuno';

  function obtenerMomentoActual() {
    const ahora = new Date();
    const minutosTotales = ahora.getHours() * 60 + ahora.getMinutes();

    if (minutosTotales >= 360 && minutosTotales < 780) return 'desayuno';  // 06:00 - 12:59
    if (minutosTotales >= 780 && minutosTotales < 990) return 'comida';    // 13:00 - 16:29
    if (minutosTotales >= 990 && minutosTotales < 1200) return 'merienda'; // 16:30 - 19:59
    return 'cena';                                                         // 20:00 - 05:59
  }

  function barajar(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function leerHistorialVistas() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_ULTIMAS) || '{}');
      return typeof raw === 'object' && raw !== null ? raw : {};
    } catch {
      return {};
    }
  }

  function guardarHistorialVistas(momento, idsMostrados) {
    try {
      const historial = leerHistorialVistas();
      historial[momento] = idsMostrados.slice(0, MAX_SLIDES_SESION);
      localStorage.setItem(STORAGE_ULTIMAS, JSON.stringify(historial));
    } catch (e) {
      console.warn('No se pudo guardar el historial de portada:', e);
    }
  }

  function seleccionarSlidesVariadas(momento) {
    const config = CONFIG_MOMENTOS[momento];
    const catalogo = typeof CATALOGO_RECETAS !== 'undefined' ? CATALOGO_RECETAS : [];
    const conImagen = catalogo.filter((r) => Boolean(r && r.imagen));

    if (conImagen.length === 0) return [];

    // Pool del momento: IDs prioritarios + recetas que encajan por palabras clave
    const poolMomentoMap = new Map();

    config.idsPrioritarios.forEach((id) => {
      const found = conImagen.find((r) => r.id === id);
      if (found) poolMomentoMap.set(found.id, found);
    });

    conImagen.forEach((r) => {
      const texto = `${r.titulo || ''} ${r.descripcion || ''} ${r.enfoque || ''}`.toLowerCase();
      if (config.palabrasClave.some((kw) => texto.includes(kw))) {
        poolMomentoMap.set(r.id, r);
      }
    });

    let poolMomento = Array.from(poolMomentoMap.values());

    // Si el pool del momento es pequeño, completamos con el resto del catálogo
    if (poolMomento.length < MAX_SLIDES_SESION) {
      const resto = conImagen.filter((r) => !poolMomentoMap.has(r.id));
      poolMomento = poolMomento.concat(barajar(resto));
    }

    // Separamos las que NO salieron en la última sesión para evitar repetir siempre las mismas
    const historial = leerHistorialVistas();
    const vistasAntes = new Set(Array.isArray(historial[momento]) ? historial[momento] : []);

    const nuevas = barajar(poolMomento.filter((r) => !vistasAntes.has(r.id)));
    const repetidas = barajar(poolMomento.filter((r) => vistasAntes.has(r.id)));

    const seleccion = [...nuevas, ...repetidas].slice(0, MAX_SLIDES_SESION);
    guardarHistorialVistas(momento, seleccion.map((r) => r.id));

    return seleccion;
  }

  function actualizarReloj() {
    const el = document.getElementById('preportada-reloj');
    if (!el) return;
    const ahora = new Date();
    const hh = String(ahora.getHours()).padStart(2, '0');
    const mm = String(ahora.getMinutes()).padStart(2, '0');
    el.textContent = `${hh}:${mm}`;
  }

  function construirSlides() {
    momentoActual = obtenerMomentoActual();
    const config = CONFIG_MOMENTOS[momentoActual];
    slidesActivas = seleccionarSlidesVariadas(momentoActual);

    const saludoEl = document.getElementById('preportada-saludo');
    const badgeEl = document.getElementById('preportada-momento');
    const subEl = document.getElementById('preportada-sub');

    if (saludoEl) saludoEl.textContent = config.saludo;
    if (badgeEl) badgeEl.textContent = config.badge;
    if (subEl) subEl.textContent = config.subtitulo;

    const slidesWrap = document.getElementById('preportada-slides');
    const progressWrap = document.getElementById('preportada-progress');
    if (!slidesWrap || !progressWrap) return;

    slidesWrap.innerHTML = '';
    progressWrap.innerHTML = '';

    slidesActivas.forEach((receta, idx) => {
      const div = document.createElement('div');
      div.className = 'preportada-slide';
      div.style.backgroundImage = `url("${receta.imagen}")`;
      slidesWrap.appendChild(div);

      const seg = document.createElement('button');
      seg.type = 'button';
      seg.className = 'preportada-seg';
      seg.setAttribute('aria-label', `Ver foto ${idx + 1}: ${receta.titulo}`);
      seg.innerHTML = '<span class="preportada-seg__fill"></span>';
      seg.addEventListener('click', () => {
        mostrarSlide(idx);
        reiniciarTemporizador();
      });
      progressWrap.appendChild(seg);
    });
  }

  function mostrarSlide(nuevoIndice) {
    if (slidesActivas.length === 0) return;
    indiceActual = (nuevoIndice + slidesActivas.length) % slidesActivas.length;
    const receta = slidesActivas[indiceActual];

    const slidesEls = document.querySelectorAll('.preportada-slide');
    slidesEls.forEach((el, i) => {
      if (i === indiceActual) {
        el.classList.remove('is-active');
        void el.offsetWidth; // Reinicia animación Ken Burns de 20s
        el.classList.add('is-active');
      } else {
        el.classList.remove('is-active');
      }
    });

    const segs = document.querySelectorAll('.preportada-seg');
    segs.forEach((seg, i) => {
      seg.classList.remove('is-active', 'is-done');
      if (i < indiceActual) {
        seg.classList.add('is-done');
      } else if (i === indiceActual) {
        void seg.offsetWidth; // Reinicia barra de progreso de 20s
        seg.classList.add('is-active');
      }
    });

    const card = document.getElementById('preportada-recipe-card');
    const titleEl = document.getElementById('preportada-recipe-title');
    const btnVer = document.getElementById('btn-preportada-ver-receta');

    if (card && titleEl) {
      card.classList.add('is-switching');
      setTimeout(() => {
        titleEl.textContent = receta.titulo;
        if (btnVer) btnVer.dataset.recetaId = receta.id;
        card.classList.remove('is-switching');
      }, 240);
    }
  }

  function reiniciarTemporizador() {
    clearInterval(intervaloId);
    intervaloId = setInterval(() => {
      // Al acabar el ciclo completo, volvemos a barajar para no repetir el mismo orden
      if (indiceActual + 1 >= slidesActivas.length) {
        construirSlides();
        mostrarSlide(0);
      } else {
        mostrarSlide(indiceActual + 1);
      }
    }, DURACION_SLIDE_MS);
  }

  function cerrarPreportada() {
    const overlay = document.getElementById('preportada-overlay');
    if (!overlay) return;
    overlay.classList.add('is-hidden');
    clearInterval(intervaloId);
    clearInterval(relojId);
  }

  function abrirPreportada() {
    const overlay = document.getElementById('preportada-overlay');
    if (!overlay) return;
    actualizarReloj();
    construirSlides();
    overlay.classList.remove('is-hidden');
    mostrarSlide(0);
    reiniciarTemporizador();
    clearInterval(relojId);
    relojId = setInterval(actualizarReloj, 15000);
  }

  function inicializar() {
    const overlay = document.getElementById('preportada-overlay');
    if (!overlay) return;

    document.getElementById('btn-preportada-entrar')?.addEventListener('click', cerrarPreportada);

    document.getElementById('btn-preportada-ver-receta')?.addEventListener('click', (e) => {
      const recetaId = e.currentTarget.dataset.recetaId;
      cerrarPreportada();
      if (recetaId && typeof window.abrirRecetaDesdePreportada === 'function') {
        window.abrirRecetaDesdePreportada(recetaId);
      }
    });

    document.getElementById('btn-abrir-preportada')?.addEventListener('click', abrirPreportada);

    abrirPreportada();
  }

  document.addEventListener('DOMContentLoaded', inicializar);
})();