/* GitHub-backed inline CMS editor for «Лаборатория природного камня».
 *
 * - Loads saved text overrides from assets/data/content.json on startup.
 * - Floating «Редактор» plaque toggles Edit Mode ON / OFF on the page.
 * - Edits all [data-cms], pricing case, and portfolio text blocks inline.
 * - «Сохранить на сайт» commits assets/data/content.json straight to GitHub
 *   using a fine-grained token stored ONLY in the user's own browser localStorage.
 * - Also preserves «Скачать CSV» export and «Сбросить».
 */

window.CMS_CONFIG = {
  owner: 'Salamike',
  repo: 'stone-lab',
  branch: 'main',
  filePath: 'assets/data/content.json'
};

(function () {
  'use strict';

  const DRAFT_KEY = 'stone_lab_cms_draft_v3';
  const LEGACY_DRAFT_KEY = 'stone_lab_cms_draft_v2';
  const TOKEN_KEY = 'stone_lab_gh_token';

  let editActive = false;
  let hasUnsaved = false;
  let pendingPublishAfterToken = false;
  let remoteSig = '';
  let contentState = { texts: {}, cases: {}, portfolio: {}, crops: {} };
  let toggleBtn = null;
  let editorBar = null;
  let statusEl = null;
  let publishBtn = null;
  let tokenModal = null;
  let cropModal = null;
  let cropSession = null;

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (err) { return null; }
  }

  function safeSet(key, val) {
    try { localStorage.setItem(key, val); } catch (err) {}
  }

  function safeRemove(key) {
    try { localStorage.removeItem(key); } catch (err) {}
  }

  function snapshotDefaults() {
    const texts = {};
    document.querySelectorAll('[data-cms]').forEach((el) => {
      const k = el.getAttribute('data-cms');
      if (k && !(k in texts)) texts[k] = el.textContent.trim();
    });
    const cases = {};
    (window.PRICING_CASES || []).forEach((c) => {
      cases[c.id] = {
        tabLabel: c.tabLabel,
        title: c.title,
        summary: c.summary,
        total: c.total,
        disclaimer: c.disclaimer || '',
        finishedCaption: c.finishedCaption || '',
        cadCaption: c.cadCaption || '',
        model3dCaption: c.model3dCaption || '',
        parts: (c.parts || []).map((p) => ({ key: p.key, desc: p.desc, price: p.price }))
      };
    });
    const portfolio = {};
    (window.PORTFOLIO_ITEMS || []).forEach((it) => {
      portfolio[it.id] = {
        title: it.title,
        material: it.material,
        details: it.details || ''
      };
    });
    return { texts, cases, portfolio, crops: {} };
  }

  function mergeState(base, patch) {
    if (!patch || typeof patch !== 'object') return base;
    if (patch.texts && typeof patch.texts === 'object') {
      Object.assign(base.texts, patch.texts);
    }
    if (patch.cases && typeof patch.cases === 'object') {
      Object.keys(patch.cases).forEach((cid) => {
        const src = patch.cases[cid];
        if (!src) return;
        base.cases[cid] = base.cases[cid] || { parts: [] };
        if (src.tabLabel !== undefined) base.cases[cid].tabLabel = src.tabLabel;
        if (src.title !== undefined) base.cases[cid].title = src.title;
        if (src.summary !== undefined) base.cases[cid].summary = src.summary;
        if (src.total !== undefined) base.cases[cid].total = src.total;
        if (src.disclaimer !== undefined) base.cases[cid].disclaimer = src.disclaimer;
        if (src.finishedCaption !== undefined) base.cases[cid].finishedCaption = src.finishedCaption;
        if (src.cadCaption !== undefined) base.cases[cid].cadCaption = src.cadCaption;
        if (src.model3dCaption !== undefined) base.cases[cid].model3dCaption = src.model3dCaption;
        if (Array.isArray(src.parts)) {
          base.cases[cid].parts = src.parts.map((p) => ({
            key: p.key || '',
            desc: p.desc || '',
            price: p.price || ''
          }));
        }
      });
    }
    if (patch.portfolio && typeof patch.portfolio === 'object') {
      Object.keys(patch.portfolio).forEach((pid) => {
        const src = patch.portfolio[pid];
        if (!src) return;
        base.portfolio[pid] = Object.assign({}, base.portfolio[pid] || {}, src);
      });
    }
    if (patch.crops && typeof patch.crops === 'object') {
      base.crops = base.crops || {};
      Object.keys(patch.crops).forEach((cid) => {
        const c = patch.crops[cid];
        if (c && typeof c === 'object' && typeof c.cx === 'number' && typeof c.cy === 'number' && typeof c.cw === 'number' && typeof c.ch === 'number') {
          const entry = {
            cx: Number(c.cx),
            cy: Number(c.cy),
            cw: Number(c.cw),
            ch: Number(c.ch)
          };
          if (c.orientation === 'portrait' || c.orientation === 'landscape' || c.orientation === 'square') {
            entry.orientation = c.orientation;
          }
          base.crops[cid] = entry;
        }
      });
    }
    return base;
  }

  function applyStateToPage(state, skipRerender) {
    if (state.texts) {
      Object.keys(state.texts).forEach((key) => {
        if (state.texts[key] === undefined || state.texts[key] === null) return;
        const val = String(state.texts[key]);
        document.querySelectorAll(`[data-cms="${key}"]`).forEach((el) => {
          if (document.activeElement !== el) {
            el.textContent = val;
          }
          if (key === 'contact_phone' && el.tagName === 'A' && val.trim()) {
            const digits = val.replace(/[^\d+]/g, '');
            if (digits) el.setAttribute('href', `tel:${digits}`);
          }
          if (key === 'contact_email' && el.tagName === 'A' && val.trim()) {
            el.setAttribute('href', `mailto:${val.trim()}`);
          }
        });
        if (key === 'brand_name' && val.trim()) document.title = val.trim();
      });
    }

    if (state.cases && Array.isArray(window.PRICING_CASES)) {
      window.PRICING_CASES.forEach((c) => {
        const s = state.cases[c.id];
        if (!s) return;
        if (s.tabLabel !== undefined) {
          c.tabLabel = s.tabLabel;
          document.querySelectorAll(`[data-case-id="${c.id}"][data-case-field="tabLabel"]`).forEach((tabEl) => {
            if (document.activeElement !== tabEl) tabEl.textContent = s.tabLabel;
          });
        }
        if (s.title !== undefined) c.title = s.title;
        if (s.summary !== undefined) c.summary = s.summary;
        if (s.total !== undefined) c.total = s.total;
        if (s.disclaimer !== undefined) c.disclaimer = s.disclaimer;
        if (s.finishedCaption !== undefined) c.finishedCaption = s.finishedCaption;
        if (s.cadCaption !== undefined) c.cadCaption = s.cadCaption;
        if (s.model3dCaption !== undefined) c.model3dCaption = s.model3dCaption;
        if (Array.isArray(s.parts)) {
          c.parts.forEach((p, idx) => {
            if (!s.parts[idx]) return;
            if (s.parts[idx].key !== undefined) p.key = s.parts[idx].key;
            if (s.parts[idx].desc !== undefined) p.desc = s.parts[idx].desc;
            if (s.parts[idx].price !== undefined) p.price = s.parts[idx].price;
          });
        }
      });
      if (!skipRerender && typeof window.rerenderPricing === 'function') {
        window.rerenderPricing();
      }
    }

    if (state.portfolio && Array.isArray(window.PORTFOLIO_ITEMS)) {
      window.PORTFOLIO_ITEMS.forEach((it) => {
        const s = state.portfolio[it.id];
        if (!s) return;
        if (s.title !== undefined) it.title = s.title;
        if (s.material !== undefined) it.material = s.material;
        if (s.details !== undefined) it.details = s.details;
      });
      if (!skipRerender && typeof window.rerenderPortfolio === 'function') {
        window.rerenderPortfolio();
      }
    }

    if (typeof window.syncHeroCarouselText === 'function') {
      window.syncHeroCarouselText();
    }
    applyAllCrops();
  }

  /* ------------------------------------------------------------------------
   * Preview crop / framing helpers
   * ---------------------------------------------------------------------- */
  window.CMS_GET_CROP = function (id) {
    return (contentState && contentState.crops && contentState.crops[id]) || null;
  };

  window.CMS_SYNC_HERO_CROP = function () {
    applyAllCrops();
    syncCropTriggers();
  };

  function clampNum(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function resolveBoxOrient(box, crop) {
    if (!box.hasAttribute('data-crop-orientations')) return null;
    if (crop && (crop.orientation === 'portrait' || crop.orientation === 'landscape' || crop.orientation === 'square')) {
      return crop.orientation;
    }
    return box.getAttribute('data-crop-default-orient') || 'landscape';
  }

  function applyOrientClass(box, orient) {
    if (!orient) return;
    box.classList.toggle('is-orient-portrait', orient === 'portrait');
    box.classList.toggle('is-orient-square', orient === 'square');
    box.classList.toggle('is-orient-landscape', orient === 'landscape');
    const ratioAttr = orient === 'portrait'
      ? box.getAttribute('data-crop-ratio-portrait')
      : (orient === 'square'
        ? (box.getAttribute('data-crop-ratio-square') || '1')
        : box.getAttribute('data-crop-ratio-landscape'));
    if (ratioAttr) box.setAttribute('data-crop-ratio', ratioAttr);
    const workItem = box.closest('.work-item');
    if (workItem) {
      workItem.classList.toggle('work-item--portrait', orient === 'portrait');
      workItem.classList.toggle('work-item--square', orient === 'square');
      workItem.classList.toggle('work-item--landscape', orient === 'landscape');
    }
  }

  function clearCropOnBox(box) {
    if (!box) return;
    box.classList.remove('is-cropped');
    const orient = resolveBoxOrient(box, null);
    if (orient) applyOrientClass(box, orient);
    box.querySelectorAll('img').forEach((img) => {
      img.style.width = '';
      img.style.height = '';
      img.style.left = '';
      img.style.top = '';
      img.style.transformOrigin = '';
      img.style.objectPosition = '';
    });
  }

  function applyCropToBox(box, crop) {
    if (!box) return;
    const imgs = Array.from(box.querySelectorAll('img'));
    if (!imgs.length) return;

    const orient = resolveBoxOrient(box, crop);
    if (orient) applyOrientClass(box, orient);

    if (!crop || !crop.cw || !crop.ch) {
      clearCropOnBox(box);
      // Hero slides inherit focal point from their corresponding portfolio crop if no hero:* crop exists
      const cid = box.getAttribute('data-crop-id') || '';
      if (cid.startsWith('hero:')) {
        const workCrop = contentState && contentState.crops && contentState.crops['work:' + cid.slice(5)];
        if (workCrop && workCrop.cw && workCrop.ch) {
          const fx = clampNum((workCrop.cx + workCrop.cw / 2) * 100, 0, 100).toFixed(1);
          const fy = clampNum((workCrop.cy + workCrop.ch / 2) * 100, 0, 100).toFixed(1);
          imgs.forEach((im) => { im.style.objectPosition = `${fx}% ${fy}%`; });
        }
      }
      return;
    }

    const applySingle = (img) => {
      let cx = clampNum(crop.cx, 0, 1);
      let cy = clampNum(crop.cy, 0, 1);
      let cw = clampNum(crop.cw, 0.05, 1);
      let ch = clampNum(crop.ch, 0.05, 1);

      const natW = img.naturalWidth;
      const natH = img.naturalHeight;
      const rect = box.getBoundingClientRect();
      const attrRatio = parseFloat(box.getAttribute('data-crop-ratio')) || 1.3333;
      const actualBoxR = (rect.width > 0 && rect.height > 0) ? (rect.width / rect.height) : attrRatio;

      if (natW > 0 && natH > 0) {
        const natR = natW / natH;
        const cropVisualR = (cw * natR) / ch;
        // Re-project around focal center if responsive CSS or orientation changed container ratio
        if (Math.abs(cropVisualR - actualBoxR) / actualBoxR > 0.03) {
          const midX = cx + cw / 2;
          const midY = cy + ch / 2;
          const savedBaseCw = natR >= actualBoxR ? actualBoxR / natR : 1;
          const savedBaseCh = natR >= actualBoxR ? 1 : natR / actualBoxR;
          const origMaxCw = natR >= attrRatio ? attrRatio / natR : 1;
          const zoom = clampNum(origMaxCw / cw, 1, 3);
          cw = savedBaseCw / zoom;
          ch = savedBaseCh / zoom;
          cx = clampNum(midX - cw / 2, 0, Math.max(0, 1 - cw));
          cy = clampNum(midY - ch / 2, 0, Math.max(0, 1 - ch));
        }
      }

      cx = clampNum(cx, 0, Math.max(0, 1 - cw));
      cy = clampNum(cy, 0, Math.max(0, 1 - ch));

      box.classList.add('is-cropped');
      img.style.objectPosition = '';
      img.style.width = `${(100 / cw).toFixed(4)}%`;
      img.style.height = `${(100 / ch).toFixed(4)}%`;
      img.style.left = `${((-cx / cw) * 100).toFixed(4)}%`;
      img.style.top = `${((-cy / ch) * 100).toFixed(4)}%`;
      img.style.transformOrigin = `${((cx + cw / 2) * 100).toFixed(2)}% ${((cy + ch / 2) * 100).toFixed(2)}%`;
    };

    imgs.forEach((img) => {
      if (img.complete && img.naturalWidth > 0) {
        applySingle(img);
      } else {
        img.addEventListener('load', () => applySingle(img), { once: true });
      }
    });
  }

  function applyAllCrops() {
    const crops = (contentState && contentState.crops) || {};
    document.querySelectorAll('[data-crop-id]').forEach((box) => {
      const id = box.getAttribute('data-crop-id');
      applyCropToBox(box, crops[id]);
    });
  }

  function ratioLabel(ratio, orient) {
    const known = [
      [2.3333, '21:9'],
      [1.7778, '16:9'],
      [1.6, '16:10'],
      [1.5, '3:2'],
      [1.3333, '4:3'],
      [1.0, '1:1'],
      [0.75, '3:4'],
      [0.8, '4:5']
    ];
    let lbl = ratio.toFixed(2);
    for (const [val, name] of known) {
      if (Math.abs(ratio - val) < 0.03) {
        lbl = name;
        break;
      }
    }
    if (orient === 'portrait') return `${lbl} (книжная)`;
    if (orient === 'square') return `${lbl} (квадратная)`;
    if (orient === 'landscape') return `${lbl} (альбомная)`;
    return lbl;
  }

  function syncCropTriggers() {
    document.querySelectorAll('[data-crop-id]').forEach((box) => {
      let trig = box.querySelector('[data-crop-open]');
      if (!editActive) {
        if (trig) trig.remove();
        return;
      }
      if (trig) return;
      trig = document.createElement('span');
      trig.className = 'cms-crop-trigger';
      trig.setAttribute('data-crop-open', '');
      trig.setAttribute('role', 'button');
      trig.setAttribute('tabindex', '0');
      trig.setAttribute('aria-label', 'Выбрать кадр превью');
      trig.textContent = 'Кадр';

      const activate = (e) => {
        e.preventDefault();
        e.stopPropagation();
        openCropModal(box);
      };

      trig.addEventListener('click', activate);
      trig.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') activate(e);
      });
      box.appendChild(trig);
    });
  }

  function ensureCropModal() {
    if (cropModal) return cropModal;
    const div = document.createElement('div');
    div.className = 'modal cms-crop-modal';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'cms-crop-title');
    div.hidden = true;
    div.innerHTML = `
      <div class="modal-backdrop" data-crop-close></div>
      <div class="modal-panel">
        <button type="button" class="modal-close" data-crop-close aria-label="Закрыть окно">&times;</button>
        <h3 id="cms-crop-title">Кадрирование превью</h3>
        <p class="modal-desc" data-crop-desc>Перетащите рамку и настройте масштаб. При открытии фото показывается целиком.</p>
        <div class="cms-crop-stage-wrap">
          <div class="cms-crop-stage" data-crop-stage>
            <img src="" alt="Выбор области превью" data-crop-img draggable="false">
            <div class="cms-crop-box" data-crop-box></div>
          </div>
        </div>
        <div class="cms-crop-controls">
          <div class="cms-crop-orient" data-crop-orient role="group" aria-label="Ориентация рамки">
            <button type="button" data-orient-val="landscape" aria-pressed="true">Альбомная</button>
            <button type="button" data-orient-val="square" aria-pressed="false">Квадратная</button>
            <button type="button" data-orient-val="portrait" aria-pressed="false">Книжная</button>
          </div>
          <label class="cms-crop-zoom">
            <span>Масштаб</span>
            <input type="range" min="1" max="3" step="0.02" value="1" data-crop-zoom>
            <span class="cms-crop-zoom-val" data-crop-zoom-val>1.0×</span>
          </label>
          <div class="cms-crop-actions">
            <button type="button" class="btn-primary" data-crop-apply>Применить</button>
            <button type="button" class="cms-crop-btn-reset" data-crop-reset>Сбросить кадр</button>
            <button type="button" class="btn-secondary-text" data-crop-close>Отмена</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(div);

    const imgEl = div.querySelector('[data-crop-img]');
    const stageEl = div.querySelector('[data-crop-stage]');
    const boxEl = div.querySelector('[data-crop-box]');
    const zoomEl = div.querySelector('[data-crop-zoom]');
    const zoomValEl = div.querySelector('[data-crop-zoom-val]');
    const descEl = div.querySelector('[data-crop-desc]');
    const orientWrap = div.querySelector('[data-crop-orient]');
    const orientBtns = Array.from(orientWrap.querySelectorAll('[data-orient-val]'));

    function updateDescAndOrientBtns() {
      if (!cropSession) return;
      descEl.textContent = `Формат превью ${ratioLabel(cropSession.ratio, cropSession.canSwitchOrient ? cropSession.orientation : null)}. Перетащите рамку и настройте масштаб. При открытии фото показывается целиком.`;
      orientWrap.hidden = !cropSession.canSwitchOrient;
      orientBtns.forEach((btn) => {
        const active = btn.getAttribute('data-orient-val') === cropSession.orientation;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    function renderBox() {
      if (!cropSession) return;
      const { cx, cy, cw, ch, zoom } = cropSession;
      boxEl.style.left = `${(cx * 100).toFixed(3)}%`;
      boxEl.style.top = `${(cy * 100).toFixed(3)}%`;
      boxEl.style.width = `${(cw * 100).toFixed(3)}%`;
      boxEl.style.height = `${(ch * 100).toFixed(3)}%`;
      zoomValEl.textContent = `${zoom.toFixed(1)}×`;
      zoomEl.value = String(zoom);
      updateDescAndOrientBtns();
    }

    function close() {
      div.hidden = true;
      document.body.classList.remove('modal-open');
      cropSession = null;
    }

    div.querySelectorAll('[data-crop-close]').forEach((el) => el.addEventListener('click', close));

    document.addEventListener('keydown', (e) => {
      if (!div.hidden && e.key === 'Escape') close();
    });

    orientBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!cropSession || !cropSession.canSwitchOrient) return;
        const nextOrient = btn.getAttribute('data-orient-val');
        if (nextOrient === cropSession.orientation) return;
        const nextRatio = nextOrient === 'portrait'
          ? cropSession.ratioPortrait
          : (nextOrient === 'square' ? cropSession.ratioSquare : cropSession.ratioLandscape);
        const midX = cropSession.cx + cropSession.cw / 2;
        const midY = cropSession.cy + cropSession.ch / 2;
        const natR = cropSession.natR;
        const nextMaxCw = natR >= nextRatio ? nextRatio / natR : 1;
        const nextMaxCh = natR >= nextRatio ? 1 : natR / nextRatio;
        const nextCw = nextMaxCw / cropSession.zoom;
        const nextCh = nextMaxCh / cropSession.zoom;
        cropSession.orientation = nextOrient;
        cropSession.ratio = nextRatio;
        cropSession.maxCw = nextMaxCw;
        cropSession.maxCh = nextMaxCh;
        cropSession.cw = nextCw;
        cropSession.ch = nextCh;
        cropSession.cx = clampNum(midX - nextCw / 2, 0, Math.max(0, 1 - nextCw));
        cropSession.cy = clampNum(midY - nextCh / 2, 0, Math.max(0, 1 - nextCh));
        renderBox();
      });
    });

    zoomEl.addEventListener('input', () => {
      if (!cropSession) return;
      const nextZoom = clampNum(parseFloat(zoomEl.value) || 1, 1, 3);
      const midX = cropSession.cx + cropSession.cw / 2;
      const midY = cropSession.cy + cropSession.ch / 2;
      const nextCw = cropSession.maxCw / nextZoom;
      const nextCh = cropSession.maxCh / nextZoom;
      cropSession.zoom = nextZoom;
      cropSession.cw = nextCw;
      cropSession.ch = nextCh;
      cropSession.cx = clampNum(midX - nextCw / 2, 0, Math.max(0, 1 - nextCw));
      cropSession.cy = clampNum(midY - nextCh / 2, 0, Math.max(0, 1 - nextCh));
      renderBox();
    });

    let dragState = null;

    boxEl.addEventListener('pointerdown', (e) => {
      if (!cropSession) return;
      e.preventDefault();
      const rect = stageEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dragState = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        originCx: cropSession.cx,
        originCy: cropSession.cy,
        stageW: rect.width,
        stageH: rect.height
      };
      boxEl.classList.add('is-dragging');
      try { boxEl.setPointerCapture(e.pointerId); } catch (err) {}
    });

    boxEl.addEventListener('pointermove', (e) => {
      if (!dragState || !cropSession) return;
      const dx = (e.clientX - dragState.startX) / dragState.stageW;
      const dy = (e.clientY - dragState.startY) / dragState.stageH;
      cropSession.cx = clampNum(dragState.originCx + dx, 0, Math.max(0, 1 - cropSession.cw));
      cropSession.cy = clampNum(dragState.originCy + dy, 0, Math.max(0, 1 - cropSession.ch));
      renderBox();
    });

    const endDrag = () => {
      if (!dragState) return;
      boxEl.classList.remove('is-dragging');
      try { boxEl.releasePointerCapture(dragState.pointerId); } catch (err) {}
      dragState = null;
    };
    boxEl.addEventListener('pointerup', endDrag);
    boxEl.addEventListener('pointercancel', endDrag);

    div.querySelector('[data-crop-apply]').addEventListener('click', () => {
      if (!cropSession) return;
      const wasInPortfolio = Boolean(cropSession.box && cropSession.box.closest('[data-portfolio-grid]'));
      contentState.crops = contentState.crops || {};
      const entry = {
        cx: Number(cropSession.cx.toFixed(4)),
        cy: Number(cropSession.cy.toFixed(4)),
        cw: Number(cropSession.cw.toFixed(4)),
        ch: Number(cropSession.ch.toFixed(4))
      };
      if (cropSession.canSwitchOrient) {
        entry.orientation = cropSession.orientation;
      }
      contentState.crops[cropSession.id] = entry;
      if (wasInPortfolio && typeof window.rerenderPortfolio === 'function') {
        window.rerenderPortfolio();
      } else {
        applyAllCrops();
      }
      saveDraft();
      close();
    });

    div.querySelector('[data-crop-reset]').addEventListener('click', () => {
      if (!cropSession) return;
      const wasInPortfolio = Boolean(cropSession.box && cropSession.box.closest('[data-portfolio-grid]'));
      if (contentState.crops && cropSession.id in contentState.crops) {
        delete contentState.crops[cropSession.id];
      }
      if (wasInPortfolio && typeof window.rerenderPortfolio === 'function') {
        window.rerenderPortfolio();
      } else {
        applyAllCrops();
      }
      saveDraft();
      close();
    });

    div._renderBox = renderBox;
    div._imgEl = imgEl;
    cropModal = div;
    return div;
  }

  function openCropModal(box) {
    if (!box) return;
    const cropId = box.getAttribute('data-crop-id');
    const canSwitchOrient = box.hasAttribute('data-crop-orientations') && box.getAttribute('data-crop-lock-orientation') !== 'true';
    const ratioLandscape = parseFloat(box.getAttribute('data-crop-ratio-landscape')) || parseFloat(box.getAttribute('data-crop-ratio')) || 1.3333;
    const ratioSquare = parseFloat(box.getAttribute('data-crop-ratio-square')) || 1;
    const ratioPortrait = parseFloat(box.getAttribute('data-crop-ratio-portrait')) || 0.75;
    const defaultOrient = box.getAttribute('data-crop-default-orient') || 'landscape';
    const existing = contentState.crops && contentState.crops[cropId];
    const startOrient = canSwitchOrient
      ? ((existing && (existing.orientation === 'portrait' || existing.orientation === 'landscape' || existing.orientation === 'square')) ? existing.orientation : defaultOrient)
      : 'landscape';
    const ratio = canSwitchOrient
      ? (startOrient === 'portrait' ? ratioPortrait : (startOrient === 'square' ? ratioSquare : ratioLandscape))
      : (parseFloat(box.getAttribute('data-crop-ratio')) || 1.3333);

    const litOnyx = box.querySelector('.onyx-img-lit.is-visible');
    const targetImg = litOnyx || box.querySelector('img');
    if (!targetImg) return;
    const imgSrc = targetImg.currentSrc || targetImg.getAttribute('src');

    const modal = ensureCropModal();
    const imgEl = modal._imgEl;

    const initSession = () => {
      const natW = imgEl.naturalWidth || 4;
      const natH = imgEl.naturalHeight || 3;
      const natR = natW / natH;
      const maxCw = natR >= ratio ? ratio / natR : 1;
      const maxCh = natR >= ratio ? 1 : natR / ratio;

      let cx, cy, cw, ch, zoom;
      if (existing && existing.cw && existing.ch) {
        zoom = clampNum(maxCw / existing.cw, 1, 3);
        cw = maxCw / zoom;
        ch = maxCh / zoom;
        cx = clampNum(existing.cx, 0, Math.max(0, 1 - cw));
        cy = clampNum(existing.cy, 0, Math.max(0, 1 - ch));
      } else {
        zoom = 1;
        cw = maxCw;
        ch = maxCh;
        cx = (1 - cw) / 2;
        cy = (1 - ch) / 2;
      }

      cropSession = {
        id: cropId,
        box,
        natR,
        ratio,
        canSwitchOrient,
        orientation: startOrient,
        ratioLandscape,
        ratioSquare,
        ratioPortrait,
        maxCw,
        maxCh,
        zoom,
        cx,
        cy,
        cw,
        ch
      };
      modal._renderBox();
    };

    modal.hidden = false;
    document.body.classList.add('modal-open');

    if (imgEl.getAttribute('src') === imgSrc && imgEl.complete && imgEl.naturalWidth > 0) {
      initSession();
    } else {
      imgEl.onload = initSession;
      imgEl.src = imgSrc;
    }
  }

  function setStatus(msg, kind) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.className = 'cms-bar-text' + (kind ? ` is-${kind}` : '');
  }

  function computeSig(rawText) {
    let h = 2166136261;
    for (let i = 0; i < rawText.length; i++) {
      h ^= rawText.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `${rawText.length}:${(h >>> 0).toString(16)}`;
  }

  function saveDraft() {
    hasUnsaved = true;
    safeSet(DRAFT_KEY, JSON.stringify({ baseSig: remoteSig, state: contentState }));
    setStatus('Есть несохраненные правки. Нажмите «Сохранить на сайт», чтобы опубликовать.', 'dirty');
  }

  function bindEditable(el, onUpdate) {
    if (el.dataset.cmsBound === '1') return;
    el.dataset.cmsBound = '1';

    if (el.tagName === 'A' || (el.tagName === 'BUTTON' && el.getAttribute('type') === 'submit')) {
      el.addEventListener('click', (e) => {
        if (editActive) e.preventDefault();
      });
    }

    el.addEventListener('input', () => {
      if (!editActive) return;
      const raw = (el.innerText || el.textContent || '').replace(/\r\n/g, '\n');
      onUpdate(raw);
      saveDraft();
    });
  }

  function syncEditableAttributes() {
    const allTargets = document.querySelectorAll('[data-cms], [data-case-field], [data-part-field], [data-work-field]');
    allTargets.forEach((el) => {
      if (editActive) {
        el.setAttribute('contenteditable', 'true');
        el.setAttribute('spellcheck', 'true');
      } else {
        el.removeAttribute('contenteditable');
        el.removeAttribute('spellcheck');
      }

      if (el.hasAttribute('data-cms')) {
        const key = el.getAttribute('data-cms');
        bindEditable(el, (val) => {
          contentState.texts[key] = val;
          if (key === 'brand_name' && val) document.title = val;
          if (key === 'contact_phone' && el.tagName === 'A' && val) {
            const digits = val.replace(/[^\d+]/g, '');
            if (digits) el.setAttribute('href', `tel:${digits}`);
          }
        });
      } else if (el.hasAttribute('data-case-field')) {
        bindEditable(el, (val) => {
          const cid = el.getAttribute('data-case-id');
          const field = el.getAttribute('data-case-field');
          if (!cid || !field) return;
          contentState.cases[cid] = contentState.cases[cid] || { parts: [] };
          contentState.cases[cid][field] = val;
          const obj = (window.PRICING_CASES || []).find((c) => c.id === cid);
          if (obj) obj[field] = val;
        });
      } else if (el.hasAttribute('data-part-field')) {
        bindEditable(el, (val) => {
          const cid = el.getAttribute('data-case-id');
          const idx = Number(el.getAttribute('data-part-idx'));
          const field = el.getAttribute('data-part-field');
          if (!cid || !field || Number.isNaN(idx)) return;
          contentState.cases[cid] = contentState.cases[cid] || { parts: [] };
          if (contentState.cases[cid].parts[idx]) {
            contentState.cases[cid].parts[idx][field] = val;
          }
          const obj = (window.PRICING_CASES || []).find((c) => c.id === cid);
          if (obj && obj.parts && obj.parts[idx]) obj.parts[idx][field] = val;
        });
      } else if (el.hasAttribute('data-work-field')) {
        bindEditable(el, (val) => {
          const pid = el.getAttribute('data-work-id');
          const field = el.getAttribute('data-work-field');
          if (!pid || !field) return;
          contentState.portfolio[pid] = contentState.portfolio[pid] || {};
          contentState.portfolio[pid][field] = val;
          const item = (window.PORTFOLIO_ITEMS || []).find((it) => it.id === pid);
          if (item) item[field] = val;
        });
      }
    });
  }

  function escapeCsvCell(val) {
    const s = String(val || '').replace(/\r?\n/g, ' ').trim();
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function exportCsv() {
    const lines = ['key,Раздел / блок,Текст'];
    const seen = new Set();
    document.querySelectorAll('[data-cms]').forEach((el) => {
      const key = el.getAttribute('data-cms');
      if (!key || seen.has(key)) return;
      seen.add(key);
      lines.push([escapeCsvCell(key), escapeCsvCell(el.getAttribute('data-cms-label') || key), escapeCsvCell(el.textContent)].join(','));
    });
    Object.keys(contentState.cases || {}).forEach((cid) => {
      const c = contentState.cases[cid];
      lines.push([escapeCsvCell(`${cid}.title`), escapeCsvCell('Кейс: заголовок'), escapeCsvCell(c.title)].join(','));
      lines.push([escapeCsvCell(`${cid}.summary`), escapeCsvCell('Кейс: описание'), escapeCsvCell(c.summary)].join(','));
      lines.push([escapeCsvCell(`${cid}.total`), escapeCsvCell('Кейс: ориентир цены'), escapeCsvCell(c.total)].join(','));
      lines.push([escapeCsvCell(`${cid}.disclaimer`), escapeCsvCell('Кейс: примечание к цене'), escapeCsvCell(c.disclaimer)].join(','));
      (c.parts || []).forEach((p, idx) => {
        lines.push([escapeCsvCell(`${cid}.part${idx + 1}`), escapeCsvCell(`Кейс: ${p.key}`), escapeCsvCell(`${p.desc} (${p.price})`)].join(','));
      });
    });
    Object.keys(contentState.portfolio || {}).forEach((pid) => {
      const p = contentState.portfolio[pid];
      lines.push([escapeCsvCell(`work.${pid}`), escapeCsvCell('Портфолио'), escapeCsvCell(`${p.title} / ${p.material}`)].join(','));
    });

    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Тексты_сайта.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  }

  function ensureTokenModal() {
    if (tokenModal) return tokenModal;
    const div = document.createElement('div');
    div.className = 'modal cms-token-modal';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-labelledby', 'cms-tok-title');
    div.hidden = true;
    div.innerHTML = `
      <div class="modal-backdrop" data-tok-close></div>
      <div class="modal-panel">
        <button type="button" class="modal-close" data-tok-close aria-label="Закрыть окно">&times;</button>
        <h3 id="cms-tok-title">Токен GitHub для сохранения</h3>
        <p class="modal-desc">
          Чтобы кнопка «Сохранить на сайт» могла обновлять файлы прямо в репозитории
          <strong>${window.CMS_CONFIG.owner}/${window.CMS_CONFIG.repo}</strong>, нужен ваш личный токен. Он хранится только в этом браузере.
        </p>
        <ol class="cms-tok-steps">
          <li>Откройте <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">страницу создания токена GitHub</a>.</li>
          <li>В разделе Repository access выберите Only select repositories: <strong>${window.CMS_CONFIG.repo}</strong>.</li>
          <li>В Permissions → Contents выберите <strong>Read and write</strong> и нажмите Generate token.</li>
        </ol>
        <form class="inquiry-form" data-tok-form novalidate>
          <div class="field-group">
            <label for="cms-tok-input">Вставьте токен (начинается с github_pat_)</label>
            <input id="cms-tok-input" type="password" placeholder="github_pat_..." autocomplete="off">
          </div>
          <div class="cms-tok-actions">
            <button type="submit" class="btn-primary">Сохранить токен</button>
            <button type="button" class="btn-secondary-text" data-tok-clear>Удалить сохраненный</button>
          </div>
          <div class="form-feedback" data-tok-feedback hidden></div>
        </form>
      </div>
    `;
    document.body.appendChild(div);

    const input = div.querySelector('#cms-tok-input');
    const fb = div.querySelector('[data-tok-feedback]');

    const close = () => {
      div.hidden = true;
      document.body.classList.remove('modal-open');
    };

    div.querySelectorAll('[data-tok-close]').forEach((el) => el.addEventListener('click', close));
    div.querySelector('[data-tok-clear]').addEventListener('click', () => {
      safeRemove(TOKEN_KEY);
      input.value = '';
      fb.hidden = false;
      fb.className = 'form-feedback';
      fb.textContent = 'Токен удален из этого браузера.';
      setStatus('Токен удален. Для публикации потребуется ввести новый.', '');
    });

    div.querySelector('[data-tok-form]').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (val.length < 15) {
        fb.hidden = false;
        fb.className = 'form-feedback is-error';
        fb.textContent = 'Проверьте токен: строка выглядит слишком короткой.';
        return;
      }
      safeSet(TOKEN_KEY, val);
      close();
      if (pendingPublishAfterToken) {
        pendingPublishAfterToken = false;
        publishToGitHub();
      } else {
        setStatus('Токен сохранен в браузере. Можно нажать «Сохранить на сайт».', 'ok');
      }
    });

    tokenModal = div;
    return div;
  }

  function openTokenModal(publishAfter) {
    pendingPublishAfterToken = Boolean(publishAfter);
    const modal = ensureTokenModal();
    const input = modal.querySelector('#cms-tok-input');
    const fb = modal.querySelector('[data-tok-feedback]');
    input.value = safeGet(TOKEN_KEY) || '';
    fb.hidden = true;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    setTimeout(() => input.focus(), 40);
  }

  async function publishToGitHub() {
    const token = safeGet(TOKEN_KEY);
    if (!token) {
      openTokenModal(true);
      return;
    }

    const { owner, repo, branch, filePath } = window.CMS_CONFIG;
    const apiBase = `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`;

    if (publishBtn) publishBtn.disabled = true;
    setStatus('Отправляем изменения в репозиторий GitHub...', '');

    try {
      const getRes = await fetch(`${apiBase}?ref=${encodeURIComponent(branch)}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json'
        }
      });

      if (getRes.status === 401 || getRes.status === 403) {
        throw new Error('Токен не подошел или нет права Contents: Read and write для stone-lab.');
      }

      let sha = undefined;
      if (getRes.ok) {
        const meta = await getRes.json();
        sha = meta.sha;
      } else if (getRes.status !== 404) {
        throw new Error(`Ошибка чтения GitHub (${getRes.status}).`);
      }

      const body = {
        message: 'Обновление текстов сайта через редактор',
        content: utf8ToBase64(JSON.stringify(contentState, null, 2) + '\n'),
        branch
      };
      if (sha) body.sha = sha;

      const putRes = await fetch(apiBase, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/vnd.github+json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });

      if (putRes.status === 401 || putRes.status === 403) {
        throw new Error('Нет прав на запись в репозиторий. Проверьте токен GitHub.');
      }
      if (!putRes.ok) {
        throw new Error(`GitHub вернул ошибку (${putRes.status}). Попробуйте еще раз.`);
      }

      hasUnsaved = false;
      safeRemove(DRAFT_KEY);
      setStatus('Сохранено в GitHub. Сайт обновится для всех примерно через 30 секунд.', 'ok');
    } catch (err) {
      setStatus(err.message || 'Не удалось сохранить правки в GitHub.', 'error');
      if (err.message && /Токен|прав/i.test(err.message)) {
        openTokenModal(true);
      }
    } finally {
      if (publishBtn) publishBtn.disabled = false;
    }
  }

  function ensureTogglePlaque() {
    if (toggleBtn) return toggleBtn;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cms-toggle';
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 20h9"/>
        <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
      <span>Редактор</span>
    `;
    btn.addEventListener('click', () => setEditMode(!editActive));
    document.body.appendChild(btn);
    toggleBtn = btn;
    return btn;
  }

  function ensureEditorBar() {
    if (editorBar) return editorBar;
    const bar = document.createElement('div');
    bar.className = 'cms-bar';
    bar.hidden = true;
    bar.innerHTML = `
      <span class="cms-bar-text" data-cms-status>Режим правки: кликните по любому тексту, заголовку или цене</span>
      <div class="cms-bar-actions">
        <button type="button" class="cms-btn cms-btn--primary" data-cms-publish>Сохранить на сайт</button>
        <button type="button" class="cms-btn" data-cms-token>Токен GitHub</button>
        <button type="button" class="cms-btn" data-cms-export>Скачать CSV</button>
        <button type="button" class="cms-btn" data-cms-reset>Сбросить</button>
        <button type="button" class="cms-btn" data-cms-exit>Выйти</button>
      </div>
    `;
    document.body.appendChild(bar);
    editorBar = bar;
    statusEl = bar.querySelector('[data-cms-status]');
    publishBtn = bar.querySelector('[data-cms-publish]');

    publishBtn.addEventListener('click', publishToGitHub);
    bar.querySelector('[data-cms-token]').addEventListener('click', () => openTokenModal(false));
    bar.querySelector('[data-cms-export]').addEventListener('click', exportCsv);
    bar.querySelector('[data-cms-reset]').addEventListener('click', () => {
      safeRemove(DRAFT_KEY);
      location.reload();
    });
    bar.querySelector('[data-cms-exit]').addEventListener('click', () => setEditMode(false));

    return bar;
  }

  function setEditMode(enabled) {
    editActive = Boolean(enabled);
    document.body.classList.toggle('cms-editing', editActive);
    ensureTogglePlaque();
    ensureEditorBar();

    toggleBtn.hidden = editActive;
    toggleBtn.setAttribute('aria-pressed', String(editActive));
    editorBar.hidden = !editActive;

    syncEditableAttributes();
    syncCropTriggers();
    applyStateToPage(contentState, true);
    if (editActive && !hasUnsaved) {
      setStatus('Режим правки: кликните по тексту или кнопке «Кадр» на фото', '');
    }
  }

  async function loadRemoteContent() {
    if (location.protocol === 'file:') return;
    try {
      const res = await fetch(`${window.CMS_CONFIG.filePath}?v=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const rawText = await res.text();
      remoteSig = computeSig(rawText);
      const remote = JSON.parse(rawText);
      mergeState(contentState, remote);
      applyStateToPage(contentState, false);
    } catch (err) {
      // Keep built-in defaults silently
    }
  }

  document.addEventListener('cms:dom-updated', () => {
    syncEditableAttributes();
    syncCropTriggers();
    applyAllCrops();
    if (contentState && contentState.texts) {
      Object.keys(contentState.texts).forEach((key) => {
        if (contentState.texts[key] === undefined || contentState.texts[key] === null) return;
        const val = String(contentState.texts[key]);
        document.querySelectorAll(`[data-cms="${key}"]`).forEach((el) => {
          if (document.activeElement !== el && el.hasAttribute('data-cms')) {
            if (!el.dataset.cmsHydrated && (el.classList.contains('filter-tab') || el.classList.contains('stage-tab') || el.classList.contains('portal3d-label') || el.classList.contains('portal3d-mode-btn'))) {
              el.textContent = val;
              el.dataset.cmsHydrated = '1';
            }
          }
        });
      });
    }
  });

  document.addEventListener('DOMContentLoaded', async () => {
    contentState = snapshotDefaults();
    await loadRemoteContent();

    // Purge legacy v2 draft so stale snapshots never overwrite updated site content
    safeRemove(LEGACY_DRAFT_KEY);

    // Restore unsaved local draft only if it matches the current remote content.json signature
    const draftRaw = safeGet(DRAFT_KEY);
    if (draftRaw) {
      try {
        const parsed = JSON.parse(draftRaw);
        const draftState = parsed && parsed.state ? parsed.state : parsed;
        const baseSig = parsed && parsed.baseSig ? parsed.baseSig : '';
        if (remoteSig && baseSig !== remoteSig) {
          safeRemove(DRAFT_KEY);
        } else {
          mergeState(contentState, draftState);
          applyStateToPage(contentState, false);
          hasUnsaved = true;
        }
      } catch (err) {
        safeRemove(DRAFT_KEY);
      }
    }

    ensureTogglePlaque();
    ensureEditorBar();
    applyAllCrops();

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(applyAllCrops, 120);
    }, { passive: true });

    const params = new URLSearchParams(location.search);
    if (params.get('edit') === '1') {
      setEditMode(true);
      if (hasUnsaved) {
        setStatus('Восстановлен локальный черновик. Нажмите «Сохранить на сайт», чтобы опубликовать.', 'dirty');
      }
    }
  });
})();
