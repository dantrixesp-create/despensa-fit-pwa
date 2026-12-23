/* ==========================================================================
   MIDA — TEMPORIZADOR URGENTE (ÚLTIMOS 10s) + CAMPANITA DE NOVEDADES (v2.1)
   - Todo en un solo archivo (JS + estilos liquid glass inyectados)
   - 0 dependencias externas
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- CONFIGURACIÓN DE VERSIÓN (EDITAR AL SUBIR A GITHUB) ---------- */
  const CURRENT_VERSION = '2.1.0';
  const VERSION_DATE = 'Diciembre 2026';
  const STORAGE_KEY_SEEN = 'mida_changelog_seen_version';

  const CHANGELOG_NOTES = [
    'Temporizador rediseñado en liquid glass con alerta en rojo coral en los últimos 10 segundos.',
    '+54 ingredientes por categoría, +50 productos nuevos en 10 supermercados y +51 recetas.',
    'Motor de fotos mejorado en 4 niveles (EAN España, búsqueda limpia, foto local y tarjeta SVG).',
    'Nueva campanita de novedades para resumir cada actualización en 3 líneas.'
  ];

  /* ---------- 1. INYECTAR ESTILOS LIQUID GLASS ---------- */
  function inyectarEstilos() {
    if (document.getElementById('mida-timer-changelog-styles')) return;
    const style = document.createElement('style');
    style.id = 'mida-timer-changelog-styles';
    style.textContent = `
      /* --- Alerta últimos 10 segundos en el temporizador --- */
      @keyframes midaUrgentPulse {
        0%, 100% {
          box-shadow: 0 28px 64px -16px rgba(0, 0, 0, 0.72),
                      0 0 0 1.5px rgba(255, 77, 109, 0.65),
                      0 0 26px -4px rgba(255, 77, 109, 0.55);
        }
        50% {
          box-shadow: 0 28px 64px -16px rgba(0, 0, 0, 0.72),
                      0 0 0 2px rgba(255, 77, 109, 0.95),
                      0 0 42px 0 rgba(255, 77, 109, 0.8);
        }
      }

      @keyframes midaDigitsTick {
        0%   { transform: scale(1.12); color: #FF4D6D; }
        100% { transform: scale(1);    color: #FFFFFF; }
      }

      .mida-timer-float.is-urgent {
        --timer-accent: #FF4D6D !important;
        --timer-glow: rgba(255, 77, 109, 0.7) !important;
        animation: midaUrgentPulse 0.95s ease-in-out infinite !important;
        border-color: rgba(255, 77, 109, 0.7) !important;
      }

      .mida-timer-float.is-urgent .mida-timer-fg {
        stroke: #FF4D6D !important;
        filter: drop-shadow(0 0 12px rgba(255, 77, 109, 0.85)) !important;
      }

      .mida-timer-float.is-urgent .mida-timer-digits.is-tick {
        animation: midaDigitsTick 0.35s ease-out;
      }

      .mida-timer-float.is-urgent.is-minimized .mida-timer-mini-pill {
        color: #FF8FA3 !important;
      }

      .mida-timer-float.is-finished {
        --timer-accent: #10B981 !important;
        --timer-glow: rgba(16, 185, 129, 0.85) !important;
        border-color: rgba(16, 185, 129, 0.9) !important;
      }

      /* --- Campanita de novedades (Liquid Glass) --- */
      .mida-bell-btn {
        position: fixed;
        top: 16px;
        right: 16px;
        z-index: 1500;
        width: 42px;
        height: 42px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: rgba(18, 25, 22, 0.78);
        backdrop-filter: blur(18px) saturate(160%);
        -webkit-backdrop-filter: blur(18px) saturate(160%);
        color: #F4F7F5;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 12px 28px -8px rgba(0, 0, 0, 0.45);
        transition: transform 0.18s ease, background-color 0.2s ease, border-color 0.2s ease;
      }

      .mida-bell-btn:hover {
        transform: scale(1.07);
        background: rgba(24, 34, 30, 0.9);
        border-color: rgba(16, 185, 129, 0.55);
      }

      .mida-bell-dot {
        position: absolute;
        top: 7px;
        right: 8px;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #FF4D6D;
        box-shadow: 0 0 0 2px rgba(18, 25, 22, 0.9), 0 0 10px rgba(255, 77, 109, 0.85);
        opacity: 0;
        transform: scale(0.5);
        transition: opacity 0.2s ease, transform 0.2s ease;
      }

      .mida-bell-btn.has-unread .mida-bell-dot {
        opacity: 1;
        transform: scale(1);
      }

      /* --- Panel de novedades --- */
      .mida-changelog-panel {
        position: fixed;
        top: 68px;
        right: 16px;
        z-index: 1550;
        width: min(336px, calc(100vw - 32px));
        padding: 18px 18px 16px;
        border-radius: 22px;
        background: linear-gradient(155deg, rgba(20, 28, 25, 0.92), rgba(11, 15, 13, 0.96));
        backdrop-filter: blur(22px) saturate(160%);
        -webkit-backdrop-filter: blur(22px) saturate(160%);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 24px 56px -14px rgba(0, 0, 0, 0.72);
        color: #F4F7F5;
        font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
        opacity: 0;
        transform: translateY(-8px) scale(0.96);
        pointer-events: none;
        transition: opacity 0.22s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
      }

      .mida-changelog-panel.is-open {
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      .mida-cl-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 12px;
      }

      .mida-cl-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(16, 185, 129, 0.16);
        color: #34D399;
        border: 1px solid rgba(16, 185, 129, 0.3);
      }

      .mida-cl-close {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.06);
        color: #F4F7F5;
        cursor: pointer;
        font-size: 0.95rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .mida-cl-close:hover {
        background: rgba(255, 255, 255, 0.16);
      }

      .mida-cl-title {
        margin: 0 0 2px;
        font-size: 1rem;
        font-weight: 800;
        letter-spacing: -0.01em;
      }

      .mida-cl-date {
        margin: 0 0 12px;
        font-size: 0.78rem;
        color: rgba(244, 247, 245, 0.62);
      }

      .mida-cl-list {
        margin: 0 0 14px;
        padding-left: 18px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 0.84rem;
        line-height: 1.42;
        color: rgba(244, 247, 245, 0.9);
      }

      .mida-cl-actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .mida-cl-btn-primary {
        flex: 1;
        height: 36px;
        border-radius: 12px;
        border: none;
        background: #10B981;
        color: #062118;
        font-weight: 800;
        font-size: 0.82rem;
        cursor: pointer;
        transition: transform 0.15s ease, filter 0.15s ease;
      }

      .mida-cl-btn-primary:hover {
        filter: brightness(1.08);
        transform: translateY(-1px);
      }

      .mida-cl-btn-ghost {
        height: 36px;
        padding: 0 12px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(255, 255, 255, 0.05);
        color: rgba(244, 247, 245, 0.82);
        font-size: 0.76rem;
        font-weight: 600;
        cursor: pointer;
      }

      .mida-cl-btn-ghost:hover {
        background: rgba(255, 255, 255, 0.12);
      }
    `;
    document.head.appendChild(style);
  }

  /* ---------- 2. ALERTA DE LOS ÚLTIMOS 10 SEGUNDOS ---------- */
  let lastDigitsText = '';
  let audioCtx = null;

  function beepSuave(freq = 660, dur = 0.08) {
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (!audioCtx || audioCtx.state === 'suspended') return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (e) {}
  }

  function parsearSegundos(texto) {
    const clean = String(texto || '').trim();
    const mmss = clean.match(/^(\d{1,2}):(\d{2})$/);
    if (mmss) return parseInt(mmss[1], 10) * 60 + parseInt(mmss[2], 10);
    const soloS = clean.match(/^(\d+)\s*s?$/i);
    if (soloS) return parseInt(soloS[1], 10);
    return null;
  }

  function vigilarTemporizador() {
    const box = document.querySelector('.mida-timer-float');
    if (!box) return;

    const digitsEl = box.querySelector('.mida-timer-digits');
    if (!digitsEl) return;

    const texto = digitsEl.textContent.trim();
    const segs = parsearSegundos(texto);
    const pausado = box.classList.contains('is-paused');

    if (segs !== null && segs > 0 && segs <= 10 && !pausado) {
      box.classList.add('is-urgent');
      box.classList.remove('is-finished');

      if (texto !== lastDigitsText) {
        digitsEl.classList.remove('is-tick');
        void digitsEl.offsetWidth;
        digitsEl.classList.add('is-tick');
        if (segs <= 3) beepSuave(segs === 1 ? 880 : 620, 0.09);
      }
    } else if (segs === 0) {
      box.classList.remove('is-urgent');
      if (!box.classList.contains('is-finished')) {
        box.classList.add('is-finished');
        beepSuave(988, 0.22);
      }
    } else {
      box.classList.remove('is-urgent', 'is-finished');
    }

    lastDigitsText = texto;
  }

  /* ---------- 3. CAMPANITA DE NOVEDADES (CHANGELOG) ---------- */
  function getSeenVersion() {
    try {
      return localStorage.getItem(STORAGE_KEY_SEEN) || '';
    } catch (e) {
      return '';
    }
  }

  function setSeenVersion(v) {
    try {
      localStorage.setItem(STORAGE_KEY_SEEN, v);
    } catch (e) {}
  }

  function montarCampanita() {
    if (document.getElementById('mida-bell-btn')) return;

    const hasUnread = getSeenVersion() !== CURRENT_VERSION;

    const btn = document.createElement('button');
    btn.id = 'mida-bell-btn';
    btn.type = 'button';
    btn.className = 'mida-bell-btn' + (hasUnread ? ' has-unread' : '');
    btn.setAttribute('aria-label', 'Novedades de Mida');
    btn.setAttribute('title', 'Novedades v' + CURRENT_VERSION);
    btn.innerHTML =
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/>' +
        '<path d="M13.73 21a2 2 0 0 1-3.46 0"/>' +
      '</svg>' +
      '<span class="mida-bell-dot"></span>';

    const panel = document.createElement('aside');
    panel.id = 'mida-changelog-panel';
    panel.className = 'mida-changelog-panel';
    panel.setAttribute('aria-label', 'Resumen de actualización');
    panel.innerHTML =
      '<div class="mida-cl-head">' +
        '<span class="mida-cl-badge">Nueva versión · v' + CURRENT_VERSION + '</span>' +
        '<button type="button" class="mida-cl-close" aria-label="Cerrar">×</button>' +
      '</div>' +
      '<h3 class="mida-cl-title">Qué hay de nuevo en Mida</h3>' +
      '<p class="mida-cl-date">' + VERSION_DATE + '</p>' +
      '<ul class="mida-cl-list">' +
        CHANGELOG_NOTES.map((line) => '<li>' + line + '</li>').join('') +
      '</ul>' +
      '<div class="mida-cl-actions">' +
        '<button type="button" class="mida-cl-btn-ghost" data-cl-dismiss="1">No mostrar más</button>' +
        '<button type="button" class="mida-cl-btn-primary" data-cl-ok="1">Entendido</button>' +
      '</div>';

    document.body.appendChild(btn);
    document.body.appendChild(panel);

    const cerrar = (marcarLeida) => {
      panel.classList.remove('is-open');
      if (marcarLeida) {
        setSeenVersion(CURRENT_VERSION);
        btn.classList.remove('has-unread');
      }
    };

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      panel.classList.toggle('is-open');
    });

    panel.querySelector('.mida-cl-close').addEventListener('click', () => cerrar(false));
    panel.querySelector('[data-cl-ok="1"]').addEventListener('click', () => cerrar(true));
    panel.querySelector('[data-cl-dismiss="1"]').addEventListener('click', () => cerrar(true));

    document.addEventListener('click', (e) => {
      if (panel.classList.contains('is-open') && !panel.contains(e.target) && !btn.contains(e.target)) {
        cerrar(false);
      }
    });

    // Abrir automáticamente una vez si es una versión nueva
    if (hasUnread) {
      setTimeout(() => {
        panel.classList.add('is-open');
      }, 900);
    }
  }

  function init() {
    inyectarEstilos();
    montarCampanita();
    setInterval(vigilarTemporizador, 250);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  console.info('[Mida] Timer urgente (≤10s) + Campanita de novedades v' + CURRENT_VERSION + ' activos.');
})();
