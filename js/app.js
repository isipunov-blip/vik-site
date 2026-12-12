/* ============================================================
   ВиК — логика страницы: калькулятор, копирование номера, заявка
   ============================================================ */
(function () {
  'use strict';

  var PRICE_ROUTE = 2000; // ₽ за метр трассы — базовая расценка

  var form = document.getElementById('calcForm');
  var totalOut = document.getElementById('total');
  var routeInput = document.getElementById('route');
  var drainInput = document.getElementById('drain');
  var liftSelect = document.getElementById('lift');

  function num(el) {
    if (!el) return 0;
    var v = parseFloat(String(el.value).replace(',', '.'));
    return isNaN(v) || v < 0 ? 0 : v;
  }

  function recalc() {
    if (!form || !totalOut) return 0;

    var route = num(routeInput);
    var drain = num(drainInput);
    var total = route * PRICE_ROUTE;

    var boxes = form.querySelectorAll('input[type="checkbox"]');
    for (var i = 0; i < boxes.length; i++) {
      var cb = boxes[i];
      if (!cb.checked) continue;

      var price = parseFloat(cb.getAttribute('data-price')) || 0;
      var per = cb.getAttribute('data-per-meter');

      if (per === 'route') total += price * route;
      else if (per === 'drain') total += price * drain;
      else total += price;
    }

    if (liftSelect) total += parseFloat(liftSelect.value) || 0;

    total = Math.round(total);
    totalOut.textContent = total.toLocaleString('ru-RU');
    return total;
  }

  if (form) {
    form.addEventListener('input', recalc);
    form.addEventListener('change', recalc);
    recalc();
  }

  /* ---------- Копирование номера для MAX ---------- */
  var copyBtn = document.getElementById('copyPhone');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var phone = '+79108780488';
      var done = function () {
        var old = copyBtn.textContent;
        copyBtn.textContent = 'номер скопирован';
        setTimeout(function () { copyBtn.textContent = old; }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(phone).then(done).catch(done);
      } else {
        done();
      }
    });
  }

  /* ---------- «Отправить расчёт» → переходим к заявке ---------- */
  var sendCalc = document.getElementById('sendCalc');
  if (sendCalc) {
    sendCalc.addEventListener('click', function () {
      var sum = recalc();
      var msg = document.getElementById('message');
      if (msg) {
        msg.value = 'Расчёт с сайта: ' + sum.toLocaleString('ru-RU') + ' ₽. Уточните, пожалуйста, детали.';
      }
      var contacts = document.getElementById('contacts');
      if (contacts) contacts.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var name = document.getElementById('name');
      if (name) setTimeout(function () { name.focus(); }, 500);
    });
  }

  /* ---------- Форма заявки: письмо на почту ---------- */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = (document.getElementById('name') || {}).value || '';
      var phone = (document.getElementById('phone') || {}).value || '';
      var message = (document.getElementById('message') || {}).value || '';

      var body = 'Заявка с сайта ВиК\n\n' +
        'Имя: ' + name.trim() + '\n' +
        'Телефон: ' + phone.trim() + '\n' +
        (message.trim() ? 'Задача: ' + message.trim() + '\n' : '');

      var link = 'mailto:iysipunov@yandex.ru' +
        '?subject=' + encodeURIComponent('Заявка с сайта: ' + name.trim()) +
        '&body=' + encodeURIComponent(body);

      window.location.href = link;
    });
  }

  /* ---------- Год в подвале ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
