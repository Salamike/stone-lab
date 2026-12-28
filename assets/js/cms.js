/* Lightweight CMS & live text editor for «Лаборатория природного камня».
 *
 * 1. Google Sheets live sync:
 *    Publish your Google Sheet as CSV (File -> Share -> Publish to web -> CSV)
 *    and paste the link into textsCsvUrl below.
 *    Expected columns: key | Блок сайта | Текст
 *
 * 2. Visual text editor mode:
 *    Open the site with ?edit=1 to edit any text directly on the page,
 *    preview how it fits desktop/mobile layouts, and export a ready CSV
 *    for Google Sheets (or share edits in chat).
 */

window.CMS_CONFIG = {
  textsCsvUrl: ''
};

(function () {
  'use strict';

  const DRAFT_KEY = 'stone_lab_cms_draft_v1';

  function parseCsv(text) {
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;

    const clean = text.replace(/^\uFEFF/, '');
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (inQuotes) {
        if (ch === '"') {
          if (clean[i + 1] === '"') {
            field += '"';
            i++;
          } else {
            inQuotes = false;
          }
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',' || ch === ';') {
        row.push(field);
        field = '';
      } else if (ch === '\r') {
        continue;
      } else if (ch === '\n') {
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
    if (field.length > 0 || row.length > 0) {
      row.push(field);
      rows.push(row);
    }
    return rows;
  }

  function applyValue(key, value) {
    const trimmed = String(value || '').trim();
    if (!trimmed) return;
    document.querySelectorAll(`[data-cms="${key}"]`).forEach((el) => {
      el.textContent = trimmed;
      if (key === 'contact_phone' && el.tagName === 'A') {
        const digits = trimmed.replace(/[^\d+]/g, '');
        if (digits) el.setAttribute('href', `tel:${digits}`);
      }
    });
    if (key === 'brand_name') {
      document.title = trimmed;
    }
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (err) {
      return {};
    }
  }

  function saveDraft(map) {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(map));
    } catch (err) {
      // Ignore storage quota errors
    }
  }

  function escapeCsvCell(val) {
    const s = String(val || '').replace(/\r?\n/g, ' ').trim();
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  function exportCsv() {
    const lines = ['key,Блок сайта,Текст'];
    const seen = new Set();
    document.querySelectorAll('[data-cms]').forEach((el) => {
      const key = el.getAttribute('data-cms');
      if (!key || seen.has(key)) return;
      seen.add(key);
      const label = el.getAttribute('data-cms-label') || key;
      const value = el.textContent;
      lines.push([escapeCsvCell(key), escapeCsvCell(label), escapeCsvCell(value)].join(','));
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

  async function fetchSheet(sheetUrl) {
    try {
      const res = await fetch(sheetUrl, { cache: 'no-store' });
      if (!res.ok) return;
      const csv = await res.text();
      const rows = parseCsv(csv);
      if (rows.length < 2) return;
      for (let i = 1; i < rows.length; i++) {
        const cols = rows[i];
        if (!cols || cols.length < 2) continue;
        const key = String(cols[0] || '').trim();
        const text = cols.length >= 3 ? cols[2] : cols[1];
        if (key && text !== undefined && String(text).trim() !== '') {
          applyValue(key, text);
        }
      }
    } catch (err) {
      // Silently keep built-in HTML fallback texts
    }
  }

  function enableEditMode() {
    document.body.classList.add('cms-editing');
    const draft = loadDraft();

    document.querySelectorAll('[data-cms]').forEach((el) => {
      const key = el.getAttribute('data-cms');
      if (draft[key]) {
        applyValue(key, draft[key]);
      }
      el.setAttribute('contenteditable', 'true');
      el.setAttribute('spellcheck', 'true');

      if (el.tagName === 'A') {
        el.addEventListener('click', (e) => {
          e.preventDefault();
        });
      }

      el.addEventListener('input', () => {
        draft[key] = el.textContent;
        saveDraft(draft);
      });
    });

    const bar = document.createElement('div');
    bar.className = 'cms-bar';
    bar.innerHTML = `
      <span class="cms-bar-text">Режим правки: кликните по любому тексту, чтобы изменить его</span>
      <div class="cms-bar-actions">
        <button type="button" class="cms-btn cms-btn--primary" data-cms-export>Скачать CSV для таблицы</button>
        <button type="button" class="cms-btn" data-cms-reset>Сбросить</button>
        <button type="button" class="cms-btn" data-cms-exit>Выйти</button>
      </div>
    `;
    document.body.appendChild(bar);

    bar.querySelector('[data-cms-export]').addEventListener('click', exportCsv);
    bar.querySelector('[data-cms-reset]').addEventListener('click', () => {
      try { localStorage.removeItem(DRAFT_KEY); } catch (err) {}
      location.reload();
    });
    bar.querySelector('[data-cms-exit]').addEventListener('click', () => {
      const u = new URL(location.href);
      u.searchParams.delete('edit');
      location.href = u.toString();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(location.search);
    const sheetParam = params.get('sheet');
    const sheetUrl = sheetParam || (window.CMS_CONFIG && window.CMS_CONFIG.textsCsvUrl) || '';

    const runEdit = () => {
      if (params.get('edit') === '1') {
        enableEditMode();
      }
    };

    if (sheetUrl) {
      fetchSheet(sheetUrl).finally(runEdit);
    } else {
      runEdit();
    }
  });
})();
