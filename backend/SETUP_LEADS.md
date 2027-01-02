# Настройка заявок и «Обратного звонка»

Обе формы на сайте уже подключены к `window.LEAD_CONFIG` в [app.js](file:///e:/Сайт%20для%20папы/assets/js/app.js):
- Пока `workerUrl` и `gasUrl` пустые, формы работают в демо-режиме.
- Можно включить сразу **все 3 канала одновременно**: **Telegram** + **MAX** + **Google (Диск + Таблица + `igor.salamatin@gmail.com`)**.

---

## Часть A. Google Apps Script (Диск + Таблица + Почта)

Делается прямо под аккаунтом **`igor.salamatin@gmail.com`**, занимает ~3 минуты:

1. Откройте [sheets.google.com](https://sheets.google.com/) и создайте новую таблицу, например **`Заявки - Лаборатория природного камня`**.
2. В верхнем меню нажмите **Расширения → Apps Script**.
3. Удалите всё содержимое `Code.gs` и целиком вставьте код из файла [google-apps-script.gs](file:///e:/Сайт%20для%20папы/backend/google-apps-script.gs). Нажмите **Сохранить** (`Ctrl+S`).
4. Вверху выберите функцию **`testSetup`** и нажмите **Выполнить**:
   - Google попросит разрешения (Таблица, Диск, Почта) → нажмите *Проверить разрешения → выберите `igor.salamatin@gmail.com` → Дополнительно → Перейти на страницу (небезопасно) → Разрешить*.
   - Это автоматически создаст лист **`Заявки`** и папку **`Заявки - Лаборатория природного камня`** на Google Диске (доступ к фото будет **только у владельца аккаунта**).
5. Нажмите справа вверху **Начать развертывание → Новое развертывание**:
   - Тип: **Веб-приложение** (значок шестерёнки).
   - Запуск от имени: **Я (`igor.salamatin@gmail.com`)**.
   - У кого есть доступ: **Все** (нужно, чтобы формы с сайта и Cloudflare Worker могли отправлять POST-запрос).
   - Нажмите **Развернуть** и скопируйте **URL веб-приложения** (`https://script.google.com/macros/s/.../exec`).

> **Важно:** если нужно, чтобы заявки уже приходили на почту и в таблицу прямо сейчас (пока ждёте токены Telegram/MAX), просто пришлите этот `https://script.google.com/macros/s/.../exec` — я пропишу его в `LEAD_CONFIG.gasUrl`.

---

## Часть B. Telegram-бот

1. В Telegram откройте **`@BotFather`**, отправьте `/newbot`, задайте имя и username (например, `stone_lab_leads_bot`).
2. Скопируйте **`TG_BOT_TOKEN`** (вида `123456789:AA...`).
3. Напишите созданному боту любое сообщение (например, `/start`) или добавьте его в общую группу с папой и напишите там сообщение.
4. Откройте в браузере `https://api.telegram.org/bot<TG_BOT_TOKEN>/getUpdates` и найдите число **`"chat":{"id": ...}`** (для лички положительное, для группы отрицательное `-100...`). Это ваш **`TG_CHAT_ID`** (можно указать несколько ID через запятую).

---

## Часть C. MAX-бот (официальный Bot API `dev.max.ru`)

По официальной документации [dev.max.ru](https://dev.max.ru/):
1. Создайте бота через **`@MasterBot`** (команда `/create`) или в кабинете **MAX для бизнеса** (`business.max.ru`). Для выпуска токена на платформе требуется верифицированный профиль ИП или ООО.
2. После модерации откройте настройки бота и нажмите **Получить токен** → скопируйте **`MAX_BOT_TOKEN`**.
3. Напишите боту сообщение в личку (или добавьте в нужный чат) и узнайте **`MAX_CHAT_ID`** или **`MAX_USER_ID`** (через `GET https://platform-api.max.ru/updates` с заголовком `Authorization: <MAX_BOT_TOKEN>`).
4. При необходимости можно переключить хост API через переменную `MAX_API_BASE` (по умолчанию `https://platform-api.max.ru`, можно указать `https://platform-api2.max.ru`).

---

## Часть D. Деплой Cloudflare Worker (хранит все токены безопасно)

1. Создайте бесплатный аккаунт на [dash.cloudflare.com](https://dash.cloudflare.com/).
2. **Вариант 1 (через браузер, проще всего):**
   - Перейдите в **Workers & Pages → Create → Create Worker**, назовите `stone-lab-leads`, нажмите **Deploy**.
   - Нажмите **Edit code**, вставьте содержимое файла [cloudflare-worker.js](file:///e:/Сайт%20для%20папы/backend/cloudflare-worker.js) и нажмите **Deploy**.
   - Перейдите в **Settings → Variables and Secrets** и добавьте **Secret** (зашифрованные переменные):
     - `TG_BOT_TOKEN`
     - `TG_CHAT_ID`
     - `MAX_BOT_TOKEN`
     - `MAX_CHAT_ID` (или `MAX_USER_ID`)
     - `GAS_WEBHOOK_URL` (URL веб-приложения из Части A)
3. **Вариант 2 (через терминал):**
   ```powershell
   cd "e:\Сайт для папы\backend"
   npx wrangler login
   npx wrangler deploy
   npx wrangler secret put TG_BOT_TOKEN
   npx wrangler secret put TG_CHAT_ID
   npx wrangler secret put MAX_BOT_TOKEN
   npx wrangler secret put MAX_CHAT_ID
   npx wrangler secret put GAS_WEBHOOK_URL
   ```
4. Скопируйте выданный адрес воркера (`https://stone-lab-leads.<поддомен>.workers.dev`) и пришлите его мне — я вставлю его в `LEAD_CONFIG.workerUrl` в [app.js](file:///e:/Сайт%20для%20папы/assets/js/app.js) и опубликую сайт.
