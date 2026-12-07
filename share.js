// Мини-приложение «Поделиться» розыгрыша (08.12.2026). Сразу открывает окно Telegram «Отправить» с сообщением, которое бот
// подготовил для этого человека (savePreparedInlineMessage, id – в ?id=). Нет окна (старый Telegram, сообщение устарело) –
// обычное «кому отправить» со ссылкой (?f=, только https://t.me/). Ничего не грузит и никуда не шлёт, кроме скрипта Telegram.
// Лежит на GitHub Pages (не на нашем сервере – чтобы не светить его адрес); код – deploy/share_page/ в проекте бота.
(function () {
  'use strict';
  var tg = window.Telegram && window.Telegram.WebApp;
  var q = new URLSearchParams(location.search);
  var id = (q.get('id') || '').slice(0, 256);
  var f = q.get('f') || '';
  if (!/^https:\/\/t\.me\/share\/url\?/.test(f)) f = '';
  var done = false;
  function close() { try { tg.close(); } catch (e) {} }
  function fallback() {
    if (done) return; done = true;
    if (f && tg && tg.openTelegramLink) { tg.openTelegramLink(f); setTimeout(close, 300); return; }
    var t = document.getElementById('t');
    t.textContent = f ? '' : 'Не получилось. Вернись в бота и нажми «Поделиться» ещё раз.';
    if (f) { var a = document.createElement('a'); a.href = f; a.rel = 'noreferrer'; a.textContent = 'Отправить ссылку другу'; t.appendChild(a); }
  }
  if (!tg) return fallback();
  tg.ready();
  if (!id || !tg.shareMessage || !(tg.isVersionAtLeast && tg.isVersionAtLeast('8.0'))) return fallback();
  tg.onEvent('shareMessageFailed', function () { fallback(); });
  try {
    tg.shareMessage(id, function () { done = true; close(); });
  } catch (e) { fallback(); }
})();
