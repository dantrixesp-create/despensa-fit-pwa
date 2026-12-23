/* ==========================================================================
   PASO 1B: ICONOS VECTORIALES OFFLINE (ESTILO LUCIDE) + MODO CLARO / OSCURO
   Sustituye los emojis de la UI por iconos SVG lineales uniformes (1.75 px).
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_TEMA = 'mida_tema_ui_v1';

  const SVG_ATTRS =
    'class="mida-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

  const ICONOS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    sunrise: '<path d="M12 2v8"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m8 6 4-4 4 4"/><path d="M16 18a4 4 0 0 0-8 0"/>',
    sunset: '<path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    heartFilled: '<path fill="currentColor" d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    store: '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    cookie: '<path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    barChart: '<line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    package: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/>',
    bowl: '<path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z"/><path d="M7 21h10"/>',
    wheat: '<path d="M2 22 16 8"/><path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/><path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/><path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z"/>',
    droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
    wind: '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',
    layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    beef: '<circle cx="12.5" cy="8.5" r="2.5"/><path d="M12.5 2a6.5 6.5 0 0 0-6.22 4.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3A6.5 6.5 0 0 0 12.5 2Z"/>',
    cup: '<path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8"/><path d="M5 8h14"/><path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0"/><path d="m12 8 1-6h2"/>'
  };

  const MAPA_EMOJIS = {
    '🌙': 'moon',
    '🌅': 'sunrise',
    '🌇': 'sunset',
    '🌆': 'sunset',
    '☀️': 'sun',
    '☀': 'sun',
    '🔆': 'sun',
    '❤️': 'heartFilled',
    '❤': 'heartFilled',
    '♥': 'heartFilled',
    '♡': 'heart',
    '🛒': 'cart',
    '🔍': 'search',
    '✏️': 'pencil',
    '✏': 'pencil',
    '🥗': 'leaf',
    '🏪': 'store',
    '🔥': 'flame',
    '🍪': 'cookie',
    '⚡': 'zap',
    '✨': 'sparkles',
    '⏱️': 'clock',
    '⏱': 'clock',
    '⏰': 'clock',
    '📊': 'barChart',
    '🎯': 'target',
    '🍽️': 'utensils',
    '🍽': 'utensils',
    '📷': 'camera',
    '🧂': 'package',
    '🔄': 'refresh',
    '🌐': 'globe',
    '🥣': 'bowl',
    '🍲': 'bowl',
    '🥘': 'bowl',
    '☕': 'cup',
    '🥩': 'beef',
    '🌾': 'wheat',
    '🥑': 'leaf',
    '🥦': 'leaf',
    '🥛': 'droplet',
    '🍳': 'flame',
    '💨': 'wind',
    '🥪': 'layers',
    '🥤': 'cup'
  };

  const ETIQUETAS_IGNORADAS = new Set([
    'SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'SVG', 'TITLE'
  ]);

  const REGEX_EMOJI = new RegExp(
    Object.keys(MAPA_EMOJIS)
      .sort((a, b) => b.length - a.length)
      .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('|'),
    'gu'
  );

  function crearSvg(nombre) {
    const template = document.createElement('template');
    template.innerHTML = `<svg ${SVG_ATTRS} data-icon="${nombre}">${ICONOS[nombre] || ''}</svg>`;
    return template.content.firstElementChild;
  }

  function leerTemaInicial() {
    try {
      const guardado = localStorage.getItem(STORAGE_TEMA);
      if (guardado === 'dark' || guardado === 'light') return guardado;
    } catch {}
    return 'light';
  }

  function actualizarBotonTema(tema) {
    const btn = document.getElementById('btn-theme-toggle');
    if (!btn) return;
    btn.innerHTML = '';
    btn.appendChild(crearSvg(tema === 'dark' ? 'sun' : 'moon'));
    btn.setAttribute(
      'aria-label',
      tema === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
    );
    btn.setAttribute(
      'title',
      tema === 'dark' ? 'Activar modo Claro de Mercado' : 'Activar modo Cocina Nocturna'
    );
  }

  function aplicarTema(tema) {
    document.documentElement.setAttribute('data-theme', tema);
    const metaTheme = document.getElementById('meta-theme-color');
    if (metaTheme) metaTheme.setAttribute('content', tema === 'dark' ? '#0D1210' : '#F3F5F2');
    try {
      localStorage.setItem(STORAGE_TEMA, tema);
    } catch {}
    actualizarBotonTema(tema);
  }

  function procesarNodoTexto(nodo) {
    const texto = nodo.nodeValue;
    if (!texto || !REGEX_EMOJI.test(texto)) return;
    REGEX_EMOJI.lastIndex = 0;

    const padre = nodo.parentElement;
    if (!padre || ETIQUETAS_IGNORADAS.has(padre.tagName) || padre.closest('svg')) return;

    const frag = document.createDocumentFragment();
    let ultimoIndice = 0;
    let match;

    while ((match = REGEX_EMOJI.exec(texto)) !== null) {
      if (match.index > ultimoIndice) {
        frag.appendChild(document.createTextNode(texto.slice(ultimoIndice, match.index)));
      }
      const clave = MAPA_EMOJIS[match[0]];
      if (clave && ICONOS[clave]) {
        frag.appendChild(crearSvg(clave));
      } else {
        frag.appendChild(document.createTextNode(match[0]));
      }
      ultimoIndice = match.index + match[0].length;
    }

    if (ultimoIndice < texto.length) {
      frag.appendChild(document.createTextNode(texto.slice(ultimoIndice)));
    }

    nodo.replaceWith(frag);
  }

  function reemplazarEmojisEn(raiz) {
    if (!raiz) return;
    if (raiz.nodeType === Node.TEXT_NODE) {
      procesarNodoTexto(raiz);
      return;
    }
    if (raiz.nodeType !== Node.ELEMENT_NODE && raiz.nodeType !== Node.DOCUMENT_NODE) return;
    if (raiz.tagName && ETIQUETAS_IGNORADAS.has(raiz.tagName)) return;

    const walker = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const p = node.parentElement;
        if (!p || ETIQUETAS_IGNORADAS.has(p.tagName) || p.closest('svg')) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodos = [];
    while (walker.nextNode()) nodos.push(walker.currentNode);
    nodos.forEach(procesarNodoTexto);
  }

  // Aplicamos el tema de inmediato para evitar parpadeo blanco
  aplicarTema(leerTemaInicial());

  function iniciar() {
    actualizarBotonTema(leerTemaInicial());

    const btnTema = document.getElementById('btn-theme-toggle');
    if (btnTema) {
      btnTema.addEventListener('click', () => {
        const actual = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        aplicarTema(actual === 'dark' ? 'light' : 'dark');
      });
    }

    let ocupado = false;
    const limpiar = (el) => {
      if (ocupado) return;
      ocupado = true;
      try {
        reemplazarEmojisEn(el);
      } finally {
        ocupado = false;
      }
    };

    limpiar(document.body);

    const observer = new MutationObserver((mutaciones) => {
      if (ocupado) return;
      ocupado = true;
      try {
        mutaciones.forEach((m) => {
          if (m.type === 'characterData') {
            procesarNodoTexto(m.target);
          } else {
            m.addedNodes.forEach((n) => reemplazarEmojisEn(n));
          }
        });
      } finally {
        ocupado = false;
      }
    });

    observer.observe(document.body, {
      childList: true,
      characterData: true,
      subtree: true
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();