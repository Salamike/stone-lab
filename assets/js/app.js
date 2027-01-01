/* Shared interactive behaviors for all three landing page templates.
 * Zero external dependencies, accessible controls, smooth transitions.
 */

(function () {
  'use strict';

  const categories = window.PORTFOLIO_CATEGORIES || [];
  const items = window.PORTFOLIO_ITEMS || [];
  const pricingCases = window.PRICING_CASES || [];

  function escapeHtml(value) {
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
   * 1. Scroll-aware header & mobile navigation
   * ---------------------------------------------------------------------- */
  function initHeader() {
    const header = document.querySelector('[data-header]');
    if (header) {
      const updateScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 40);
      };
      updateScroll();
      window.addEventListener('scroll', updateScroll, { passive: true });
    }

    const menuBtn = document.querySelector('[data-menu-toggle]');
    const nav = document.querySelector('[data-nav]');
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        document.body.classList.toggle('nav-open', isOpen);
      });

      nav.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('click', () => {
          nav.classList.remove('is-open');
          menuBtn.setAttribute('aria-expanded', 'false');
          document.body.classList.remove('nav-open');
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
   * 1b. Hero Carousel (5 random works, 1 from each of first 5 categories)
   * ---------------------------------------------------------------------- */
  function initHeroCarousel() {
    const root = document.querySelector('[data-hero-carousel]');
    if (!root || !items.length) return;

    const targetCats = ['modern', 'classic', 'wood', 'onyx', 'interior'];
    const catLabelMap = {};
    categories.forEach((c) => { catLabelMap[c.id] = c.label; });

    const picked = [];
    targetCats.forEach((catId) => {
      const catItems = items.filter((it) => it.category === catId);
      if (!catItems.length) return;
      const landPool = catItems.filter((it) => it.aspect !== 'portrait');
      const pool = landPool.length ? landPool : catItems;
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      if (chosen) picked.push(chosen);
    });

    // Fisher-Yates shuffle
    for (let i = picked.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = picked[i];
      picked[i] = picked[j];
      picked[j] = tmp;
    }

    if (!picked.length) return;

    const slidesHtml = picked
      .map(
        (it, idx) => `
        <div class="hero-slide${idx === 0 ? ' is-active' : ''}" data-slide-idx="${idx}" data-crop-id="hero:${escapeHtml(it.id)}" data-crop-ratio="1.6" data-crop-lock-orientation="true">
          <img src="${escapeHtml(it.img)}" alt="${escapeHtml(it.title)}, ${escapeHtml(it.material)}" decoding="async">
        </div>`
      )
      .join('');

    const dotsHtml = picked
      .map(
        (it, idx) =>
          `<button type="button" class="hero-dot${idx === 0 ? ' is-active' : ''}" data-hero-dot="${idx}" aria-label="Показать слайд ${idx + 1}: ${escapeHtml(it.title)}" aria-pressed="${idx === 0}"></button>`
      )
      .join('');

    root.innerHTML = `
      ${slidesHtml}
      <div class="hero-carousel-bar">
        <div class="hero-carousel-caption">
          <div class="hero-carousel-title" data-hero-title>${escapeHtml(picked[0].title)}</div>
          <div class="hero-carousel-cat" data-hero-cat>${escapeHtml(catLabelMap[picked[0].category] || '')}</div>
        </div>
        <div class="hero-carousel-controls" role="group" aria-label="Управление каруселью">
          <button type="button" class="hero-arrow" data-hero-prev aria-label="Предыдущее фото">&#8249;</button>
          <div class="hero-dots">${dotsHtml}</div>
          <button type="button" class="hero-arrow" data-hero-next aria-label="Следующее фото">&#8250;</button>
        </div>
      </div>
    `;

    const slideEls = Array.from(root.querySelectorAll('.hero-slide'));
    const dotEls = Array.from(root.querySelectorAll('[data-hero-dot]'));
    const titleEl = root.querySelector('[data-hero-title]');
    const catEl = root.querySelector('[data-hero-cat]');
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let activeIdx = 0;
    let isPaused = false;
    let timerId = null;

    function goTo(nextIdx) {
      activeIdx = (nextIdx + picked.length) % picked.length;
      slideEls.forEach((el, i) => el.classList.toggle('is-active', i === activeIdx));
      dotEls.forEach((el, i) => {
        const act = i === activeIdx;
        el.classList.toggle('is-active', act);
        el.setAttribute('aria-pressed', String(act));
      });
      const current = picked[activeIdx];
      if (titleEl) titleEl.textContent = current.title;
      if (catEl) catEl.textContent = catLabelMap[current.category] || '';
      if (typeof window.CMS_SYNC_HERO_CROP === 'function') window.CMS_SYNC_HERO_CROP();
    }

    function stopAuto() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function startAuto() {
      stopAuto();
      if (reducedMotion || picked.length <= 1) return;
      timerId = setInterval(() => {
        if (isPaused || document.hidden || document.body.classList.contains('cms-editing')) return;
        goTo(activeIdx + 1);
      }, 5200);
    }

    root.querySelector('[data-hero-prev]').addEventListener('click', (e) => {
      e.stopPropagation();
      goTo(activeIdx - 1);
      startAuto();
    });

    root.querySelector('[data-hero-next]').addEventListener('click', (e) => {
      e.stopPropagation();
      goTo(activeIdx + 1);
      startAuto();
    });

    dotEls.forEach((dot) => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        goTo(Number(dot.getAttribute('data-hero-dot')));
        startAuto();
      });
    });

    slideEls.forEach((sl, idx) => {
      sl.addEventListener('click', (e) => {
        if (e.target.closest('.cms-crop-trigger') || e.target.closest('.hero-carousel-controls')) return;
        if (document.body.classList.contains('cms-editing')) return;
        openLightbox(picked, idx);
      });
    });

    root.addEventListener('mouseenter', () => { isPaused = true; });
    root.addEventListener('mouseleave', () => { isPaused = false; });
    root.addEventListener('focusin', () => { isPaused = true; });
    root.addEventListener('focusout', () => { isPaused = false; });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAuto();
      else startAuto();
    });

    window.syncHeroCarouselText = () => {
      const current = picked[activeIdx];
      if (!current) return;
      if (titleEl) titleEl.textContent = current.title;
      const cat = categories.find((c) => c.id === current.category);
      if (catEl && cat) catEl.textContent = cat.label;
    };

    window.__HERO_SLIDES = picked.map((it) => ({ id: it.id, category: it.category, title: it.title }));

    startAuto();
    document.dispatchEvent(new CustomEvent('cms:dom-updated'));
  }

  /* ------------------------------------------------------------------------
   * 2. Portfolio filter tabs & balanced multi-orientation masonry grid
   * ---------------------------------------------------------------------- */
  let currentLightboxList = [];
  let currentLightboxIndex = 0;

  function getPortfolioColCount() {
    if (window.innerWidth <= 760) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function initPortfolio() {
    const tabsContainer = document.querySelector('[data-portfolio-tabs]');
    const grid = document.querySelector('[data-portfolio-grid]');
    const toggleBtn = document.querySelector('[data-portfolio-more]');
    if (!tabsContainer || !grid) return;

    let activeCat = 'all';
    let showAllInDefault = false;
    let lastColCount = getPortfolioColCount();

    tabsContainer.innerHTML = categories
      .map(
        (cat, idx) =>
          `<button type="button" role="tab" class="filter-tab${idx === 0 ? ' is-active' : ''}" aria-selected="${idx === 0}" data-cat="${escapeHtml(cat.id)}" data-cms="cat_${escapeHtml(cat.id)}" data-cms-label="Вкладка работ: ${escapeHtml(cat.label)}">${escapeHtml(cat.label)}</button>`
      )
      .join('');

    function getEffectiveOrient(item) {
      const savedCrop = typeof window.CMS_GET_CROP === 'function'
        ? window.CMS_GET_CROP('work:' + item.id)
        : null;
      if (savedCrop && (savedCrop.orientation === 'portrait' || savedCrop.orientation === 'landscape' || savedCrop.orientation === 'square')) {
        return savedCrop.orientation;
      }
      if (item.aspect === 'square') return 'square';
      return item.aspect === 'portrait' ? 'portrait' : 'landscape';
    }

    function setActiveTab(catId) {
      activeCat = catId;
      tabsContainer.querySelectorAll('[role="tab"]').forEach((t) => {
        const active = t.getAttribute('data-cat') === catId;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
    }

    function renderGrid() {
      const filtered = activeCat === 'all'
        ? (showAllInDefault ? items : items.filter((item) => item.featured))
        : items.filter((item) => item.category === activeCat);

      currentLightboxList = filtered;

      const colCount = getPortfolioColCount();
      lastColCount = colCount;
      const cols = Array.from({ length: colCount }, () => []);
      const heights = new Array(colCount).fill(0);

      filtered.forEach((item, index) => {
        const defaultOrient = item.aspect === 'square' ? 'square' : (item.aspect === 'portrait' ? 'portrait' : 'landscape');
        const orient = getEffectiveOrient(item);
        const weight = orient === 'portrait' ? 1.68 : (orient === 'square' ? 1.35 : 1.08);
        let minIdx = 0;
        for (let c = 1; c < colCount; c++) {
          if (heights[c] < heights[minIdx]) minIdx = c;
        }
        const ratio = orient === 'portrait' ? '0.75' : (orient === 'square' ? '1' : '1.3333');
        cols[minIdx].push(`
          <figure class="work-item work-item--${orient}" data-index="${index}">
            <button type="button" class="work-trigger" data-open-lightbox="${index}" aria-label="Открыть фото: ${escapeHtml(item.title)}">
              <div class="work-media is-orient-${orient}" data-crop-id="work:${escapeHtml(item.id)}" data-crop-orientations="landscape,square,portrait" data-crop-default-orient="${defaultOrient}" data-crop-ratio="${ratio}" data-crop-ratio-landscape="1.3333" data-crop-ratio-square="1" data-crop-ratio-portrait="0.75">
                <img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.title)}, ${escapeHtml(item.material)}" decoding="async">
              </div>
              <figcaption class="work-caption">
                <span class="work-title" data-work-id="${escapeHtml(item.id)}" data-work-field="title" data-cms-label="Работа: ${escapeHtml(item.title)}">${escapeHtml(item.title)}</span>
                <span class="work-meta" data-work-id="${escapeHtml(item.id)}" data-work-field="material" data-cms-label="Материал: ${escapeHtml(item.title)}">${escapeHtml(item.material)}</span>
              </figcaption>
            </button>
          </figure>`);
        heights[minIdx] += weight;
      });

      grid.innerHTML = cols
        .map((cards) => `<div class="portfolio-col">${cards.join('')}</div>`)
        .join('');

      if (toggleBtn) {
        toggleBtn.hidden = false;
        const isFullArchive = activeCat === 'all' && showAllInDefault;
        toggleBtn.textContent = isFullArchive
          ? 'Показать избранные'
          : `Показать весь архив (${items.length})`;
      }

      grid.querySelectorAll('[data-open-lightbox]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          if (e.target.closest('.cms-crop-trigger')) {
            e.preventDefault();
            return;
          }
          if (document.body.classList.contains('cms-editing') && e.target.closest('.work-caption')) {
            e.preventDefault();
            return;
          }
          const idx = Number(btn.getAttribute('data-open-lightbox'));
          openLightbox(currentLightboxList, idx);
        });
      });

      document.dispatchEvent(new CustomEvent('cms:dom-updated'));
    }

    window.rerenderPortfolio = renderGrid;

    let colResizeTimer = null;
    window.addEventListener('resize', () => {
      if (colResizeTimer) clearTimeout(colResizeTimer);
      colResizeTimer = setTimeout(() => {
        if (getPortfolioColCount() !== lastColCount) {
          renderGrid();
        }
      }, 140);
    }, { passive: true });

    tabsContainer.querySelectorAll('[role="tab"]').forEach((tab) => {
      tab.addEventListener('click', () => {
        setActiveTab(tab.getAttribute('data-cat'));
        renderGrid();
      });
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        if (document.body.classList.contains('cms-editing')) return;
        if (activeCat !== 'all') {
          setActiveTab('all');
          showAllInDefault = true;
          renderGrid();
          const worksEl = document.getElementById('works');
          if (worksEl) {
            const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            worksEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
          }
          return;
        }
        showAllInDefault = !showAllInDefault;
        renderGrid();
      });
    }

    renderGrid();

    // Standalone clickable photos (workshop, master, onyx highlight)
    document.querySelectorAll('[data-zoom-img]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('.cms-crop-trigger')) {
          e.preventDefault();
          return;
        }
        const src = el.getAttribute('data-zoom-img');
        const title = el.getAttribute('data-zoom-title') || 'Работа мастерской';
        const details = el.getAttribute('data-zoom-meta') || '';
        openLightbox([{ img: src, title, material: details, details: '' }], 0);
      });
    });
  }

  /* ------------------------------------------------------------------------
   * 3. Interactive Onyx Backlight toggle (Before / After)
   * ---------------------------------------------------------------------- */
  function initOnyxToggle() {
    const widget = document.querySelector('[data-onyx-toggle]');
    if (!widget) return;

    const litImg = widget.querySelector('[data-onyx-lit]');
    const caption = widget.querySelector('[data-onyx-state-text]');
    const controls = widget.querySelectorAll('[data-onyx-mode]');

    const stage = widget.querySelector('.onyx-stage');
    if (stage) {
      stage.addEventListener('click', (e) => {
        if (e.target.closest('.cms-crop-trigger')) {
          e.preventDefault();
          return;
        }
        const isLit = litImg && litImg.classList.contains('is-visible');
        const src = isLit ? 'assets/img/hero-onyx-lit.jpg' : 'assets/img/hero-onyx-unlit.jpg';
        const stateLabel = isLit ? 'Панно из оникса с включенной подсветкой' : 'Панно из оникса без подсветки';
        openLightbox([{ img: src, title: stateLabel, material: 'Зеркальная раскладка bookmatch из четырех плит', details: '' }], 0);
      });
    }

    controls.forEach((btn) => {
      btn.addEventListener('click', () => {
        const isOn = btn.getAttribute('data-onyx-mode') === 'on';
        controls.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        if (litImg) {
          litImg.classList.toggle('is-visible', isOn);
        }
        if (caption) {
          caption.textContent = isOn
            ? 'Подсветка включена: видна внутренняя структура оникса'
            : 'Подсветка выключена: спокойная графика натурального камня';
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
   * 4. Interactive Pricing Breakdown + Stage Switcher (Photo / CAD / 3D / Workshop)
   * ---------------------------------------------------------------------- */
  function initPricingCases() {
    const tabsEl = document.querySelector('[data-case-tabs]');
    const stageEl = document.querySelector('[data-case-stage]');
    const stageTabsEl = document.querySelector('[data-stage-tabs]');
    const breakdownEl = document.querySelector('[data-case-breakdown]');
    const titleEl = document.querySelector('[data-case-title]');
    const summaryEl = document.querySelector('[data-case-summary]');
    const totalEl = document.querySelector('[data-case-total]');
    const disclaimerEl = document.querySelector('[data-case-disclaimer]');
    if (!tabsEl || !stageEl || !breakdownEl || !pricingCases.length) return;

    let activeCaseIdx = 0;
    let activeStage = pricingCases[0].interactive3d ? 'model3d' : 'finished';
    let cleanup3D = null;

    const stages = [
      { id: 'finished', label: 'Готовый объект' },
      { id: 'cad', label: 'Чертеж' },
      { id: 'model3d', label: '3D-схема' }
    ];

    tabsEl.innerHTML = pricingCases
      .map(
        (c, idx) =>
          `<button type="button" role="tab" class="case-tab${idx === 0 ? ' is-active' : ''}" aria-selected="${idx === 0}" data-case-idx="${idx}" data-case-id="${escapeHtml(c.id)}" data-case-field="tabLabel">${escapeHtml(c.tabLabel)}</button>`
      )
      .join('');

    if (stageTabsEl) {
      stageTabsEl.innerHTML = stages
        .map(
          (s) =>
            `<button type="button" role="tab" class="stage-tab${s.id === activeStage ? ' is-active' : ''}" aria-selected="${s.id === activeStage}" data-stage="${escapeHtml(s.id)}" data-cms="stage_${escapeHtml(s.id)}" data-cms-label="Вкладка вида: ${escapeHtml(s.label)}">${escapeHtml(s.label)}</button>`
        )
        .join('');
    }

    function mountInteractive3D(rootEl, cfg) {
      const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const layerEls = {};
      const layersMarkup = cfg.layers
        .map(
          (l) =>
            `<img class="portal3d-layer" data-layer-id="${escapeHtml(l.id)}" data-group="${escapeHtml(l.group)}" src="${escapeHtml(l.img)}" alt="" draggable="false">`
        )
        .join('');

      const linesMarkup = cfg.callouts
        .map(
          (c) =>
            `<line class="portal3d-leader" data-leader-group="${escapeHtml(c.group)}" x1="0" y1="0" x2="0" y2="0"/>` +
            `<circle class="portal3d-dot" data-dot-group="${escapeHtml(c.group)}" cx="0" cy="0" r="3.6"/>`
        )
        .join('');

      const cmsPrefix = cfg.cmsPrefix || 'p3d_label_';
      const labelsMarkup = cfg.callouts
        .map(
          (c) =>
            `<button type="button" class="portal3d-label" data-label-group="${escapeHtml(c.group)}" data-cms="${escapeHtml(cmsPrefix + c.group)}" data-cms-label="Подпись 3D: ${escapeHtml(c.label)}" style="top:${c.labelY}%">${escapeHtml(c.label)}</button>`
        )
        .join('');

      const mobileLegendMarkup = cfg.callouts
        .map(
          (c) =>
            `<button type="button" class="portal3d-label" data-label-group="${escapeHtml(c.group)}" data-cms="${escapeHtml(cmsPrefix + c.group)}" data-cms-label="Подпись 3D: ${escapeHtml(c.label)}">${escapeHtml(c.label)}</button>`
        )
        .join('');

      rootEl.innerHTML = `
        <div class="portal3d-stage" data-p3d-stage>
          <div class="portal3d-canvas">${layersMarkup}</div>
          <svg class="portal3d-svg" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            ${linesMarkup}
          </svg>
          <div class="portal3d-labels">${labelsMarkup}</div>
          <div class="portal3d-toolbar" role="group" aria-label="Положение деталей">
            <button type="button" class="portal3d-mode-btn" data-p3d-mode="assembled" aria-pressed="false" data-cms="p3d_assembled" data-cms-label="Кнопка 3D: Собран">Собран</button>
            <button type="button" class="portal3d-mode-btn is-active" data-p3d-mode="exploded" aria-pressed="true" data-cms="p3d_exploded" data-cms-label="Кнопка 3D: В разборе">В разборе</button>
          </div>
        </div>
        <div class="portal3d-legend-mobile">${mobileLegendMarkup}</div>
      `;

      const stage = rootEl.querySelector('[data-p3d-stage]');
      cfg.layers.forEach((l) => {
        layerEls[l.id] = stage.querySelector(`[data-layer-id="${l.id}"]`);
      });

      const leaderEls = {};
      const dotEls = {};
      cfg.callouts.forEach((c) => {
        leaderEls[c.group] = stage.querySelector(`[data-leader-group="${c.group}"]`);
        dotEls[c.group] = stage.querySelector(`[data-dot-group="${c.group}"]`);
      });

      const modeBtns = stage.querySelectorAll('[data-p3d-mode]');
      const labelBtns = rootEl.querySelectorAll('[data-label-group]');

      // Per-layer elastic spring physics state (coordinates in % of stage width/height)
      const layerState = {};
      cfg.layers.forEach((l) => {
        layerState[l.id] = { dragX: 0, dragY: 0, velX: 0, velY: 0, tx: 0, ty: 0 };
      });

      function pointInPolygon(px, py, poly) {
        if (!poly || poly.length < 3) return false;
        let inside = false;
        for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
          const xi = poly[i][0], yi = poly[i][1];
          const xj = poly[j][0], yj = poly[j][1];
          const intersect = ((yi > py) !== (yj > py)) &&
            (px < ((xj - xi) * (py - yi)) / (yj - yi) + xi);
          if (intersect) inside = !inside;
        }
        return inside;
      }

      function getStageCoordsPct(clientX, clientY) {
        const rect = stage.getBoundingClientRect();
        const x = ((clientX - rect.left) / rect.width) * 100;
        const y = ((clientY - rect.top) / rect.height) * 100;
        return { x, y, nx: Math.max(0, Math.min(1, x / 100)), ny: Math.max(0, Math.min(1, y / 100)) };
      }

      function hitTestLayer(pxPct, pyPct) {
        // Test front-to-back (reverse painter's order) with current visual shift applied
        const canvasOffsetX = window.innerWidth <= 640 ? 10 : 0;
        for (let i = cfg.layers.length - 1; i >= 0; i--) {
          const l = cfg.layers[i];
          const st = layerState[l.id];
          const localX = pxPct - canvasOffsetX - st.tx;
          const localY = pyPct - st.ty;
          if (pointInPolygon(localX, localY, l.hitPoly)) {
            return l;
          }
        }
        return null;
      }

      let isExplodedMode = true;
      let targetSpread = cfg.baseSpread;
      let currentSpread = cfg.baseSpread;
      let targetPx = 0;
      let targetPy = 0;
      let currentPx = 0;
      let currentPy = 0;
      let activeGroup = null;
      let labelLockedGroup = null;
      let hoverLayerId = null;
      let draggingLayerId = null;
      let dragStartX = 0;
      let dragStartY = 0;
      let dragOriginX = 0;
      let dragOriginY = 0;
      let dragPullX = 0;
      let dragPullY = 0;
      let rafId = null;
      let dead = false;
      const startTime = performance.now();
      let lastNow = startTime;

      function rubberBand(raw, maxPull) {
        return maxPull * Math.tanh(raw / maxPull);
      }

      function setMode(mode) {
        isExplodedMode = mode === 'exploded';
        targetSpread = isExplodedMode ? cfg.baseSpread : 0.0;
        modeBtns.forEach((b) => {
          const active = b.getAttribute('data-p3d-mode') === mode;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
      }

      function setHighlight(group) {
        activeGroup = group;
        cfg.layers.forEach((l) => {
          const el = layerEls[l.id];
          if (!el) return;
          el.classList.toggle('is-active', Boolean(group) && l.group === group);
          el.classList.toggle('is-dimmed', Boolean(group) && l.group !== group);
        });
        cfg.callouts.forEach((c) => {
          const isAct = c.group === group;
          if (leaderEls[c.group]) leaderEls[c.group].classList.toggle('is-active', isAct);
          if (dotEls[c.group]) dotEls[c.group].classList.toggle('is-active', isAct);
        });
        labelBtns.forEach((b) => {
          b.classList.toggle('is-active', b.getAttribute('data-label-group') === group);
        });
      }

      modeBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          setMode(btn.getAttribute('data-p3d-mode'));
        });
      });

      labelBtns.forEach((btn) => {
        const grp = btn.getAttribute('data-label-group');
        btn.addEventListener('mouseenter', () => {
          if (draggingLayerId) return;
          labelLockedGroup = grp;
          setHighlight(grp);
        });
        btn.addEventListener('mouseleave', () => {
          if (draggingLayerId) return;
          labelLockedGroup = null;
          setHighlight(null);
        });
        btn.addEventListener('focus', () => {
          if (draggingLayerId) return;
          labelLockedGroup = grp;
          setHighlight(grp);
        });
        btn.addEventListener('blur', () => {
          if (draggingLayerId) return;
          labelLockedGroup = null;
          setHighlight(null);
        });
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          labelLockedGroup = activeGroup === grp ? null : grp;
          setHighlight(labelLockedGroup);
        });
      });

      stage.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.portal3d-toolbar') || e.target.closest('.portal3d-label')) return;
        const pt = getStageCoordsPct(e.clientX, e.clientY);
        const hit = hitTestLayer(pt.x, pt.y);
        if (!hit) return;
        e.preventDefault();
        draggingLayerId = hit.id;
        dragStartX = pt.x;
        dragStartY = pt.y;
        dragOriginX = layerState[hit.id].dragX;
        dragOriginY = layerState[hit.id].dragY;
        dragPullX = dragOriginX;
        dragPullY = dragOriginY;
        stage.classList.add('is-grabbing');
        stage.classList.remove('is-hover-part');
        if (layerEls[hit.id]) layerEls[hit.id].classList.add('is-dragging');
        setHighlight(hit.group);
        try {
          stage.setPointerCapture(e.pointerId);
        } catch (err) {
          // Ignore if synthetic event lacks active pointer
        }
      });

      stage.addEventListener('pointermove', (e) => {
        if (draggingLayerId) {
          const pt = getStageCoordsPct(e.clientX, e.clientY);
          const rawX = dragOriginX + (pt.x - dragStartX);
          const rawY = dragOriginY + (pt.y - dragStartY);
          dragPullX = rubberBand(rawX, 26);
          dragPullY = rubberBand(rawY, 26);
          return;
        }
        if (e.target.closest('.portal3d-toolbar') || e.target.closest('.portal3d-label')) {
          stage.classList.remove('is-hover-part');
          return;
        }
        const pt = getStageCoordsPct(e.clientX, e.clientY);
        const hit = hitTestLayer(pt.x, pt.y);
        hoverLayerId = hit ? hit.id : null;
        stage.classList.toggle('is-hover-part', Boolean(hit));

        if (!labelLockedGroup) {
          setHighlight(hit ? hit.group : null);
        }

        // Only expand/contract gap when gliding over open background or gently while hovering
        if (!hit) {
          targetSpread = 0.04 + pt.nx * 0.96;
          isExplodedMode = targetSpread > 0.14;
          modeBtns.forEach((b) => {
            const want = isExplodedMode ? 'exploded' : 'assembled';
            const active = b.getAttribute('data-p3d-mode') === want;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
          });
        }
        targetPx = (pt.nx - 0.5) * 1.4;
        targetPy = (pt.ny - 0.5) * 1.1;
      });

      function endDrag(e) {
        if (!draggingLayerId) return;
        const id = draggingLayerId;
        draggingLayerId = null;
        stage.classList.remove('is-grabbing');
        if (layerEls[id]) layerEls[id].classList.remove('is-dragging');
        if (e && e.pointerId !== undefined) {
          try {
            stage.releasePointerCapture(e.pointerId);
          } catch (err) {
            // Ignore
          }
        }
        const pt = e ? getStageCoordsPct(e.clientX, e.clientY) : null;
        const hit = pt ? hitTestLayer(pt.x, pt.y) : null;
        hoverLayerId = hit ? hit.id : null;
        stage.classList.toggle('is-hover-part', Boolean(hit));
        if (!labelLockedGroup) {
          setHighlight(hit ? hit.group : null);
        }
      }

      stage.addEventListener('pointerup', endDrag);
      stage.addEventListener('pointercancel', endDrag);

      stage.addEventListener('pointerleave', () => {
        if (draggingLayerId) return;
        hoverLayerId = null;
        stage.classList.remove('is-hover-part');
        targetSpread = isExplodedMode ? cfg.baseSpread : 0.0;
        targetPx = 0;
        targetPy = 0;
        if (!labelLockedGroup) {
          setHighlight(null);
        }
      });

      function tick(now) {
        if (dead) return;
        const dt = Math.min(0.032, Math.max(0.004, (now - lastNow) * 0.001));
        lastNow = now;
        const t = (now - startTime) * 0.001;
        const ease = reducedMotion ? 0.35 : 0.12;
        currentSpread += (targetSpread - currentSpread) * ease;
        currentPx += (targetPx - currentPx) * ease;
        currentPy += (targetPy - currentPy) * ease;

        const positions = {};
        cfg.layers.forEach((l) => {
          const el = layerEls[l.id];
          if (!el) return;
          const st = layerState[l.id];
          const isDragged = draggingLayerId === l.id;

          // Spring-damper physics: weighted follow while dragged, elastic overshoot return on release
          if (isDragged) {
            const kDrag = reducedMotion ? 500 : 360;
            const cDrag = reducedMotion ? 44 : 26;
            const ax = (dragPullX - st.dragX) * kDrag - st.velX * cDrag;
            const ay = (dragPullY - st.dragY) * kDrag - st.velY * cDrag;
            st.velX += ax * dt;
            st.velY += ay * dt;
            st.dragX += st.velX * dt;
            st.dragY += st.velY * dt;
          } else if (
            Math.abs(st.dragX) > 0.01 || Math.abs(st.dragY) > 0.01 ||
            Math.abs(st.velX) > 0.04 || Math.abs(st.velY) > 0.04
          ) {
            const kRet = reducedMotion ? 240 : 195;
            const cRet = reducedMotion ? 31 : 13.5; // damping ratio ~0.48 -> lively elastic bounce
            const ax = -st.dragX * kRet - st.velX * cRet;
            const ay = -st.dragY * kRet - st.velY * cRet;
            st.velX += ax * dt;
            st.velY += ay * dt;
            st.dragX += st.velX * dt;
            st.dragY += st.velY * dt;
          } else {
            st.dragX = 0;
            st.dragY = 0;
            st.velX = 0;
            st.velY = 0;
          }

          const hoverNudge = activeGroup === l.group && !isDragged ? 0.24 : 0.0;
          const sp = currentSpread + hoverNudge;
          const floatY = reducedMotion ? 0 : Math.sin(t * 1.35 + l.phase) * l.amp * (0.25 + 0.75 * Math.min(1, sp));
          const parallax = (0.35 + l.amp) * 0.9;
          const tx = l.dx * sp + currentPx * parallax + st.dragX;
          const ty = l.dy * sp + floatY + currentPy * parallax + st.dragY;
          st.tx = tx;
          st.ty = ty;

          const scaleStr = isDragged ? ' scale(1.022)' : '';
          el.style.transform = `translate3d(${tx.toFixed(3)}%, ${ty.toFixed(3)}%, 0)${scaleStr}`;
          positions[l.id] = { x: l.anchorX + tx, y: l.anchorY + ty };
        });

        cfg.callouts.forEach((c) => {
          const pos = positions[c.layerId];
          const line = leaderEls[c.group];
          const dot = dotEls[c.group];
          if (!pos || !line || !dot) return;
          const tx = pos.x * 6.0;
          const ty = pos.y * 4.0;
          const lx = 70.0 * 6.0;
          const ly = c.labelY * 4.0;
          line.setAttribute('x1', tx.toFixed(1));
          line.setAttribute('y1', ty.toFixed(1));
          line.setAttribute('x2', lx.toFixed(1));
          line.setAttribute('y2', ly.toFixed(1));
          dot.setAttribute('cx', tx.toFixed(1));
          dot.setAttribute('cy', ty.toFixed(1));
        });

        rafId = requestAnimationFrame(tick);
      }

      rafId = requestAnimationFrame(tick);
      return () => {
        dead = true;
        if (rafId !== null) cancelAnimationFrame(rafId);
      };
    }

    function mountBookmatch3D(rootEl, cfg) {
      const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const litUrl = escapeHtml(cfg.litTex);
      const unlitUrl = escapeHtml(cfg.unlitTex || cfg.litTex);

      rootEl.innerHTML = `
        <div class="anim3d-stage bm3d-stage" data-bm3d-stage>
          <div class="anim3d-step-caption" data-bm-caption>1/4 · Два соседних среза блока камня</div>
          <div class="bm3d-world">
            <div class="bm3d-cam" data-bm-cam>
              <div class="bm3d-led-back" data-bm-led></div>
              <div class="bm3d-ghost bm3d-ghost--l" data-bm-gl></div>
              <div class="bm3d-ghost bm3d-ghost--r" data-bm-gr></div>
              <div class="bm3d-saw-plane" data-bm-saw></div>

              <div class="bm3d-hinge bm3d-hinge--left" data-bm-hl>
                <div class="bm3d-slab">
                  <div class="bm3d-face bm3d-face--front bm3d-front--l">
                    <div class="bm3d-tex bm3d-tex--unlit" style="background-image:url('${unlitUrl}')"></div>
                    <div class="bm3d-tex bm3d-tex--lit" data-bm-lit-l style="background-image:url('${litUrl}')"></div>
                    <div class="bm3d-sheen" data-bm-sheen-l></div>
                  </div>
                  <div class="bm3d-face bm3d-face--back"></div>
                  <div class="bm3d-face bm3d-face--spine-l"></div>
                  <div class="bm3d-face bm3d-face--outer-l"></div>
                  <div class="bm3d-face bm3d-face--top"></div>
                  <div class="bm3d-face bm3d-face--bottom"></div>
                </div>
              </div>

              <div class="bm3d-hinge bm3d-hinge--right" data-bm-hr>
                <div class="bm3d-slab">
                  <div class="bm3d-face bm3d-face--front bm3d-front--r">
                    <div class="bm3d-tex bm3d-tex--unlit" style="background-image:url('${unlitUrl}')"></div>
                    <div class="bm3d-tex bm3d-tex--lit" data-bm-lit-r style="background-image:url('${litUrl}')"></div>
                    <div class="bm3d-sheen" data-bm-sheen-r></div>
                  </div>
                  <div class="bm3d-face bm3d-face--back"></div>
                  <div class="bm3d-face bm3d-face--spine-r"></div>
                  <div class="bm3d-face bm3d-face--outer-r"></div>
                  <div class="bm3d-face bm3d-face--top"></div>
                  <div class="bm3d-face bm3d-face--bottom"></div>
                </div>
              </div>
            </div>
          </div>
          <div class="anim3d-bar" data-anim-bar>
            <button type="button" class="anim3d-play-btn" data-bm-play aria-pressed="${reducedMotion ? 'true' : 'false'}">${reducedMotion ? 'Играть' : 'Пауза'}</button>
            <div class="anim3d-steps" role="group" aria-label="Этапы сборки панно">
              <button type="button" class="anim3d-step-btn" data-bm-jump="0.08">Блок</button>
              <button type="button" class="anim3d-step-btn" data-bm-jump="0.34">Полировка</button>
              <button type="button" class="anim3d-step-btn" data-bm-jump="0.76">Разворот</button>
              <button type="button" class="anim3d-step-btn" data-bm-jump="0.98">Свет</button>
            </div>
            <input type="range" class="anim3d-scrubber" min="0" max="1000" value="${reducedMotion ? 760 : 0}" aria-label="Фаза анимации" data-bm-scrub>
          </div>
        </div>
      `;

      const stage = rootEl.querySelector('[data-bm3d-stage]');
      const cam = rootEl.querySelector('[data-bm-cam]');
      const hl = rootEl.querySelector('[data-bm-hl]');
      const hr = rootEl.querySelector('[data-bm-hr]');
      const gl = rootEl.querySelector('[data-bm-gl]');
      const gr = rootEl.querySelector('[data-bm-gr]');
      const saw = rootEl.querySelector('[data-bm-saw]');
      const led = rootEl.querySelector('[data-bm-led]');
      const litL = rootEl.querySelector('[data-bm-lit-l]');
      const litR = rootEl.querySelector('[data-bm-lit-r]');
      const sheenL = rootEl.querySelector('[data-bm-sheen-l]');
      const sheenR = rootEl.querySelector('[data-bm-sheen-r]');
      const caption = rootEl.querySelector('[data-bm-caption]');
      const playBtn = rootEl.querySelector('[data-bm-play]');
      const scrub = rootEl.querySelector('[data-bm-scrub]');
      const stepBtns = Array.from(rootEl.querySelectorAll('[data-bm-jump]'));

      const clamp01 = (v) => Math.max(0, Math.min(1, v));
      const lerp = (a, b, t) => a + (b - a) * t;
      const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

      let progress = reducedMotion ? 0.76 : 0.0;
      let playing = !reducedMotion;
      let hoverPause = false;
      let dragging = false;
      let userRotY = 0;
      let userRotX = 0;
      let dragStartX = 0;
      let dragStartY = 0;
      let origRotY = 0;
      let origRotX = 0;
      let rafId = null;
      let dead = false;
      let lastNow = performance.now();

      function applyFrame(p) {
        let openAngle, sep, ghostOp, sawOp, sheenOp, sheenPos, litOp, camX, camY, stepIdx, stepTxt;

        if (p < 0.22) {
          const t = easeInOut(p / 0.22);
          openAngle = 86;
          sep = lerp(4, 14, t);
          ghostOp = lerp(0.58, 0.36, t);
          sawOp = lerp(0.85, 0.45, t);
          sheenOp = 0;
          sheenPos = -120;
          litOp = 0;
          camX = lerp(-15, -14, t);
          camY = lerp(-34, -26, t);
          stepIdx = 0;
          stepTxt = '1/4 · Два соседних среза одного блока камня';
        } else if (p < 0.46) {
          const t = easeInOut((p - 0.22) / 0.24);
          openAngle = lerp(86, 62, t);
          sep = lerp(14, 28, t);
          ghostOp = lerp(0.36, 0, t);
          sawOp = lerp(0.45, 0, t);
          sheenOp = Math.sin(t * Math.PI) * 0.9;
          sheenPos = lerp(-110, 125, t);
          litOp = 0;
          camX = lerp(-14, -12, t);
          camY = lerp(-26, -16, t);
          stepIdx = 1;
          stepTxt = '2/4 · Полировка двух внутренних сторон одного распила';
        } else if (p < 0.80) {
          const t = easeInOut((p - 0.46) / 0.34);
          openAngle = lerp(62, 0, t);
          sep = lerp(28, 0, t);
          ghostOp = 0;
          sawOp = 0;
          sheenOp = 0;
          sheenPos = 130;
          litOp = 0;
          camX = lerp(-12, -6, t);
          camY = lerp(-16, -4, t);
          stepIdx = 2;
          stepTxt = '3/4 · Разворот «книжкой»: один вертикальный шов';
        } else {
          const t = easeInOut((p - 0.80) / 0.20);
          openAngle = 0;
          sep = 0;
          ghostOp = 0;
          sawOp = 0;
          sheenOp = 0;
          sheenPos = 130;
          litOp = t;
          camX = lerp(-6, -3, t);
          camY = lerp(-4, 0, t);
          stepIdx = 3;
          stepTxt = '4/4 · Включение LED-подсветки: зеркальная «бабочка»';
        }

        hl.style.transform = `translate3d(${(-sep).toFixed(2)}px, 0, 8px) rotateY(${openAngle.toFixed(2)}deg)`;
        hr.style.transform = `translate3d(${sep.toFixed(2)}px, 0, 8px) rotateY(${(-openAngle).toFixed(2)}deg)`;
        gl.style.opacity = ghostOp.toFixed(3);
        gr.style.opacity = ghostOp.toFixed(3);
        saw.style.opacity = sawOp.toFixed(3);
        led.style.opacity = (litOp * 0.92).toFixed(3);
        litL.style.opacity = litOp.toFixed(3);
        litR.style.opacity = litOp.toFixed(3);
        sheenL.style.opacity = sheenOp.toFixed(3);
        sheenR.style.opacity = sheenOp.toFixed(3);
        sheenL.style.transform = `translateX(${sheenPos.toFixed(1)}%) skewX(-18deg)`;
        sheenR.style.transform = `translateX(${(-sheenPos).toFixed(1)}%) skewX(18deg)`;
        cam.style.transform = `rotateX(${(camX + userRotX).toFixed(2)}deg) rotateY(${(camY + userRotY).toFixed(2)}deg)`;
        caption.textContent = stepTxt;
        scrub.value = String(Math.round(p * 1000));
        stepBtns.forEach((b, i) => b.classList.toggle('is-active', i === stepIdx));
      }

      playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playing = !playing;
        playBtn.textContent = playing ? 'Пауза' : 'Играть';
        playBtn.setAttribute('aria-pressed', String(!playing));
      });

      stepBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          progress = clamp01(parseFloat(btn.getAttribute('data-bm-jump')) || 0);
          playing = false;
          playBtn.textContent = 'Играть';
          playBtn.setAttribute('aria-pressed', 'true');
          applyFrame(progress);
        });
      });

      scrub.addEventListener('input', (e) => {
        e.stopPropagation();
        progress = clamp01((parseFloat(scrub.value) || 0) / 1000);
        playing = false;
        playBtn.textContent = 'Играть';
        playBtn.setAttribute('aria-pressed', 'true');
        applyFrame(progress);
      });

      stage.addEventListener('mouseenter', () => { hoverPause = true; });
      stage.addEventListener('mouseleave', () => { hoverPause = false; });

      stage.addEventListener('pointerdown', (e) => {
        if (e.target.closest('[data-anim-bar]')) return;
        dragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        origRotY = userRotY;
        origRotX = userRotX;
        stage.classList.add('is-grabbing');
        try { stage.setPointerCapture(e.pointerId); } catch (err) {}
      });

      stage.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        userRotY = Math.max(-36, Math.min(36, origRotY + (e.clientX - dragStartX) * 0.25));
        userRotX = Math.max(-18, Math.min(18, origRotX - (e.clientY - dragStartY) * 0.2));
        applyFrame(progress);
      });

      const endOrbit = (e) => {
        if (!dragging) return;
        dragging = false;
        stage.classList.remove('is-grabbing');
        try { stage.releasePointerCapture(e.pointerId); } catch (err) {}
      };
      stage.addEventListener('pointerup', endOrbit);
      stage.addEventListener('pointercancel', endOrbit);

      applyFrame(progress);

      function tick(now) {
        if (dead) return;
        const dt = Math.min(0.05, Math.max(0, (now - lastNow) * 0.001));
        lastNow = now;
        if (playing && !hoverPause && !dragging && !document.hidden) {
          // Subtle dwell near end so finished lit bookmatch lingers nicely
          const speed = progress > 0.90 ? 0.05 : 0.095;
          progress = (progress + dt * speed) % 1.0;
          applyFrame(progress);
        }
        rafId = requestAnimationFrame(tick);
      }

      rafId = requestAnimationFrame(tick);
      return () => {
        dead = true;
        if (rafId !== null) cancelAnimationFrame(rafId);
      };
    }

    function mountSlabFold3D(rootEl, cfg) {
      const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const texUrl = escapeHtml(cfg.slabTex);

      rootEl.innerHTML = `
        <div class="anim3d-stage sf3d-stage" data-sf3d-stage>
          <div class="anim3d-step-caption" data-sf-caption>1/4 · Цельный слэб полосатого оникса</div>
          <div class="sf3d-world">
            <div class="sf3d-cam" data-sf-cam>
              <div class="sf3d-deck" data-sf-deck style="background-image:url('${texUrl}')">
                <div class="sf3d-cutout"></div>
                <div class="sf3d-miter-lines" data-sf-miters></div>

                <div class="sf3d-offcut sf3d-offcut--left" data-sf-o="l" style="background-image:url('${texUrl}')"></div>
                <div class="sf3d-offcut sf3d-offcut--right" data-sf-o="r" style="background-image:url('${texUrl}')"></div>

                <div class="sf3d-panel sf3d-back" data-sf-back style="background-image:url('${texUrl}')">
                  <div class="sf3d-panel-back"></div>
                </div>
                <div class="sf3d-panel sf3d-front" data-sf-front style="background-image:url('${texUrl}')">
                  <div class="sf3d-panel-back"></div>
                  <div class="sf3d-panel-hinges" data-sf-front-hinges></div>
                  <div class="sf3d-panel sf3d-left" data-sf-left style="background-image:url('${texUrl}')">
                    <div class="sf3d-panel-back"></div>
                  </div>
                  <div class="sf3d-panel sf3d-right" data-sf-right style="background-image:url('${texUrl}')">
                    <div class="sf3d-panel-back"></div>
                  </div>
                </div>

                <div class="sf3d-burner" data-sf-burner>
                  <div class="sf3d-burner-plate">
                    <div class="sf3d-flames" data-sf-flames>
                      <span></span><span></span><span></span><span></span><span></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="anim3d-bar" data-anim-bar>
            <button type="button" class="anim3d-play-btn" data-sf-play aria-pressed="${reducedMotion ? 'true' : 'false'}">${reducedMotion ? 'Играть' : 'Пауза'}</button>
            <div class="anim3d-steps" role="group" aria-label="Этапы складывания слэба">
              <button type="button" class="anim3d-step-btn" data-sf-jump="0.06">Слэб</button>
              <button type="button" class="anim3d-step-btn" data-sf-jump="0.30">Раскрой 45°</button>
              <button type="button" class="anim3d-step-btn" data-sf-jump="0.62">Сборка</button>
              <button type="button" class="anim3d-step-btn" data-sf-jump="0.96">Биогорелка</button>
            </div>
            <input type="range" class="anim3d-scrubber" min="0" max="1000" value="${reducedMotion ? 960 : 0}" aria-label="Фаза анимации" data-sf-scrub>
          </div>
        </div>
      `;

      const stage = rootEl.querySelector('[data-sf3d-stage]');
      const cam = rootEl.querySelector('[data-sf-cam]');
      const back = rootEl.querySelector('[data-sf-back]');
      const front = rootEl.querySelector('[data-sf-front]');
      const left = rootEl.querySelector('[data-sf-left]');
      const right = rootEl.querySelector('[data-sf-right]');
      const miters = rootEl.querySelector('[data-sf-miters]');
      const frontHinges = rootEl.querySelector('[data-sf-front-hinges]');
      const burner = rootEl.querySelector('[data-sf-burner]');
      const flames = rootEl.querySelector('[data-sf-flames]');
      const offcuts = {
        l: rootEl.querySelector('[data-sf-o="l"]'),
        r: rootEl.querySelector('[data-sf-o="r"]')
      };
      const caption = rootEl.querySelector('[data-sf-caption]');
      const playBtn = rootEl.querySelector('[data-sf-play]');
      const scrub = rootEl.querySelector('[data-sf-scrub]');
      const stepBtns = Array.from(rootEl.querySelectorAll('[data-sf-jump]'));

      const clamp01 = (v) => Math.max(0, Math.min(1, v));
      const lerp = (a, b, t) => a + (b - a) * t;
      const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

      let progress = reducedMotion ? 0.96 : 0.0;
      let playing = !reducedMotion;
      let hoverPause = false;
      let dragging = false;
      let userRotZ = 0;
      let userRotX = 0;
      let dragStartX = 0;
      let dragStartY = 0;
      let origRotZ = 0;
      let origRotX = 0;
      let rafId = null;
      let dead = false;
      let lastNow = performance.now();

      function applyFrame(p) {
        let foldBack, foldFront, foldSides, offOp, offDrift, miterOp, burnerOp, burnerZ, flameOp, camX, camZ, camY, camS, stepIdx, stepTxt;

        if (p < 0.20) {
          const t = easeInOut(p / 0.20);
          foldBack = 0;
          foldFront = 0;
          foldSides = 0;
          offOp = lerp(0.88, 0.72, t);
          offDrift = 0;
          miterOp = lerp(0.15, 0.85, t);
          burnerOp = 0;
          burnerZ = 56;
          flameOp = 0;
          camX = lerp(8, 14, t);
          camZ = 0;
          camY = lerp(-4, -2, t);
          camS = 0.88;
          stepIdx = 0;
          stepTxt = '1/4 · Цельный слэб полосатого оникса';
        } else if (p < 0.40) {
          const t = easeInOut((p - 0.20) / 0.20);
          foldBack = 0;
          foldFront = 0;
          foldSides = 0;
          offOp = lerp(0.72, 0, t);
          offDrift = lerp(0, 22, t);
          miterOp = lerp(0.85, 1, t);
          burnerOp = 0;
          burnerZ = 56;
          flameOp = 0;
          camX = lerp(14, 34, t);
          camZ = lerp(0, -14, t);
          camY = lerp(-2, 6, t);
          camS = lerp(0.88, 0.92, t);
          stepIdx = 1;
          stepTxt = '2/4 · Торцы остаются на нижней полосе фасада (запил 45°)';
        } else if (p < 0.78) {
          const raw = (p - 0.40) / 0.38;
          const tBack = easeInOut(clamp01(raw / 0.72));
          const tFront = easeInOut(clamp01((raw - 0.14) / 0.72));
          const tSide = easeInOut(clamp01((raw - 0.28) / 0.72));
          const tCam = easeInOut(raw);
          foldBack = lerp(0, -90, tBack);
          foldFront = lerp(0, -90, tFront);
          foldSides = lerp(0, 90, tSide);
          offOp = 0;
          offDrift = 24;
          miterOp = lerp(1, 0.15, tCam);
          burnerOp = 0;
          burnerZ = 56;
          flameOp = 0;
          camX = lerp(34, 62, tCam);
          camZ = lerp(-14, -26, tCam);
          camY = lerp(6, 20, tCam);
          camS = lerp(0.92, 1.02, tCam);
          stepIdx = 2;
          stepTxt = '3/4 · Складывание граней: полосы сходятся без разрыва';
        } else {
          const t = easeInOut((p - 0.78) / 0.22);
          foldBack = -90;
          foldSides = 90;
          foldFront = -90;
          offOp = 0;
          offDrift = 24;
          miterOp = 0;
          burnerOp = clamp01(t * 2.2);
          burnerZ = lerp(52, 2, easeInOut(clamp01(t / 0.72)));
          flameOp = clamp01((t - 0.40) / 0.45);
          camX = 62;
          camZ = lerp(-26, -24, t);
          camY = 20;
          camS = 1.02;
          stepIdx = 3;
          stepTxt = '4/4 · Установка биогорелки в готовый монолит';
        }

        back.style.transform = `rotateX(${foldBack.toFixed(2)}deg)`;
        front.style.transform = `rotateX(${foldFront.toFixed(2)}deg)`;
        left.style.transform = `rotateY(${(-foldSides).toFixed(2)}deg)`;
        right.style.transform = `rotateY(${foldSides.toFixed(2)}deg)`;
        miters.style.opacity = miterOp.toFixed(3);
        if (frontHinges) frontHinges.style.opacity = miterOp.toFixed(3);

        offcuts.l.style.opacity = offOp.toFixed(3);
        offcuts.r.style.opacity = offOp.toFixed(3);
        offcuts.l.style.transform = `translate3d(${(-offDrift).toFixed(1)}px, 0, 0)`;
        offcuts.r.style.transform = `translate3d(${offDrift.toFixed(1)}px, 0, 0)`;

        burner.style.opacity = burnerOp.toFixed(3);
        burner.style.transform = `translate3d(-50%, -50%, ${burnerZ.toFixed(1)}px)`;
        flames.style.opacity = flameOp.toFixed(3);

        cam.style.transform = `translate3d(0, ${camY.toFixed(1)}px, 0) scale(${camS.toFixed(3)}) rotateX(${(camX + userRotX).toFixed(2)}deg) rotateZ(${(camZ + userRotZ).toFixed(2)}deg)`;
        caption.textContent = stepTxt;
        scrub.value = String(Math.round(p * 1000));
        stepBtns.forEach((b, i) => b.classList.toggle('is-active', i === stepIdx));
      }

      playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playing = !playing;
        playBtn.textContent = playing ? 'Пауза' : 'Играть';
        playBtn.setAttribute('aria-pressed', String(!playing));
      });

      stepBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          progress = clamp01(parseFloat(btn.getAttribute('data-sf-jump')) || 0);
          playing = false;
          playBtn.textContent = 'Играть';
          playBtn.setAttribute('aria-pressed', 'true');
          applyFrame(progress);
        });
      });

      scrub.addEventListener('input', (e) => {
        e.stopPropagation();
        progress = clamp01((parseFloat(scrub.value) || 0) / 1000);
        playing = false;
        playBtn.textContent = 'Играть';
        playBtn.setAttribute('aria-pressed', 'true');
        applyFrame(progress);
      });

      stage.addEventListener('mouseenter', () => { hoverPause = true; });
      stage.addEventListener('mouseleave', () => { hoverPause = false; });

      stage.addEventListener('pointerdown', (e) => {
        if (e.target.closest('[data-anim-bar]')) return;
        dragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        origRotZ = userRotZ;
        origRotX = userRotX;
        stage.classList.add('is-grabbing');
        try { stage.setPointerCapture(e.pointerId); } catch (err) {}
      });

      stage.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        userRotZ = Math.max(-45, Math.min(45, origRotZ - (e.clientX - dragStartX) * 0.3));
        userRotX = Math.max(-22, Math.min(20, origRotX - (e.clientY - dragStartY) * 0.22));
        applyFrame(progress);
      });

      const endOrbit = (e) => {
        if (!dragging) return;
        dragging = false;
        stage.classList.remove('is-grabbing');
        try { stage.releasePointerCapture(e.pointerId); } catch (err) {}
      };
      stage.addEventListener('pointerup', endOrbit);
      stage.addEventListener('pointercancel', endOrbit);

      applyFrame(progress);

      function tick(now) {
        if (dead) return;
        const dt = Math.min(0.05, Math.max(0, (now - lastNow) * 0.001));
        lastNow = now;
        if (playing && !hoverPause && !dragging && !document.hidden) {
          const speed = progress > 0.90 ? 0.045 : 0.088;
          progress = (progress + dt * speed) % 1.0;
          applyFrame(progress);
        }
        rafId = requestAnimationFrame(tick);
      }

      rafId = requestAnimationFrame(tick);
      return () => {
        dead = true;
        if (rafId !== null) cancelAnimationFrame(rafId);
      };
    }

    function renderCase() {
      if (cleanup3D) {
        cleanup3D();
        cleanup3D = null;
      }
      const data = pricingCases[activeCaseIdx];
      if (!data) return;

      if (titleEl) {
        titleEl.textContent = data.title;
        titleEl.setAttribute('data-case-id', data.id);
        titleEl.setAttribute('data-case-field', 'title');
      }
      if (summaryEl) {
        summaryEl.textContent = data.summary;
        summaryEl.setAttribute('data-case-id', data.id);
        summaryEl.setAttribute('data-case-field', 'summary');
      }
      if (totalEl) {
        totalEl.textContent = data.total;
        totalEl.setAttribute('data-case-id', data.id);
        totalEl.setAttribute('data-case-field', 'total');
      }
      if (disclaimerEl) {
        disclaimerEl.textContent = data.disclaimer || '';
        disclaimerEl.setAttribute('data-case-id', data.id);
        disclaimerEl.setAttribute('data-case-field', 'disclaimer');
      }

      breakdownEl.innerHTML = data.parts
        .map(
          (part, idx) => `
          <div class="cost-row">
            <div class="cost-row-info">
              <div class="cost-row-name" data-case-id="${escapeHtml(data.id)}" data-part-idx="${idx}" data-part-field="key">${escapeHtml(part.key)}</div>
              <div class="cost-row-desc" data-case-id="${escapeHtml(data.id)}" data-part-idx="${idx}" data-part-field="desc">${escapeHtml(part.desc)}</div>
            </div>
            <div class="cost-row-price" data-case-id="${escapeHtml(data.id)}" data-part-idx="${idx}" data-part-field="price">${escapeHtml(part.price)}</div>
          </div>`
        )
        .join('');

      let stageMarkup = '';
      if (activeStage === 'finished') {
        const defaultOrient = data.finishedOrient || 'landscape';
        const ratio = defaultOrient === 'portrait' ? '0.75' : (defaultOrient === 'square' ? '1' : '1.5');
        if (data.onyxToggle && data.unlitImg && data.litImg) {
          stageMarkup = `
            <figure class="stage-figure">
              <div class="stage-onyx-wrap" data-case-onyx-toggle>
                <div class="stage-media onyx-stage is-orient-${defaultOrient}" data-crop-id="case-finished:${escapeHtml(data.id)}" data-crop-orientations="landscape,square,portrait" data-crop-default-orient="${defaultOrient}" data-crop-ratio="${ratio}" data-crop-ratio-landscape="1.5" data-crop-ratio-square="1" data-crop-ratio-portrait="0.75" role="button" tabindex="0" aria-label="Открыть фото: ${escapeHtml(data.title)}">
                  <img class="onyx-img-unlit" src="${escapeHtml(data.unlitImg)}" alt="${escapeHtml(data.title)} без подсветки">
                  <img class="onyx-img-lit is-visible" src="${escapeHtml(data.litImg)}" alt="${escapeHtml(data.title)} с включенной подсветкой">
                </div>
                <div class="stage-onyx-bar">
                  <div class="segmented" role="group" aria-label="Режим подсветки панно">
                    <button type="button" data-onyx-mode="off" aria-pressed="false" data-cms="btn_onyx_off" data-cms-label="Кнопка оникса: дневной вид">Дневной вид</button>
                    <button type="button" class="is-active" data-onyx-mode="on" aria-pressed="true" data-cms="btn_onyx_on" data-cms-label="Кнопка оникса: с подсветкой">С подсветкой</button>
                  </div>
                  <p class="onyx-state-text" data-onyx-state-text aria-live="polite">Подсветка включена: видна внутренняя структура оникса</p>
                </div>
              </div>
              <figcaption class="stage-caption" data-case-id="${escapeHtml(data.id)}" data-case-field="finishedCaption">${escapeHtml(data.finishedCaption)}</figcaption>
            </figure>`;
        } else {
          stageMarkup = `
            <figure class="stage-figure">
              <button type="button" class="stage-media-btn" data-stage-zoom aria-label="Открыть фото: ${escapeHtml(data.title)}">
                <div class="stage-media is-orient-${defaultOrient}" data-crop-id="case-finished:${escapeHtml(data.id)}" data-crop-orientations="landscape,square,portrait" data-crop-default-orient="${defaultOrient}" data-crop-ratio="${ratio}" data-crop-ratio-landscape="1.5" data-crop-ratio-square="1" data-crop-ratio-portrait="0.75"><img src="${escapeHtml(data.finishedImg)}" alt="${escapeHtml(data.title)}"></div>
              </button>
              <figcaption class="stage-caption" data-case-id="${escapeHtml(data.id)}" data-case-field="finishedCaption">${escapeHtml(data.finishedCaption)}</figcaption>
            </figure>`;
        }
      } else if (activeStage === 'cad') {
        stageMarkup = `
          <figure class="stage-figure">
            <div class="stage-media stage-media--svg">${data.cadSvg}</div>
            <figcaption class="stage-caption" data-case-id="${escapeHtml(data.id)}" data-case-field="cadCaption">${escapeHtml(data.cadCaption)}</figcaption>
          </figure>`;
      } else if (data.interactive3d) {
        stageMarkup = `
          <figure class="stage-figure">
            <div class="stage-media stage-media--interactive3d" data-p3d-mount></div>
            <figcaption class="stage-caption" data-case-id="${escapeHtml(data.id)}" data-case-field="model3dCaption">${escapeHtml(data.model3dCaption)}</figcaption>
          </figure>`;
      } else {
        stageMarkup = `
          <figure class="stage-figure">
            <div class="stage-media stage-media--svg">${data.model3dSvg}</div>
            <figcaption class="stage-caption" data-case-id="${escapeHtml(data.id)}" data-case-field="model3dCaption">${escapeHtml(data.model3dCaption)}</figcaption>
          </figure>`;
      }
      stageEl.innerHTML = stageMarkup;

      const p3dMount = stageEl.querySelector('[data-p3d-mount]');
      if (p3dMount && data.interactive3d) {
        if (data.interactive3d.type === 'bookmatch3d') {
          cleanup3D = mountBookmatch3D(p3dMount, data.interactive3d);
        } else if (data.interactive3d.type === 'slabfold3d') {
          cleanup3D = mountSlabFold3D(p3dMount, data.interactive3d);
        } else {
          cleanup3D = mountInteractive3D(p3dMount, data.interactive3d);
        }
      }

      const onyxWrap = stageEl.querySelector('[data-case-onyx-toggle]');
      if (onyxWrap) {
        const litImg = onyxWrap.querySelector('.onyx-img-lit');
        const stateText = onyxWrap.querySelector('[data-onyx-state-text]');
        const modeBtns = onyxWrap.querySelectorAll('[data-onyx-mode]');
        const onyxStage = onyxWrap.querySelector('.onyx-stage');

        const openOnyxLightbox = () => {
          const isLit = litImg && litImg.classList.contains('is-visible');
          openLightbox([
            {
              img: isLit ? data.litImg : data.unlitImg,
              title: isLit ? `${data.title}: с подсветкой` : `${data.title}: дневной вид`,
              material: data.finishedCaption,
              details: ''
            }
          ], 0);
        };

        if (onyxStage) {
          onyxStage.addEventListener('click', (e) => {
            if (e.target.closest('.cms-crop-trigger')) {
              e.preventDefault();
              return;
            }
            openOnyxLightbox();
          });
          onyxStage.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openOnyxLightbox();
            }
          });
        }

        modeBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            const isOn = btn.getAttribute('data-onyx-mode') === 'on';
            modeBtns.forEach((b) => {
              const active = b === btn;
              b.classList.toggle('is-active', active);
              b.setAttribute('aria-pressed', String(active));
            });
            if (litImg) litImg.classList.toggle('is-visible', isOn);
            if (stateText) {
              stateText.textContent = isOn
                ? 'Подсветка включена: видна внутренняя структура оникса'
                : 'Подсветка выключена: спокойная графика натурального камня';
            }
          });
        });
      }

      const zoomBtn = stageEl.querySelector('[data-stage-zoom]');
      if (zoomBtn) {
        zoomBtn.addEventListener('click', (e) => {
          if (e.target.closest('.cms-crop-trigger')) {
            e.preventDefault();
            return;
          }
          openLightbox([
            {
              img: data.finishedImg,
              title: data.title,
              material: data.finishedCaption,
              details: ''
            }
          ], 0);
        });
      }

      document.dispatchEvent(new CustomEvent('cms:dom-updated'));
    }

    window.rerenderPricing = renderCase;

    tabsEl.querySelectorAll('[data-case-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCaseIdx = Number(btn.getAttribute('data-case-idx'));
        tabsEl.querySelectorAll('[data-case-idx]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderCase();
      });
    });

    if (stageTabsEl) {
      stageTabsEl.querySelectorAll('[data-stage]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeStage = btn.getAttribute('data-stage');
          stageTabsEl.querySelectorAll('[data-stage]').forEach((b) => {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', String(active));
          });
          renderCase();
        });
      });
    }

    renderCase();
  }

  /* ------------------------------------------------------------------------
   * 5. Lightbox modal
   * ---------------------------------------------------------------------- */
  let lightboxEl = null;

  function ensureLightbox() {
    if (lightboxEl) return lightboxEl;
    const div = document.createElement('div');
    div.className = 'lightbox';
    div.setAttribute('role', 'dialog');
    div.setAttribute('aria-modal', 'true');
    div.setAttribute('aria-label', 'Просмотр фотографии');
    div.hidden = true;
    div.innerHTML = `
      <div class="lightbox-backdrop" data-lb-close></div>
      <div class="lightbox-panel">
        <button type="button" class="lightbox-close" data-lb-close aria-label="Закрыть просмотр">&times;</button>
        <div class="lightbox-stage">
          <button type="button" class="lightbox-nav lightbox-prev" data-lb-prev aria-label="Предыдущее фото">&#8592;</button>
          <img class="lightbox-img" src="" alt="">
          <button type="button" class="lightbox-nav lightbox-next" data-lb-next aria-label="Следующее фото">&#8594;</button>
        </div>
        <div class="lightbox-footer">
          <div class="lightbox-title"></div>
          <div class="lightbox-meta"></div>
        </div>
      </div>
    `;
    document.body.appendChild(div);

    div.querySelectorAll('[data-lb-close]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        closeLightbox();
      });
    });
    div.querySelector('[data-lb-prev]').addEventListener('click', () => stepLightbox(-1));
    div.querySelector('[data-lb-next]').addEventListener('click', () => stepLightbox(1));

    document.addEventListener('keydown', (e) => {
      if (div.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });

    lightboxEl = div;
    return div;
  }

  function updateLightbox() {
    const lb = ensureLightbox();
    const item = currentLightboxList[currentLightboxIndex];
    if (!item) return;
    const img = lb.querySelector('.lightbox-img');
    img.src = item.img;
    img.alt = item.title || '';
    lb.querySelector('.lightbox-title').textContent = item.title || '';
    const metaParts = [item.material, item.details].filter(Boolean);
    lb.querySelector('.lightbox-meta').textContent = metaParts.join(' · ');

    const multi = currentLightboxList.length > 1;
    lb.querySelector('[data-lb-prev]').hidden = !multi;
    lb.querySelector('[data-lb-next]').hidden = !multi;
  }

  function openLightbox(list, index) {
    if (!list || !list.length) return;
    currentLightboxList = list;
    currentLightboxIndex = Math.max(0, Math.min(index, list.length - 1));
    const lb = ensureLightbox();
    updateLightbox();
    lb.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.hidden = true;
    document.body.classList.remove('modal-open');
  }

  function stepLightbox(delta) {
    if (currentLightboxList.length <= 1) return;
    currentLightboxIndex = (currentLightboxIndex + delta + currentLightboxList.length) % currentLightboxList.length;
    updateLightbox();
  }

  /* ------------------------------------------------------------------------
   * 6. Callback Modal
   * ---------------------------------------------------------------------- */
  function initCallbackModal() {
    const modal = document.querySelector('[data-callback-modal]');
    if (!modal) return;

    const form = modal.querySelector('form');
    const feedback = modal.querySelector('[data-callback-feedback]');

    const open = () => {
      modal.hidden = false;
      document.body.classList.add('modal-open');
      if (feedback) feedback.hidden = true;
      const firstInput = modal.querySelector('input');
      if (firstInput) setTimeout(() => firstInput.focus(), 40);
    };

    const close = () => {
      modal.hidden = true;
      document.body.classList.remove('modal-open');
    };

    document.querySelectorAll('[data-open-callback]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (document.body.classList.contains('cms-editing')) {
          e.preventDefault();
          return;
        }
        open();
      });
    });

    modal.querySelectorAll('[data-close-callback]').forEach((el) => {
      el.addEventListener('click', close);
    });

    document.addEventListener('keydown', (e) => {
      if (!modal.hidden && e.key === 'Escape') close();
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const phoneInput = form.querySelector('input[type="tel"]');
        const phone = phoneInput ? phoneInput.value.replace(/\D/g, '') : '';
        if (phone.length < 10) {
          if (feedback) {
            feedback.hidden = false;
            feedback.className = 'form-feedback is-error';
            feedback.textContent = 'Пожалуйста, укажите номер телефона (минимум 10 цифр).';
          }
          return;
        }
        if (feedback) {
          feedback.hidden = false;
          feedback.className = 'form-feedback is-ok';
          feedback.textContent = 'Заявка на звонок сохранена в демо-режиме. После запуска сюда будет подключена отправка в мессенджер или на почту.';
        }
        form.reset();
      });
    }
  }

  /* ------------------------------------------------------------------------
   * 7. Project Inquiry Form with Photo-Reference Upload & Previews
   * ---------------------------------------------------------------------- */
  function initInquiryForm() {
    const form = document.querySelector('[data-inquiry-form]');
    if (!form) return;

    const dropzone = form.querySelector('[data-dropzone]');
    const fileInput = form.querySelector('[data-file-input]');
    const previewList = form.querySelector('[data-file-previews]');
    const feedback = form.querySelector('[data-inquiry-feedback]');

    let selectedFiles = [];

    function renderPreviews() {
      if (!previewList) return;
      previewList.innerHTML = '';
      selectedFiles.forEach((entry, idx) => {
        const card = document.createElement('div');
        card.className = 'upload-thumb';
        card.innerHTML = `
          <img src="${entry.url}" alt="${escapeHtml(entry.file.name)}">
          <button type="button" class="upload-remove" data-remove-idx="${idx}" aria-label="Удалить фото">&times;</button>
        `;
        card.querySelector('[data-remove-idx]').addEventListener('click', () => {
          URL.revokeObjectURL(entry.url);
          selectedFiles.splice(idx, 1);
          renderPreviews();
        });
        previewList.appendChild(card);
      });
    }

    function addFiles(fileList) {
      const incoming = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
      const slotsLeft = Math.max(0, 6 - selectedFiles.length);
      incoming.slice(0, slotsLeft).forEach((file) => {
        selectedFiles.push({ file, url: URL.createObjectURL(file) });
      });
      renderPreviews();
    }

    if (fileInput) {
      fileInput.addEventListener('change', () => {
        addFiles(fileInput.files);
        fileInput.value = '';
      });
    }

    if (dropzone && fileInput) {
      ['dragenter', 'dragover'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          dropzone.classList.add('is-dragover');
        });
      });
      ['dragleave', 'drop'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          dropzone.classList.remove('is-dragover');
        });
      });
      dropzone.addEventListener('drop', (e) => {
        addFiles(e.dataTransfer.files);
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const contact = form.querySelector('input[name="contact"]');
      const idea = form.querySelector('textarea[name="idea"]');
      if (!contact || contact.value.trim().length < 5) {
        if (feedback) {
          feedback.hidden = false;
          feedback.className = 'form-feedback is-error';
          feedback.textContent = 'Укажите телефон или ник в мессенджере для обратной связи.';
        }
        return;
      }
      if (!idea || idea.value.trim().length < 8) {
        if (feedback) {
          feedback.hidden = false;
          feedback.className = 'form-feedback is-error';
          feedback.textContent = 'Коротко опишите изделие, которое вы хотите обсудить.';
        }
        return;
      }
      const photosText = selectedFiles.length
        ? ` Прикреплено фото-референсов: ${selectedFiles.length}.`
        : '';
      if (feedback) {
        feedback.hidden = false;
        feedback.className = 'form-feedback is-ok';
        feedback.textContent = `Черновик заявки принят (демо-режим).${photosText} При переносе на Google Sites эту форму можно подключить к Google Формам или Telegram.`;
      }
      form.reset();
      selectedFiles.forEach((entry) => URL.revokeObjectURL(entry.url));
      selectedFiles = [];
      renderPreviews();
    });
  }

  function initAboutSlideshow() {
    const root = document.querySelector('[data-about-slideshow]');
    if (!root) return;

    const slideEls = Array.from(root.querySelectorAll('[data-about-slide]'));
    const captionEls = Array.from(root.querySelectorAll('[data-about-caption]'));
    const thumbEls = Array.from(root.querySelectorAll('[data-about-thumb]'));
    const counterEl = root.querySelector('[data-about-counter]');
    const prevBtn = root.querySelector('[data-about-prev]');
    const nextBtn = root.querySelector('[data-about-next]');
    if (!slideEls.length) return;

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const slidesList = slideEls.map((el) => ({
      img: el.getAttribute('data-zoom-src') || el.querySelector('img')?.getAttribute('src') || '',
      title: el.getAttribute('data-zoom-title') || '',
      material: el.getAttribute('data-zoom-meta') || '',
      details: ''
    }));

    let activeIdx = 0;
    let isPaused = false;
    let timerId = null;

    function goTo(nextIdx) {
      activeIdx = (nextIdx + slideEls.length) % slideEls.length;
      slideEls.forEach((el, i) => el.classList.toggle('is-active', i === activeIdx));
      captionEls.forEach((el, i) => el.classList.toggle('is-active', i === activeIdx));
      thumbEls.forEach((el, i) => {
        const active = i === activeIdx;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-selected', String(active));
      });
      if (counterEl) {
        counterEl.textContent = `${activeIdx + 1} / ${slideEls.length}`;
      }
      if (typeof window.CMS_SYNC_HERO_CROP === 'function') {
        window.CMS_SYNC_HERO_CROP();
      }
    }

    function stopAuto() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function startAuto() {
      stopAuto();
      if (reducedMotion || slideEls.length <= 1) return;
      timerId = setInterval(() => {
        if (isPaused || document.hidden || document.body.classList.contains('cms-editing')) return;
        goTo(activeIdx + 1);
      }, 5600);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        goTo(activeIdx - 1);
        startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        goTo(activeIdx + 1);
        startAuto();
      });
    }

    thumbEls.forEach((thumb, idx) => {
      thumb.addEventListener('click', (e) => {
        e.stopPropagation();
        goTo(idx);
        startAuto();
      });
    });

    slideEls.forEach((sl, idx) => {
      sl.addEventListener('click', (e) => {
        if (e.target.closest('.cms-crop-trigger')) {
          e.preventDefault();
          return;
        }
        if (document.body.classList.contains('cms-editing')) return;
        openLightbox(slidesList, idx);
      });
    });

    root.addEventListener('mouseenter', () => { isPaused = true; });
    root.addEventListener('mouseleave', () => { isPaused = false; });
    root.addEventListener('focusin', () => { isPaused = true; });
    root.addEventListener('focusout', () => { isPaused = false; });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAuto();
      else startAuto();
    });

    goTo(0);
    startAuto();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initHeroCarousel();
    initAboutSlideshow();
    initPortfolio();
    initOnyxToggle();
    initPricingCases();
    initCallbackModal();
    initInquiryForm();
  });
})();
