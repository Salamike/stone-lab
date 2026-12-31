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

  const DRAFT_KEY = 'stone_lab_cms_draft_v2';
  const TOKEN_KEY = 'stone_lab_gh_token';

  let editActive = false;
  let hasUnsaved = false;
  let pendingPublishAfterToken = false;
  let contentState = { texts: {}, cases: {}, portfolio: {} };
  let toggleBtn = null;
  let editorBar = null;
  let statusEl = null;
  let publishBtn = null;
  let tokenModal = null;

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
    return { texts, cases, portfolio };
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
        });
        if (key === 'brand_name' && val.trim()) document.title = val.trim();
      });
    }

    if (state.cases && Array.isArray(window.PRICING_CASES)) {
      window.PRICING_CASES.forEach((c) => {
        const s = state.cases[c.id];
        if (!s) return;
        if (s.tabLabel !== undefined) c.tabLabel = s.tabLabel;
        if (s.title !== undefined) c.title = s.title;
        if (s.summary !== undefined) c.summary = s.summary;
        if (s.total !== undefined) c.total = s.total;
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
  }

  function setStatus(msg, kind) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.className = 'cms-bar-text' + (kind ? ` is-${kind}` : '');
  }

  function saveDraft() {
    hasUnsaved = true;
    safeSet(DRAFT_KEY, JSON.stringify(contentState));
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
    applyStateToPage(contentState, true);
    if (editActive && !hasUnsaved) {
      setStatus('Режим правки: кликните по любому тексту, вкладке, кнопке или цене', '');
    }
  }

  async function loadRemoteContent() {
    if (location.protocol === 'file:') return;
    try {
      const res = await fetch(`${window.CMS_CONFIG.filePath}?v=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const remote = await res.json();
      mergeState(contentState, remote);
      applyStateToPage(contentState, false);
    } catch (err) {
      // Keep built-in defaults silently
    }
  }

  document.addEventListener('cms:dom-updated', () => {
    syncEditableAttributes();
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

    // Restore unsaved local draft if user refreshed while editing
    const draftRaw = safeGet(DRAFT_KEY);
    if (draftRaw) {
      try {
        const draft = JSON.parse(draftRaw);
        mergeState(contentState, draft);
        applyStateToPage(contentState, false);
        hasUnsaved = true;
      } catch (err) {}
    }

    ensureTogglePlaque();
    ensureEditorBar();

    const params = new URLSearchParams(location.search);
    if (params.get('edit') === '1') {
      setEditMode(true);
      if (hasUnsaved) {
        setStatus('Восстановлен локальный черновик. Нажмите «Сохранить на сайт», чтобы опубликовать.', 'dirty');
      }
    }
  });
})();
