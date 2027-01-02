/**
 * Google Apps Script для приёма заявок сайта "Лаборатория природного камня".
 * Размещать в Google Таблице на аккаунте igor.salamatin@gmail.com:
 * Расширения -> Apps Script -> вставить этот код -> Сохранить -> Развернуть -> Веб-приложение.
 */

var NOTIFY_EMAIL = 'igor.salamatin@gmail.com';
var DRIVE_FOLDER_NAME = 'Заявки - Лаборатория природного камня';
var SHEET_NAME = 'Заявки';

function getOrCreateFolder_(name) {
  var it = DriveApp.getFoldersByName(name);
  if (it.hasNext()) return it.next();
  return DriveApp.createFolder(name);
}

function getOrCreateSheet_(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Дата и время',
      'Тип',
      'Имя',
      'Контакт',
      'Описание проекта',
      'Фото (Google Диск)',
      'Страница'
    ]);
    sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
  }
  return sheet;
}

function esc_(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var data = JSON.parse(raw);

    if (data.website) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: true }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var type = data.type === 'callback' ? 'Обратный звонок' : 'Заявка с фото';
    var name = String(data.name || '').trim();
    var contact = String(data.contact || '').trim();
    var idea = String(data.idea || '').trim();
    var pageUrl = String(data.pageUrl || '').trim();
    var files = Array.isArray(data.files) ? data.files.slice(0, 6) : [];

    if (!contact) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, error: 'contact is required' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var now = new Date();
    var formattedDate = Utilities.formatDate(now, 'Europe/Moscow', 'dd.MM.yyyy HH:mm:ss');

    // Save uploaded images privately inside owner's Google Drive folder
    var fileUrls = [];
    var mailAttachments = [];
    if (files.length > 0) {
      var rootFolder = getOrCreateFolder_(DRIVE_FOLDER_NAME);
      var subName = Utilities.formatDate(now, 'Europe/Moscow', 'yyyy-MM-dd_HH-mm-ss') + '_' + (name || 'lead');
      var leadFolder = rootFolder.createFolder(subName);

      for (var i = 0; i < files.length; i++) {
        var f = files[i];
        if (!f || !f.dataBase64) continue;
        var mime = String(f.mimeType || 'image/jpeg');
        var fileName = String(f.name || ('photo_' + (i + 1) + '.jpg'));
        var bytes = Utilities.base64Decode(f.dataBase64);
        var blob = Utilities.newBlob(bytes, mime, fileName);
        var savedFile = leadFolder.createFile(blob);
        fileUrls.push(savedFile.getUrl());
        mailAttachments.push(blob);
      }
    }

    // Append row to Google Sheet
    var sheet = getOrCreateSheet_(SHEET_NAME);
    sheet.appendRow([
      formattedDate,
      type,
      name,
      contact,
      idea,
      fileUrls.join('\n'),
      pageUrl
    ]);

    // Send email notification with attached photos and Drive links
    var subject = '[Сайт] ' + type + (name ? ' - ' + name : '') + ' (' + contact + ')';
    var plainLines = [
      type,
      'Дата: ' + formattedDate,
      'Имя: ' + (name || 'не указано'),
      'Контакт: ' + contact
    ];
    if (idea) plainLines.push('Описание: ' + idea);
    if (fileUrls.length) plainLines.push('Фото на Google Диске:\n' + fileUrls.join('\n'));
    if (pageUrl) plainLines.push('Страница: ' + pageUrl);

    var htmlBody =
      '<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.5;color:#111">' +
      '<h3 style="margin:0 0 12px">' + esc_(type) + '</h3>' +
      '<p style="margin:4px 0"><b>Дата:</b> ' + esc_(formattedDate) + '</p>' +
      '<p style="margin:4px 0"><b>Имя:</b> ' + esc_(name || 'не указано') + '</p>' +
      '<p style="margin:4px 0"><b>Контакт:</b> ' + esc_(contact) + '</p>' +
      (idea ? '<p style="margin:8px 0"><b>Описание:</b><br>' + esc_(idea).replace(/\n/g, '<br>') + '</p>' : '') +
      (fileUrls.length
        ? '<p style="margin:8px 0"><b>Фото на Google Диске:</b><br>' +
          fileUrls.map(function (u, idx) {
            return '<a href="' + esc_(u) + '">Фото ' + (idx + 1) + '</a>';
          }).join(' · ') +
          '</p>'
        : '') +
      (pageUrl ? '<p style="margin:8px 0;color:#666;font-size:12px">Страница: ' + esc_(pageUrl) + '</p>' : '') +
      '</div>';

    var emailOpts = {
      to: NOTIFY_EMAIL,
      subject: subject,
      body: plainLines.join('\n'),
      htmlBody: htmlBody
    };
    if (mailAttachments.length > 0) {
      emailOpts.attachments = mailAttachments;
    }
    MailApp.sendEmail(emailOpts);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, filesSaved: fileUrls.length }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Запустите один раз вручную из редактора Apps Script, чтобы выдать разрешения
 * Google Таблицам, Диску и Почте и создать лист + папку заранее.
 */
function testSetup() {
  var sheet = getOrCreateSheet_(SHEET_NAME);
  var folder = getOrCreateFolder_(DRIVE_FOLDER_NAME);
  Logger.log('Sheet ready: ' + sheet.getName() + ' (rows: ' + sheet.getLastRow() + ')');
  Logger.log('Drive folder ready: ' + folder.getUrl());
}
