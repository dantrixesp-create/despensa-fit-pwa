/* ==========================================================================
   MIDA — TEMPORIZADOR VISUAL (ARRASTRABLE, REDIMENSIONABLE, MINIMIZABLE),
   FIX DE PASOS/PARTÍCULAS, ESCÁNER EAN Y LINKS LIMPIOS
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- 1. LIMPIEZA DE PARTÍCULAS SUELTAS Y NÚMEROS DUPLICADOS ---------- */
  function limpiarParticulasHuerfanas() {
    const layer = document.getElementById('particles-layer');
    if (layer) {
      layer.style.display = 'none';
      layer.innerHTML = '';
    }
  }

  function limpiarNumerosDuplicadosEnPasos() {
    document.querySelectorAll('#detalle-pasos li').forEach((li) => {
      if (li.dataset.midaNumClean === '1') return;
      li.dataset.midaNumClean = '1';
      Array.from(li.children).forEach((child) => {
        if (child.classList.contains('mida-step-timer-btn')) return;
        const txt = (child.textContent || '').trim();
        if (/^\d{1,2}\.?$/.test(txt)) {
          child.style.display = 'none';
        }
      });
    });
  }

  /* ---------- 2. TEMPORIZADOR VISUAL INTERACTIVO ---------- */
  const CIRC = 2 * Math.PI * 54; // radio 54
  let timerInterval = null;
  let timerTotal = 0;
  let timerRestante = 0;
  let timerPausado = false;
  let timerLabel = '';
  let timerModo = 'normal'; // 'mini' | 'normal' | 'large'
  let timerMinimizado = false;
  let timerPos = null; // { left, top } cuando se arrastra

  function formatearTiempo(seg) {
    const sTot = Math.max(0, seg);
    const h = Math.floor(sTot / 3600);
    const m = Math.floor((sTot % 3600) / 60);
    const s = sTot % 60;
    if (h > 0) {
      return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function pitidoFin() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [880, 1174].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.value = 0.09;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.22);
        osc.stop(ctx.currentTime + i * 0.22 + 0.18);
      });
      setTimeout(() => ctx.close(), 700);
    } catch (e) {}
  }

  function aplicarPosicionTimer(el) {
    if (timerMinimizado) {
      el.style.left = '';
      el.style.top = '';
      el.style.right = '18px';
      el.style.bottom = '18px';
      el.style.transform = '';
      return;
    }
    if (timerPos) {
      el.style.left = timerPos.left + 'px';
      el.style.top = timerPos.top + 'px';
      el.style.right = '';
      el.style.bottom = '';
      el.style.transform = 'none';
    } else {
      el.style.left = '50%';
      el.style.top = '50%';
      el.style.right = '';
      el.style.bottom = '';
      el.style.transform = 'translate(-50%, -50%)';
    }
  }

  function habilitarArrastre(el, handle) {
    let arrastrando = false;
    let startX = 0;
    let startY = 0;
    let initLeft = 0;
    let initTop = 0;

    handle.addEventListener('pointerdown', (e) => {
      if (timerMinimizado || e.target.closest('button')) return;
      arrastrando = true;
      const rect = el.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      initLeft = rect.left;
      initTop = rect.top;
      handle.setPointerCapture(e.pointerId);
      el.classList.add('is-dragging');
    });

    handle.addEventListener('pointermove', (e) => {
      if (!arrastrando) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const maxX = Math.max(8, window.innerWidth - el.offsetWidth - 8);
      const maxY = Math.max(8, window.innerHeight - el.offsetHeight - 8);
      timerPos = {
        left: Math.min(maxX, Math.max(8, initLeft + dx)),
        top: Math.min(maxY, Math.max(8, initTop + dy))
      };
      aplicarPosicionTimer(el);
    });

    const finArrastre = () => {
      if (!arrastrando) return;
      arrastrando = false;
      el.classList.remove('is-dragging');
    };

    handle.addEventListener('pointerup', finArrastre);
    handle.addEventListener('pointercancel', finArrastre);
  }

  function crearOActualizarDOMTimer() {
    let el = document.getElementById('mida-timer-float');
    if (timerRestante <= 0 && !timerInterval) {
      if (el) el.remove();
      return;
    }

    if (!el) {
      el = document.createElement('div');
      el.id = 'mida-timer-float';
      el.className = 'mida-timer-float';
      el.innerHTML =
        '<div class="mida-timer-head" id="mida-timer-drag">' +
          '<span class="mida-timer-title" id="mida-timer-label">Temporizador</span>' +
          '<div class="mida-timer-head-actions">' +
            '<button type="button" id="mida-timer-size" title="Cambiar tamaño">⤢</button>' +
            '<button type="button" id="mida-timer-min" title="Segundo plano">–</button>' +
            '<button type="button" id="mida-timer-stop" title="Cerrar">×</button>' +
          '</div>' +
        '</div>' +
        '<div class="mida-timer-body">' +
          '<div class="mida-timer-ring-wrap">' +
            '<svg class="mida-timer-svg" viewBox="0 0 120 120">' +
              '<circle class="mida-timer-bg" cx="60" cy="60" r="54"></circle>' +
              '<circle class="mida-timer-fg" id="mida-timer-ring" cx="60" cy="60" r="54"></circle>' +
            '</svg>' +
            '<div class="mida-timer-digits" id="mida-timer-txt">00:00</div>' +
          '</div>' +
          '<div class="mida-timer-controls">' +
            '<button type="button" id="mida-timer-minus" title="Restar 10s">-10s</button>' +
            '<button type="button" id="mida-timer-toggle" class="is-primary" title="Pausar/Reanudar">❚❚</button>' +
            '<button type="button" id="mida-timer-plus" title="Añadir 30s">+30s</button>' +
            '<button type="button" id="mida-timer-reset" title="Reiniciar">↺</button>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="mida-timer-mini-pill" id="mida-timer-restore">' +
          '<span id="mida-timer-mini-txt">00:00</span>' +
          '<span>⤢</span>' +
        '</button>';

      document.body.appendChild(el);
      habilitarArrastre(el, el.querySelector('#mida-timer-drag'));

      el.querySelector('#mida-timer-toggle').addEventListener('click', () => {
        timerPausado = !timerPausado;
        actualizarVistaTimer();
      });
      el.querySelector('#mida-timer-plus').addEventListener('click', () => {
        timerRestante += 30;
        timerTotal = Math.max(timerTotal, timerRestante);
        actualizarVistaTimer();
      });
      el.querySelector('#mida-timer-minus').addEventListener('click', () => {
        timerRestante = Math.max(1, timerRestante - 10);
        actualizarVistaTimer();
      });
      el.querySelector('#mida-timer-reset').addEventListener('click', () => {
        timerRestante = timerTotal;
        timerPausado = false;
        actualizarVistaTimer();
      });
      el.querySelector('#mida-timer-size').addEventListener('click', () => {
        const orden = ['normal', 'large', 'mini'];
        timerModo = orden[(orden.indexOf(timerModo) + 1) % orden.length];
        actualizarVistaTimer();
      });
      el.querySelector('#mida-timer-min').addEventListener('click', () => {
        timerMinimizado = true;
        actualizarVistaTimer();
      });
      el.querySelector('#mida-timer-restore').addEventListener('click', () => {
        timerMinimizado = false;
        actualizarVistaTimer();
      });
      el.querySelector('#mida-timer-stop').addEventListener('click', () => {
        clearInterval(timerInterval);
        timerInterval = null;
        timerRestante = 0;
        el.remove();
      });
    }

    actualizarVistaTimer();
  }

  function actualizarVistaTimer() {
    const el = document.getElementById('mida-timer-float');
    if (!el) return;

    el.dataset.size = timerModo;
    el.classList.toggle('is-minimized', timerMinimizado);
    el.classList.toggle('is-paused', timerPausado);
    aplicarPosicionTimer(el);

    const texto = formatearTiempo(timerRestante);
    const txt = el.querySelector('#mida-timer-txt');
    const miniTxt = el.querySelector('#mida-timer-mini-txt');
    const lbl = el.querySelector('#mida-timer-label');
    const toggle = el.querySelector('#mida-timer-toggle');
    const ring = el.querySelector('#mida-timer-ring');

    if (txt) txt.textContent = texto;
    if (miniTxt) miniTxt.textContent = texto;
    if (lbl) lbl.textContent = timerLabel ? 'Temporizador · ' + timerLabel : 'Temporizador';
    if (toggle) toggle.textContent = timerPausado ? '▶' : '❚❚';
    if (ring) {
      ring.style.strokeDasharray = String(CIRC);
      const ratio = timerTotal > 0 ? Math.max(0, Math.min(1, timerRestante / timerTotal)) : 0;
      ring.style.strokeDashoffset = String(CIRC * (1 - ratio));
    }
  }

  function iniciarTemporizador(segundos, label) {
    clearInterval(timerInterval);
    timerTotal = segundos;
    timerRestante = segundos;
    timerPausado = false;
    timerMinimizado = false;
    timerLabel = label || '';
    timerPos = null; // aparece centrado en pantalla
    crearOActualizarDOMTimer();

    timerInterval = setInterval(() => {
      if (timerPausado) return;
      timerRestante--;
      if (timerRestante <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerRestante = 0;
        pitidoFin();
        if (window.DespensaApp && window.DespensaApp.mostrarToast) {
          window.DespensaApp.mostrarToast('¡Tiempo completado!');
        }
        const el = document.getElementById('mida-timer-float');
        if (el) el.remove();
      } else {
        actualizarVistaTimer();
      }
    }, 1000);
  }

  function inyectarTemporizadoresEnPasos() {
    const pasos = document.querySelectorAll('#detalle-pasos li');
    if (!pasos.length) return;
    const regex = /(\d+)\s*(segundos?|seg\.?|minutos?|min\.?|horas?)/i;

    pasos.forEach((li) => {
      if (li.dataset.midaTimerReady === '1') return;
      li.dataset.midaTimerReady = '1';

      const match = li.textContent.match(regex);
      if (!match) return;

      const cant = parseInt(match[1], 10);
      const unidad = match[2].toLowerCase();
      let seg = cant;
      if (unidad.startsWith('min')) seg = cant * 60;
      else if (unidad.startsWith('hora')) seg = cant * 3600;
      if (seg <= 0) return;

      const corto = cant + ' ' + (unidad.startsWith('seg') ? 's' : unidad.startsWith('min') ? 'min' : 'h');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mida-step-timer-btn';
      btn.textContent = '⏱ ' + corto;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        iniciarTemporizador(seg, corto);
      });
      li.appendChild(btn);
    });
  }

  /* ---------- 3. ESCÁNER DE CÓDIGO DE BARRAS (OPEN FOOD FACTS v2) ---------- */
  async function buscarPorEAN(ean) {
    const limpio = String(ean || '').replace(/\D/g, '');
    if (limpio.length < 8) return null;
    try {
      const resp = await fetch('https://world.openfoodfacts.org/api/v2/product/' + limpio + '.json');
      if (!resp.ok) return null;
      const data = await resp.json();
      if (!data || data.status !== 1 || !data.product) return null;
      const p = data.product;
      const n = p.nutriments || {};
      return {
        id: 'ean-' + limpio,
        supermercado: 'mercadona',
        nombre: p.product_name_es || p.product_name || 'Producto ' + limpio,
        formato: p.quantity || '100 g ref.',
        precio: 0,
        precioUnidad: 'EAN ' + limpio,
        foto: p.image_front_url || '',
        fotoEtiqueta: p.image_nutrition_url || '',
        etiquetaSalud: p.brands ? 'Marca: ' + p.brands : 'Escaneado desde código de barras',
        nutricion: {
          kcal: Math.round(n['energy-kcal_100g'] || 0),
          prot: Number((n.proteins_100g || 0).toFixed(1)),
          hc: Number((n.carbohydrates_100g || 0).toFixed(1)),
          azucar: Number((n.sugars_100g || 0).toFixed(1)),
          grasa: Number((n.fat_100g || 0).toFixed(1)),
          sat: Number((n['saturated-fat_100g'] || 0).toFixed(1)),
          sal: Number((n.salt_100g || 0).toFixed(2))
        }
      };
    } catch (e) {
      return null;
    }
  }

  function abrirModalEscaner() {
    if (document.getElementById('mida-scanner-overlay')) return;
    let stream = null;
    let activo = true;

    const overlay = document.createElement('div');
    overlay.id = 'mida-scanner-overlay';
    overlay.className = 'mida-scanner-overlay';
    overlay.innerHTML =
      '<div class="mida-scanner-card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<h3 style="margin:0;font-size:1.1rem;">Escanear código de barras</h3>' +
          '<button type="button" id="mida-scan-close" style="background:none;border:none;color:#fff;font-size:1.5rem;cursor:pointer;">×</button>' +
        '</div>' +
        '<video id="mida-scanner-video" class="mida-scanner-video" playsinline muted></video>' +
        '<p id="mida-scan-status" style="margin:6px 0;font-size:0.84rem;opacity:0.8;">Apunta la cámara al código o escríbelo abajo:</p>' +
        '<form class="mida-scanner-manual" id="mida-scan-form">' +
          '<input type="text" id="mida-scan-input" placeholder="Ej: 8410128720013" inputmode="numeric">' +
          '<button type="submit" class="btn-primary-vivid" style="height:40px;padding:0 14px;">Buscar</button>' +
        '</form>' +
      '</div>';

    document.body.appendChild(overlay);

    const cerrar = () => {
      activo = false;
      if (stream) stream.getTracks().forEach((t) => t.stop());
      overlay.remove();
    };

    const procesarEAN = async (codigo) => {
      const status = overlay.querySelector('#mida-scan-status');
      status.textContent = 'Buscando ' + codigo + ' en Open Food Facts...';
      const prod = await buscarPorEAN(codigo);
      if (prod) {
        cerrar();
        if (window.SuperModal && window.SuperModal.abrirProducto) {
          window.SuperModal.abrirProducto(prod);
        }
      } else {
        status.textContent = 'No encontrado. Prueba con otro código EAN.';
      }
    };

    overlay.addEventListener('click', (e) => { if (e.target === overlay) cerrar(); });
    overlay.querySelector('#mida-scan-close').addEventListener('click', cerrar);
    overlay.querySelector('#mida-scan-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = overlay.querySelector('#mida-scan-input').value.trim();
      if (val) procesarEAN(val);
    });

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
        .then((s) => {
          if (!activo) { s.getTracks().forEach((t) => t.stop()); return; }
          stream = s;
          const video = overlay.querySelector('#mida-scanner-video');
          video.srcObject = stream;
          video.play();

          if ('BarcodeDetector' in window) {
            const detector = new BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a'] });
            const loop = async () => {
              if (!activo) return;
              try {
                const codes = await detector.detect(video);
                if (codes && codes.length) {
                  procesarEAN(codes[0].rawValue);
                  return;
                }
              } catch (e) {}
              requestAnimationFrame(loop);
            };
            requestAnimationFrame(loop);
          } else {
            overlay.querySelector('#mida-scan-status').textContent = 'Cámara activa. Si no detecta automático en este navegador, escribe el código abajo.';
          }
        })
        .catch(() => {
          overlay.querySelector('#mida-scan-status').textContent = 'Sin cámara disponible. Introduce el código EAN manualmente.';
        });
    }
  }

  function inyectarBotonEscaner() {
    const input = document.getElementById('input-buscar-super');
    if (!input || document.getElementById('btn-abrir-escaner')) return;
    const wrap = input.closest('.search-input-wrap');
    if (!wrap) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btn-abrir-escaner';
    btn.className = 'mida-scan-btn';
    btn.textContent = 'Escanear';
    btn.addEventListener('click', abrirModalEscaner);
    wrap.appendChild(btn);
  }

  /* ---------- 4. ARREGLO DE LINKS OFICIALES EN EL MODAL ---------- */
  function corregirLinkModal() {
    const link = document.getElementById('prod-modal-official-link');
    const title = document.getElementById('prod-modal-title');
    if (!link || !title || !title.textContent) return;
    const limpio = title.textContent
      .replace(/\(.*?\)/g, '')
      .replace(/\b\d+\s*(g|kg|ml|l|u|unid|pack)\b/gi, '')
      .trim();
    if (!limpio) return;
    const actualHref = link.getAttribute('href') || '';
    if (actualHref.includes('google.com/search')) return;
    link.href = 'https://www.google.com/search?q=' + encodeURIComponent(limpio + ' precio supermercado españa');
  }

  /* ---------- 5. INICIALIZACIÓN ---------- */
  function init() {
    limpiarParticulasHuerfanas();
    limpiarNumerosDuplicadosEnPasos();
    inyectarTemporizadoresEnPasos();
    inyectarBotonEscaner();
    const obs = new MutationObserver(() => {
      limpiarParticulasHuerfanas();
      limpiarNumerosDuplicadosEnPasos();
      inyectarTemporizadoresEnPasos();
      inyectarBotonEscaner();
      corregirLinkModal();
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
