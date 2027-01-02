/**
 * Cloudflare Worker for "Лаборатория природного камня" lead & callback forms.
 *
 * Receives POST (multipart/form-data or application/json) from the static GitHub Pages site
 * and dispatches in parallel to every configured channel:
 *   1) Telegram Bot API  (TG_BOT_TOKEN, TG_CHAT_ID)
 *   2) MAX Bot API       (MAX_BOT_TOKEN, MAX_CHAT_ID or MAX_USER_ID, optional MAX_API_BASE)
 *   3) Google Apps Script Web App (GAS_WEBHOOK_URL) -> Drive + Sheets + igor.salamatin@gmail.com
 *
 * Secrets are NEVER stored in code. Configure them in Cloudflare Dashboard -> Settings -> Variables
 * or via `wrangler secret put <NAME>`.
 */

const ALLOWED_ORIGINS = [
  'https://salamike.github.io',
  'http://localhost',
  'http://127.0.0.1'
];

const MAX_FILES = 6;
const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MB per photo

function getCorsHeaders(origin) {
  const safeOrigin =
    origin && ALLOWED_ORIGINS.some((prefix) => origin.startsWith(prefix))
      ? origin
      : 'https://salamike.github.io';
  return {
    'Access-Control-Allow-Origin': safeOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

function jsonResponse(payload, status, origin) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...getCorsHeaders(origin)
    }
  });
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function buildPlainText(lead) {
  const header = lead.type === 'callback'
    ? 'Запрос обратного звонка (сайт)'
    : 'Новая заявка с сайта';
  const lines = [header, ''];
  if (lead.name) lines.push(`Имя: ${lead.name}`);
  if (lead.contact) lines.push(`Контакт: ${lead.contact}`);
  if (lead.idea) lines.push(`Описание: ${lead.idea}`);
  if (lead.files.length) lines.push(`Фото-референсов: ${lead.files.length}`);
  if (lead.pageUrl) lines.push(`Страница: ${lead.pageUrl}`);
  return lines.join('\n');
}

function buildTelegramHtml(lead) {
  const header = lead.type === 'callback'
    ? '<b>Запрос обратного звонка</b>'
    : '<b>Новая заявка с сайта</b>';
  const lines = [header, ''];
  if (lead.name) lines.push(`<b>Имя:</b> ${escapeHtml(lead.name)}`);
  if (lead.contact) lines.push(`<b>Контакт:</b> ${escapeHtml(lead.contact)}`);
  if (lead.idea) lines.push(`<b>Описание:</b>\n${escapeHtml(lead.idea)}`);
  if (lead.files.length) lines.push(`<b>Фото-референсов:</b> ${lead.files.length}`);
  if (lead.pageUrl) lines.push(`<b>Страница:</b> ${escapeHtml(lead.pageUrl)}`);
  return lines.join('\n');
}

async function parseIncoming(request) {
  const ct = (request.headers.get('content-type') || '').toLowerCase();
  const lead = { type: 'inquiry', name: '', contact: '', idea: '', pageUrl: '', website: '', files: [] };

  if (ct.includes('multipart/form-data')) {
    const fd = await request.formData();
    lead.type = String(fd.get('type') || 'inquiry').trim() === 'callback' ? 'callback' : 'inquiry';
    lead.name = String(fd.get('name') || '').trim().slice(0, 120);
    lead.contact = String(fd.get('contact') || '').trim().slice(0, 160);
    lead.idea = String(fd.get('idea') || '').trim().slice(0, 2500);
    lead.pageUrl = String(fd.get('pageUrl') || '').trim().slice(0, 400);
    lead.website = String(fd.get('website') || '').trim();

    const rawFiles = fd.getAll('photos');
    for (const f of rawFiles) {
      if (!f || typeof f === 'string') continue;
      if (lead.files.length >= MAX_FILES) break;
      if (!String(f.type || '').startsWith('image/')) continue;
      if (f.size > MAX_FILE_BYTES) continue;
      const buf = await f.arrayBuffer();
      lead.files.push({
        name: String(f.name || `photo_${lead.files.length + 1}.jpg`).slice(0, 120),
        mimeType: f.type || 'image/jpeg',
        buffer: buf
      });
    }
  } else {
    const body = await request.json();
    lead.type = String(body.type || 'inquiry').trim() === 'callback' ? 'callback' : 'inquiry';
    lead.name = String(body.name || '').trim().slice(0, 120);
    lead.contact = String(body.contact || '').trim().slice(0, 160);
    lead.idea = String(body.idea || '').trim().slice(0, 2500);
    lead.pageUrl = String(body.pageUrl || '').trim().slice(0, 400);
    lead.website = String(body.website || '').trim();
  }

  return lead;
}

/* -------------------------------------------------------------------------
 * 1) Telegram Bot API
 * ---------------------------------------------------------------------- */
async function sendTelegram(lead, env) {
  const token = String(env.TG_BOT_TOKEN || '').trim();
  const rawIds = String(env.TG_CHAT_ID || '').trim();
  if (!token || !rawIds) return { skipped: true };

  const chatIds = rawIds.split(',').map((s) => s.trim()).filter(Boolean);
  const apiBase = `https://api.telegram.org/bot${token}`;
  const html = buildTelegramHtml(lead);
  const results = [];

  for (const chatId of chatIds) {
    if (lead.files.length === 0) {
      const res = await fetch(`${apiBase}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: html,
          parse_mode: 'HTML',
          disable_web_page_preview: true
        })
      });
      if (!res.ok) throw new Error(`TG sendMessage ${res.status}: ${await res.text()}`);
      results.push({ chatId, ok: true });
    } else if (lead.files.length === 1) {
      const f = lead.files[0];
      const fd = new FormData();
      fd.append('chat_id', chatId);
      fd.append('photo', new Blob([f.buffer], { type: f.mimeType }), f.name);
      if (html.length <= 1000) {
        fd.append('caption', html);
        fd.append('parse_mode', 'HTML');
      }
      const res = await fetch(`${apiBase}/sendPhoto`, { method: 'POST', body: fd });
      if (!res.ok) throw new Error(`TG sendPhoto ${res.status}: ${await res.text()}`);
      if (html.length > 1000) {
        await fetch(`${apiBase}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: chatId, text: html, parse_mode: 'HTML' })
        });
      }
      results.push({ chatId, ok: true });
    } else {
      const fd = new FormData();
      fd.append('chat_id', chatId);
      const media = lead.files.map((f, idx) => {
        const key = `photo${idx}`;
        fd.append(key, new Blob([f.buffer], { type: f.mimeType }), f.name);
        const item = { type: 'photo', media: `attach://${key}` };
        if (idx === 0 && html.length <= 1000) {
          item.caption = html;
          item.parse_mode = 'HTML';
        }
        return item;
      });
      fd.append('media', JSON.stringify(media));
      const res = await fetch(`${apiBase}/sendMediaGroup`, { method: 'POST', body: fd });
      if (!res.ok) throw new Error(`TG sendMediaGroup ${res.status}: ${await res.text()}`);
      if (html.length > 1000) {
        await fetch(`${apiBase}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: chatId, text: html, parse_mode: 'HTML' })
        });
      }
      results.push({ chatId, ok: true });
    }
  }

  return { ok: true, sent: results.length };
}

/* -------------------------------------------------------------------------
 * 2) MAX Bot API (https://dev.max.ru/docs-api)
 *    Auth: Authorization: <access_token> (header only, query token deprecated)
 *    Images: 1) POST /uploads?type=image -> { url }
 *            2) POST <url> multipart/form-data with field "data" -> { token } or { photos: { ...: { token } } }
 *            3) POST /messages?chat_id=... (or ?user_id=...) with JSON { text, attachments }
 * ---------------------------------------------------------------------- */
async function uploadMaxImage(baseUrl, token, file) {
  const initRes = await fetch(`${baseUrl}/uploads?type=image`, {
    method: 'POST',
    headers: {
      'Authorization': token,
      'Accept': 'application/json'
    }
  });
  if (!initRes.ok) {
    throw new Error(`MAX /uploads ${initRes.status}: ${await initRes.text()}`);
  }
  const initJson = await initRes.json();
  const uploadUrl = initJson.url;
  if (!uploadUrl) {
    throw new Error('MAX /uploads did not return url');
  }

  const fd = new FormData();
  fd.append('data', new Blob([file.buffer], { type: file.mimeType }), file.name);
  const upRes = await fetch(uploadUrl, {
    method: 'POST',
    headers: {
      'Authorization': token
    },
    body: fd
  });
  if (!upRes.ok) {
    throw new Error(`MAX binary upload ${upRes.status}: ${await upRes.text()}`);
  }
  const upJson = await upRes.json();
  const photoToken =
    upJson.token ||
    (upJson.photos && Object.values(upJson.photos)[0] && Object.values(upJson.photos)[0].token) ||
    initJson.token;
  if (!photoToken) {
    throw new Error(`MAX upload missing token: ${JSON.stringify(upJson)}`);
  }
  return photoToken;
}

async function sendMax(lead, env) {
  const token = String(env.MAX_BOT_TOKEN || '').trim();
  const chatId = String(env.MAX_CHAT_ID || '').trim();
  const userId = String(env.MAX_USER_ID || '').trim();
  if (!token || (!chatId && !userId)) return { skipped: true };

  // Supports switching to https://platform-api2.max.ru via MAX_API_BASE variable
  const baseUrl = String(env.MAX_API_BASE || 'https://platform-api.max.ru').replace(/\/+$/, '');
  const text = buildPlainText(lead);

  const attachments = [];
  for (const file of lead.files) {
    const imgToken = await uploadMaxImage(baseUrl, token, file);
    attachments.push({
      type: 'image',
      payload: { token: imgToken }
    });
  }

  const targets = [];
  if (chatId) {
    chatId.split(',').map((s) => s.trim()).filter(Boolean).forEach((id) => targets.push({ key: 'chat_id', id }));
  }
  if (userId) {
    userId.split(',').map((s) => s.trim()).filter(Boolean).forEach((id) => targets.push({ key: 'user_id', id }));
  }

  for (const target of targets) {
    const qs = `${target.key}=${encodeURIComponent(target.id)}`;
    const payload = attachments.length ? { text, attachments } : { text };
    const res = await fetch(`${baseUrl}/messages?${qs}`, {
      method: 'POST',
      headers: {
        'Authorization': token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      throw new Error(`MAX /messages ${res.status}: ${await res.text()}`);
    }
  }

  return { ok: true, sent: targets.length };
}

/* -------------------------------------------------------------------------
 * 3) Google Apps Script Web App (Drive + Sheets + Gmail)
 * ---------------------------------------------------------------------- */
async function sendGoogleAppsScript(lead, env) {
  const url = String(env.GAS_WEBHOOK_URL || '').trim();
  if (!url) return { skipped: true };

  const filesPayload = lead.files.map((f) => ({
    name: f.name,
    mimeType: f.mimeType,
    dataBase64: arrayBufferToBase64(f.buffer)
  }));

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      type: lead.type,
      name: lead.name,
      contact: lead.contact,
      idea: lead.idea,
      pageUrl: lead.pageUrl,
      files: filesPayload
    })
  });
  if (!res.ok) {
    throw new Error(`GAS webhook ${res.status}: ${await res.text()}`);
  }
  return { ok: true };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: getCorsHeaders(origin) });
    }
    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405, origin);
    }

    let lead;
    try {
      lead = await parseIncoming(request);
    } catch (err) {
      return jsonResponse({ ok: false, error: 'Invalid payload' }, 400, origin);
    }

    // Honeypot check (silent drop for spam bots)
    if (lead.website) {
      return jsonResponse({ ok: true, channels: {} }, 200, origin);
    }

    if (!lead.contact || lead.contact.length < 5) {
      return jsonResponse({ ok: false, error: 'Contact is required' }, 400, origin);
    }
    if (lead.type === 'inquiry' && (!lead.idea || lead.idea.length < 5)) {
      return jsonResponse({ ok: false, error: 'Project description is required' }, 400, origin);
    }

    const tasks = await Promise.allSettled([
      sendTelegram(lead, env),
      sendMax(lead, env),
      sendGoogleAppsScript(lead, env)
    ]);

    const names = ['telegram', 'max', 'google'];
    const channels = {};
    let anyDelivered = false;
    let configuredCount = 0;

    tasks.forEach((result, i) => {
      const name = names[i];
      if (result.status === 'fulfilled') {
        channels[name] = result.value;
        if (!result.value.skipped) {
          configuredCount += 1;
          anyDelivered = true;
        }
      } else {
        configuredCount += 1;
        channels[name] = { ok: false, error: String(result.reason && result.reason.message || result.reason) };
      }
    });

    if (configuredCount === 0) {
      return jsonResponse({ ok: false, error: 'No delivery channels configured in Worker secrets' }, 503, origin);
    }
    if (!anyDelivered) {
      return jsonResponse({ ok: false, error: 'All delivery channels failed', channels }, 502, origin);
    }

    return jsonResponse({ ok: true, channels }, 200, origin);
  }
};
