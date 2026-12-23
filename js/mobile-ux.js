/* ==========================================================================
   MIDA — MOBILE UX & PROGRESSIVE ENHANCEMENTS (PASO 2)
   - Barra de navegación inferior solo en móvil (<= 760px)
   - Vibración háptica sutil (Android; iOS la ignora sin errores)
   - Cabecera compacta al hacer scroll (.is-scrolled)
   - Reactivación automática de Screen Wake Lock al volver a la pestaña
   - Aviso de nueva versión cuando sw.js actualiza caché
   - Animación ligera al hacer scroll en tarjetas de Recetario y Súper
   ========================================================================== */
(function () {
  'use strict';

  const MOBILE_BP = 760;

  /* ------------------------------------------------------------------------
     1. HÁPTICA SUTIL
     ------------------------------------------------------------------------ */
  function haptic(ms = 10) {
    try {
      if (navigator.vibrate && window.matchMedia('(pointer: coarse)').matches) {
        navigator.vibrate(ms);
      }
    } catch (_) {}
  }

  function initHaptics() {
    document.addEventListener(
      'pointerdown',
      (e) => {
        const target = e.target.closest(
          '.mida-tab-btn, .hub-feature-card, .hub-mode-tile, .filter-pill, .super-cat-pill, ' +
          '.serving-btn, .btn-header-pill, .btn-toggle-favorito, #btn-toggle-favorito, ' +
          '.mida-step-timer-btn, .btn-add-super-list, #view-detalle .check-list li, ' +
          '#view-detalle .steps-list li, .shopping-item__left'
        );
        if (target) haptic(10);
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     2. CABECERA COMPACTA AL HACER SCROLL
     ------------------------------------------------------------------------ */
  function initScrollHeader() {
    const header = document.getElementById('app-header');
    if (!header) return;

    let ticking = false;
    const update = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  /* ------------------------------------------------------------------------
     3. BARRA INFERIOR DE PULGAR (BOTTOM TAB BAR)
     ------------------------------------------------------------------------ */
  const TAB_ICONS = {
    home: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5"/></svg>',
    recetario: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    buscador: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    compra: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 8H6"/></svg>'
  };

  function getActiveViewId() {
    const active = document.querySelector('.view.active');
    if (!active) return 'home';
    const raw = active.id.replace('view-', '');
    return raw === 'detalle' ? 'recetario' : raw;
  }

  function syncBottomNav() {
    const nav = document.getElementById('mida-bottom-nav');
    if (!nav) return;

    const current = getActiveViewId();
    nav.querySelectorAll('.mida-tab-btn').forEach((btn) => {
      const isAct = btn.dataset.tabView === current;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-current', isAct ? 'page' : 'false');
    });

    const badgeHeader = document.getElementById('contador-compra');
    const badgeTab = document.getElementById('mida-tab-compra-badge');
    if (badgeHeader && badgeTab) {
      const num = parseInt(badgeHeader.textContent, 10) || 0;
      badgeTab.textContent = String(num);
      badgeTab.classList.toggle('is-hidden', num <= 0);
    }
  }

  function initBottomNav() {
    if (document.getElementById('mida-bottom-nav')) return;

    const nav = document.createElement('nav');
    nav.id = 'mida-bottom-nav';
    nav.className = 'mida-bottom-nav';
    nav.setAttribute('aria-label', 'Navegación principal');

    const tabs = [
      { id: 'home', label: 'Inicio', icon: TAB_ICONS.home },
      { id: 'recetario', label: 'Recetas', icon: TAB_ICONS.recetario },
      { id: 'buscador', label: 'Súper', icon: TAB_ICONS.buscador },
      { id: 'compra', label: 'Lista', icon: TAB_ICONS.compra, hasBadge: true }
    ];

    nav.innerHTML = tabs
      .map(
        (t) => `
      <button type="button" class="mida-tab-btn" data-tab-view="${t.id}" aria-label="${t.label}">
        <span class="mida-tab-icon">
          ${t.icon}
          ${t.hasBadge ? '<span class="mida-tab-badge is-hidden" id="mida-tab-compra-badge">0</span>' : ''}
        </span>
        <span class="mida-tab-label">${t.label}</span>
      </button>`
      )
      .join('');

    nav.addEventListener('click', (e) => {
      const btn = e.target.closest('.mida-tab-btn');
      if (!btn) return;
      const view = btn.dataset.tabView;
      if (window.DespensaApp && typeof window.DespensaApp.navegarA === 'function') {
        window.DespensaApp.navegarA(view);
      }
      setTimeout(syncBottomNav, 30);
    });

    document.body.appendChild(nav);

    // Sincroniza al cambiar de vista desde cualquier botón de la app
    const main = document.getElementById('app-main');
    if (main) {
      new MutationObserver(() => syncBottomNav()).observe(main, {
        attributes: true,
        subtree: true,
        attributeFilter: ['class']
      });
    }

    // Sincroniza el contador de la compra automáticamente
    const badgeHeader = document.getElementById('contador-compra');
    if (badgeHeader) {
      new MutationObserver(() => syncBottomNav()).observe(badgeHeader, {
        childList: true,
        characterData: true,
        subtree: true
      });
    }

    syncBottomNav();
  }

  /* ------------------------------------------------------------------------
     4. REACTIVAR SCREEN WAKE LOCK AL VOLVER A LA PESTAÑA
     ------------------------------------------------------------------------ */
  function initWakeLockResume() {
    document.addEventListener('visibilitychange', async () => {
      if (document.visibilityState !== 'visible') return;
      const toggle = document.getElementById('toggle-wakelock');
      const detalle = document.getElementById('view-detalle');
      if (!toggle || !toggle.checked || !detalle || !detalle.classList.contains('active')) return;
      if (!('wakeLock' in navigator)) return;

      const appState = window.DespensaApp && window.DespensaApp.estado;
      if (appState && appState.wakeLock) return;

      try {
        const sentinel = await navigator.wakeLock.request('screen');
        if (appState) appState.wakeLock = sentinel;
      } catch (_) {}
    });
  }

  /* ------------------------------------------------------------------------
     5. ENTRADA SUAVE AL HACER SCROLL (SIN OCULTAR PORTADA)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    if (window.innerWidth > MOBILE_BP) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px 40px 0px', threshold: 0.04 }
    );

    const observeCards = (root) => {
      if (!root) return;
      root.querySelectorAll('.recipe-card:not(.is-revealed), .super-card:not(.is-revealed)').forEach((card) => {
        card.classList.add('mida-reveal');
        io.observe(card);
      });
    };

    const targets = [
      document.getElementById('view-recetario'),
      document.getElementById('view-buscador')
    ].filter(Boolean);

    targets.forEach((container) => {
      observeCards(container);
      new MutationObserver(() => observeCards(container)).observe(container, {
        childList: true,
        subtree: true
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. AVISO DE NUEVA VERSIÓN (SERVICE WORKER)
     ------------------------------------------------------------------------ */
  function initSwUpdateNotice() {
    if (!('serviceWorker' in navigator)) return;

    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;

      if (document.getElementById('mida-update-banner')) return;
      const banner = document.createElement('div');
      banner.id = 'mida-update-banner';
      banner.className = 'mida-update-banner';
      banner.setAttribute('role', 'status');
      banner.innerHTML = `
        <span>Nueva versión disponible</span>
        <button type="button" id="mida-update-reload">Actualizar</button>
      `;
      document.body.appendChild(banner);

      document.getElementById('mida-update-reload')?.addEventListener('click', () => {
        window.location.reload();
      });

      requestAnimationFrame(() => banner.classList.add('is-show'));
    });
  }

  /* ------------------------------------------------------------------------
     ARRANQUE
     ------------------------------------------------------------------------ */
  function boot() {
    initHaptics();
    initScrollHeader();
    initBottomNav();
    initWakeLockResume();
    initScrollReveal();
    initSwUpdateNotice();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();