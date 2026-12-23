/* ==========================================================================
   MIDA — UTILIDADES DE COCINA Y SÚPER (PASO 3)
   - Compartir lista de la compra (Web Share API + portapapeles)
   - Deshacer al limpiar productos tachados
   - Alarma sonora real con Web Audio API (sin mp3 externos)
   - Modo Cocina paso a paso a pantalla completa
   - Copia de seguridad Exportar / Importar JSON (localStorage)
   - Aviso discreto de modo Sin conexión
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. ALARMA SONORA REAL (WEB AUDIO API)
     ------------------------------------------------------------------------ */
  let audioCtx = null;

  function unlockAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
    } catch (_) {}
  }

  function playBeep(startTime, freq, duration) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(0.24, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  function playTimerAlarm() {
    unlockAudio();
    if (audioCtx && audioCtx.state === 'running') {
      const now = audioCtx.currentTime;
      playBeep(now, 880, 0.18);
      playBeep(now + 0.24, 880, 0.18);
      playBeep(now + 0.48, 1174.66, 0.34);
    }
    try {
      if (navigator.vibrate) navigator.vibrate([180, 90, 180, 90, 260]);
    } catch (_) {}
  }

  window.MidaAudio = { unlock: unlockAudio, playTimerAlarm };

  function initTimerAlarmWatcher() {
    // Desbloquea el audio en el primer toque (obligatorio en iOS Safari)
    document.addEventListener('pointerdown', unlockAudio, { once: true, passive: true });

    let lastAlerted = false;
    setInterval(() => {
      const timerEl = document.querySelector('.mida-timer-float');
      if (!timerEl) {
        lastAlerted = false;
        return;
      }
      const text = (timerEl.textContent || '').trim();
      const finished = /\b00:00\b/.test(text) && !timerEl.classList.contains('is-paused');
      if (finished && !lastAlerted) {
        lastAlerted = true;
        playTimerAlarm();
      } else if (!finished) {
        lastAlerted = false;
      }
    }, 500);
  }

  /* ------------------------------------------------------------------------
     2. TOAST CON BOTÓN DE ACCIÓN (DESHACER)
     ------------------------------------------------------------------------ */
  let undoTimeout = null;

  function showUndoToast(message, onUndo) {
    let el = document.getElementById('mida-undo-toast');
    if (el) el.remove();

    el = document.createElement('div');
    el.id = 'mida-undo-toast';
    el.className = 'mida-undo-toast';
    el.setAttribute('role', 'status');
    el.innerHTML = `
      <span>${message}</span>
      <button type="button" id="mida-undo-btn">Deshacer</button>
    `;
    document.body.appendChild(el);

    requestAnimationFrame(() => el.classList.add('is-show'));

    const close = () => {
      el.classList.remove('is-show');
      setTimeout(() => el.remove(), 260);
    };

    document.getElementById('mida-undo-btn')?.addEventListener('click', () => {
      clearTimeout(undoTimeout);
      if (typeof onUndo === 'function') onUndo();
      close();
    });

    clearTimeout(undoTimeout);
    undoTimeout = setTimeout(close, 6000);
  }

  function initUndoClearShopping() {
    const btnClear = document.getElementById('btn-borrar-comprados');
    if (!btnClear || btnClear.dataset.midaUndoReady) return;
    btnClear.dataset.midaUndoReady = '1';

    btnClear.addEventListener(
      'click',
      () => {
        const app = window.DespensaApp;
        if (!app || !app.estado || !Array.isArray(app.estado.listaCompra)) return;

        const snapshot = app.estado.listaCompra.map((item) => ({ ...item }));
        const comprados = snapshot.filter((i) => i.comprado).length;
        if (comprados <= 0) return;

        setTimeout(() => {
          showUndoToast(
            `${comprados} ${comprados === 1 ? 'producto quitado' : 'productos quitados'}`,
            () => {
              app.estado.listaCompra = snapshot;
              app.guardarEstado?.();
              app.actualizarContadoresHeader?.();
              app.renderizarListaCompra?.();
              app.mostrarToast?.('Lista restaurada');
            }
          );
        }, 60);
      },
      true // capture: guarda la foto antes de que se borren
    );
  }

  /* ------------------------------------------------------------------------
     3. COMPARTIR LISTA DE LA COMPRA (WHATSAPP / COPIAR)
     ------------------------------------------------------------------------ */
  function buildShoppingShareText() {
    const app = window.DespensaApp;
    const list = app?.estado?.listaCompra || [];
    const pending = list.filter((i) => !i.comprado);
    const done = list.filter((i) => i.comprado);

    if (list.length === 0) return '';

    const lines = ['Lista de la compra — Mida'];
    if (pending.length) {
      lines.push('');
      pending.forEach((item) => {
        const qty = item.cantidad ? ` (${item.cantidad})` : '';
        lines.push(`• ${item.nombre || item.texto || item}${qty}`);
      });
    }
    if (done.length) {
      lines.push('', 'Ya en el carrito:');
      done.forEach((item) => {
        lines.push(`✓ ${item.nombre || item.texto || item}`);
      });
    }
    return lines.join('\n');
  }

  async function shareShoppingList() {
    const app = window.DespensaApp;
    const text = buildShoppingShareText();
    if (!text) {
      app?.mostrarToast?.('Tu lista está vacía');
      return;
    }

    if (navigator.share) {
      try {
        await navigator.share({ title: 'Lista de la compra — Mida', text });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(text);
      app?.mostrarToast?.('Lista copiada para pegar en WhatsApp');
    } catch (_) {
      window.prompt('Copia tu lista:', text);
    }
  }

  /* ------------------------------------------------------------------------
     4. COPIA DE SEGURIDAD (EXPORTAR / IMPORTAR JSON)
     ------------------------------------------------------------------------ */
  function exportBackup() {
    const app = window.DespensaApp;
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k) data[k] = localStorage.getItem(k);
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `mida-copia-${dateStr}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    app?.mostrarToast?.('Copia de seguridad descargada');
  }

  function importBackup(file) {
    const app = window.DespensaApp;
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!parsed || typeof parsed !== 'object') throw new Error('Formato inválido');
        Object.entries(parsed).forEach(([k, v]) => {
          if (typeof v === 'string') localStorage.setItem(k, v);
        });
        app?.mostrarToast?.('Copia restaurada — Recargando...');
        setTimeout(() => window.location.reload(), 900);
      } catch (_) {
        app?.mostrarToast?.('No se pudo leer el archivo JSON');
      }
    };
    reader.readAsText(file);
  }

  function injectShoppingUtilities() {
    const viewCompra = document.getElementById('view-compra');
    const actions = document.getElementById('acciones-lista-compra');
    if (!viewCompra || !actions) return;

    if (!document.getElementById('btn-compartir-lista')) {
      const shareBtn = document.createElement('button');
      shareBtn.type = 'button';
      shareBtn.id = 'btn-compartir-lista';
      shareBtn.className = 'btn-secondary-vivid mida-share-btn';
      shareBtn.textContent = 'Compartir lista';
      shareBtn.addEventListener('click', shareShoppingList);
      actions.appendChild(shareBtn);
    }

    if (!document.getElementById('mida-backup-card')) {
      const card = document.createElement('div');
      card.id = 'mida-backup-card';
      card.className = 'mida-backup-card';
      card.innerHTML = `
        <div class="mida-backup-card__info">
          <strong>Copia de tus datos</strong>
          <span>Guarda o restaura tus favoritos, nombre y lista</span>
        </div>
        <div class="mida-backup-card__actions">
          <button type="button" class="mida-backup-btn" id="mida-btn-export">Exportar</button>
          <label class="mida-backup-btn" for="mida-input-import">Importar</label>
          <input type="file" id="mida-input-import" accept="application/json" hidden>
        </div>
      `;
      viewCompra.appendChild(card);

      document.getElementById('mida-btn-export')?.addEventListener('click', exportBackup);
      document.getElementById('mida-input-import')?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (file) importBackup(file);
        e.target.value = '';
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. MODO COCINA PASO A PASO (PANTALLA COMPLETA)
     ------------------------------------------------------------------------ */
  let cookSteps = [];
  let cookIndex = 0;

  function collectRecipeSteps() {
    const list = document.getElementById('detalle-pasos');
    if (!list) return [];
    return Array.from(list.querySelectorAll('li'))
      .map((li) => {
        const clone = li.cloneNode(true);
        clone.querySelectorAll('button').forEach((b) => b.remove());
        return (clone.textContent || '').replace(/\s+/g, ' ').trim();
      })
      .filter(Boolean);
  }

  function renderCookOverlay() {
    const overlay = document.getElementById('mida-cook-overlay');
    if (!overlay || !cookSteps.length) return;

    const total = cookSteps.length;
    const pct = Math.round(((cookIndex + 1) / total) * 100);
    const title = document.getElementById('detalle-titulo')?.textContent?.trim() || 'Receta';

    overlay.querySelector('.mida-cook-title').textContent = title;
    overlay.querySelector('.mida-cook-counter').textContent = `Paso ${cookIndex + 1} de ${total}`;
    overlay.querySelector('.mida-cook-bar-fill').style.width = `${pct}%`;
    overlay.querySelector('.mida-cook-text').textContent = cookSteps[cookIndex];

    const btnPrev = overlay.querySelector('#mida-cook-prev');
    const btnNext = overlay.querySelector('#mida-cook-next');
    btnPrev.disabled = cookIndex === 0;
    btnNext.textContent = cookIndex === total - 1 ? 'Terminar' : 'Siguiente →';
  }

  function openCookMode() {
    cookSteps = collectRecipeSteps();
    if (!cookSteps.length) {
      window.DespensaApp?.mostrarToast?.('Esta receta aún no tiene pasos');
      return;
    }
    cookIndex = 0;

    let overlay = document.getElementById('mida-cook-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'mida-cook-overlay';
      overlay.className = 'mida-cook-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Modo cocina paso a paso');
      overlay.innerHTML = `
        <div class="mida-cook-head">
          <div>
            <span class="mida-cook-counter">Paso 1 de 1</span>
            <h3 class="mida-cook-title">Receta</h3>
          </div>
          <button type="button" class="mida-cook-close" id="mida-cook-close" aria-label="Salir del modo cocina">×</button>
        </div>
        <div class="mida-cook-bar"><div class="mida-cook-bar-fill"></div></div>
        <div class="mida-cook-body">
          <p class="mida-cook-text"></p>
        </div>
        <div class="mida-cook-foot">
          <button type="button" class="mida-cook-nav" id="mida-cook-prev">← Anterior</button>
          <button type="button" class="mida-cook-nav is-primary" id="mida-cook-next">Siguiente →</button>
        </div>
      `;
      document.body.appendChild(overlay);

      overlay.querySelector('#mida-cook-close').addEventListener('click', closeCookMode);
      overlay.querySelector('#mida-cook-prev').addEventListener('click', () => {
        if (cookIndex > 0) {
          cookIndex--;
          renderCookOverlay();
        }
      });
      overlay.querySelector('#mida-cook-next').addEventListener('click', () => {
        if (cookIndex < cookSteps.length - 1) {
          cookIndex++;
          renderCookOverlay();
        } else {
          window.DespensaApp?.mostrarToast?.('¡Receta completada!');
          closeCookMode();
        }
      });
    }

    document.body.style.overflow = 'hidden';
    renderCookOverlay();
    overlay.classList.add('is-open');
    unlockAudio();
  }

  function closeCookMode() {
    const overlay = document.getElementById('mida-cook-overlay');
    if (overlay) overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function injectCookModeButton() {
    const toolsCard = document.querySelector('#view-detalle .cooking-tools-card');
    if (!toolsCard || document.getElementById('btn-modo-cocina')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btn-modo-cocina';
    btn.className = 'btn-primary-vivid btn-full mida-cook-launch-btn';
    btn.textContent = 'Modo Cocina paso a paso';
    btn.addEventListener('click', openCookMode);
    toolsCard.appendChild(btn);
  }

  /* ------------------------------------------------------------------------
     6. INDICADOR DISCRETO DE MODO SIN CONEXIÓN
     ------------------------------------------------------------------------ */
  function initOfflineBadge() {
    let pill = document.getElementById('mida-offline-pill');
    const sync = () => {
      if (navigator.onLine) {
        if (pill) pill.remove();
        pill = null;
      } else if (!pill) {
        pill = document.createElement('div');
        pill.id = 'mida-offline-pill';
        pill.className = 'mida-offline-pill';
        pill.setAttribute('role', 'status');
        pill.textContent = 'Sin conexión — Usando datos guardados';
        document.body.appendChild(pill);
      }
    };
    window.addEventListener('online', sync);
    window.addEventListener('offline', sync);
    sync();
  }

  /* ------------------------------------------------------------------------
     ARRANQUE
     ------------------------------------------------------------------------ */
  function boot() {
    initTimerAlarmWatcher();
    initUndoClearShopping();
    injectShoppingUtilities();
    injectCookModeButton();
    initOfflineBadge();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();