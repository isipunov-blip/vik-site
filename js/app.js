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

  /* ---------- Мобильное меню ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var mobileMenu = document.getElementById('mobileMenu');

  if (menuToggle && mobileMenu) {
    var closeMenu = function () {
      mobileMenu.classList.remove('is-open');
      menuToggle.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = mobileMenu.classList.toggle('is-open');
      menuToggle.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    /* закрываем после выбора раздела */
    mobileMenu.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });

    /* закрываем по тапу мимо и по Esc */
    document.addEventListener('click', function (e) {
      if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- Год в подвале ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ============================================================
     Подбор кондиционера
     ------------------------------------------------------------
     Ориентировочные цены на оборудование (только сплит-системы,
     без монтажа). Замените на свои — они в одном месте.
     ============================================================ */
  var CLASSES = [
    { max: 2000, label: '07', klass: 7, power: '2,0 кВт', btu: '7000 BTU', price: [25000, 35000] },
    { max: 2600, label: '09', klass: 9, power: '2,6 кВт', btu: '9000 BTU', price: [30000, 42000] },
    { max: 3700, label: '12', klass: 12, power: '3,5 кВт', btu: '12000 BTU', price: [38000, 52000] },
    { max: 5200, label: '18', klass: 18, power: '5,0 кВт', btu: '18000 BTU', price: [55000, 75000] },
    { max: 7200, label: '24', klass: 24, power: '7,0 кВт', btu: '24000 BTU', price: [75000, 100000] }
  ];

  var selectForm = document.getElementById('selectForm');
  var resClass = document.getElementById('resClass');
  var resPower = document.getElementById('resPower');
  var resPrice = document.getElementById('resPrice');
  var resWhy = document.getElementById('resWhy');
  var resNote = document.getElementById('resNote');
  var resModels = document.getElementById('resModels');
  var areaInput = document.getElementById('area');
  var areaOut = document.getElementById('areaOut');

  var pick = {
    area: 20,
    room: 'bedroom',
    sun: 'none',
    people: 2,
    ceiling: 'normal',
    mount: 'wall',
    tv: false,
    pc: false,
    server: false
  };

  var ROOM_NAMES = {
    bedroom: 'спальня',
    living: 'гостиная',
    kitchen: 'кухня',
    office: 'офис',
    tech: 'техпомещение'
  };

  function money(n) {
    return n.toLocaleString('ru-RU');
  }

  function ceilingHeight() {
    return pick.ceiling === 'high' ? 3.2 : 2.7;
  }

  /* удельные теплопритоки на кубометр: юг/запад теплее */
  function wattPerM3() {
    if (pick.sun === 'full') return 40;
    if (pick.sun === 'partial') return 37;
    return 35;
  }

  function capacityWatt() {
    var q = pick.area * ceilingHeight() * wattPerM3();
    q += pick.people * 100;
    if (pick.tv) q += 200;
    if (pick.pc) q += 300;
    if (pick.server) q += 500;
    if (pick.room === 'kitchen' || pick.room === 'tech') q += 300;
    return Math.round(q);
  }

  function renderSelect() {
    if (!resClass) return;

    var q = capacityWatt();
    var found = null;
    for (var i = 0; i < CLASSES.length; i++) {
      if (q <= CLASSES[i].max) { found = CLASSES[i]; break; }
    }

    if (!found) {
      resClass.textContent = 'проект';
      resClass.classList.add('result__class--big');
      resPower.textContent = 'больше 7,0 кВт';
      resPrice.textContent = 'Нужен индивидуальный расчёт';
      resNote.textContent = 'Для такой площади одного настенного блока мало — нужен проект: несколько блоков или полупромышленная система.';
      if (resModels) resModels.innerHTML = '';
    } else {
      resClass.textContent = found.label;
      resClass.classList.remove('result__class--big');
      resPower.textContent = found.power + ' · ' + found.btu;

      /* подходящие модели из каталога, от дешёвых */
      var sameClass = (window.VIK_CATALOG || []).filter(function (x) {
        return x.kind === 'split' && x.klass === found.klass;
      }).sort(function (a, b) { return a.price - b.price; });

      resPrice.textContent = sameClass.length
        ? 'Оборудование: от ' + money(sameClass[0].price) + ' ₽'
        : 'Ориентир по оборудованию: ' + money(found.price[0]) + ' – ' + money(found.price[1]) + ' ₽';

      if (resModels) {
        if (sameClass.length) {
          var list = sameClass.slice(0, 4);
          var html = '<span class="result__models-h">Подходящие модели</span>';
          for (var m = 0; m < list.length; m++) {
            html += '<div class="result__model">' +
              '<span>' + list[m].brand + ' ' + list[m].model + '</span>' +
              '<b>' + money(list[m].price) + ' ₽</b>' +
              '</div>';
          }
          resModels.innerHTML = html;
        } else {
          resModels.innerHTML = '';
        }
      }

      var note = '';
      if (pick.mount === 'duct' || pick.mount === 'cassette') {
        note = 'Канальный и кассетный тип подбирается по проекту — мощность может отличаться.';
      } else if (pick.mount === 'mobile') {
        note = 'Мобильный кондиционер подбирается иначе — уточните по телефону.';
      } else if (pick.server) {
        note = 'Серверное оборудование даёт много тепла — лучше отдельный расчёт.';
      }
      resNote.textContent = note;
    }

    /* почему именно столько */
    var parts = [pick.area + ' м² × ' + ceilingHeight() + ' м × ' + wattPerM3() + ' Вт/м³'];
    if (pick.sun === 'full') parts.push('солнце весь день');
    else if (pick.sun === 'partial') parts.push('солнце часть дня');
    if (pick.room === 'kitchen') parts.push('кухня +300 Вт');
    if (pick.room === 'tech') parts.push('техпомещение +300 Вт');
    parts.push('люди: ' + pick.people + ' × 100 Вт');
    if (pick.tv) parts.push('телевизор +200 Вт');
    if (pick.pc) parts.push('компьютер +300 Вт');
    if (pick.server) parts.push('сервер +500 Вт');

    resWhy.textContent = 'Почему: ' + parts.join(', ') + '.';
  }

  if (selectForm) {
    if (areaInput) {
      areaInput.addEventListener('input', function () {
        pick.area = parseInt(areaInput.value, 10) || 0;
        if (areaOut) areaOut.textContent = pick.area;
        renderSelect();
      });
    }

    selectForm.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      var group = chip.closest('.chips');
      if (!group) return;
      var key = group.getAttribute('data-group');
      if (!key) return;

      var value = chip.getAttribute('data-value');
      if (!value) return;

      var siblings = group.querySelectorAll('.chip');
      for (var i = 0; i < siblings.length; i++) siblings[i].classList.remove('is-active');
      chip.classList.add('is-active');

      if (key === 'people') pick.people = parseInt(value, 10) || 2;
      else pick[key] = value;

      renderSelect();
    });

    selectForm.addEventListener('change', function (e) {
      var id = e.target && e.target.id;
      if (!id) return;
      if (id === 'hasTv') pick.tv = e.target.checked;
      if (id === 'hasPc') pick.pc = e.target.checked;
      if (id === 'hasServer') pick.server = e.target.checked;
      renderSelect();
    });

    renderSelect();
  }
  /* ============================================================
     Каталог моделей
     ============================================================ */
  var catalogList = document.getElementById('catalogList');
  var catalogFilters = document.getElementById('catalogFilters');
  var catalogKind = 'all';

  function renderCatalog() {
    if (!catalogList || !window.VIK_CATALOG) return;

    var items = window.VIK_CATALOG.filter(function (x) {
      if (catalogKind === 'all') return true;
      if (catalogKind === 'multi') return x.kind === 'multi-out' || x.kind === 'multi-in';
      return x.kind === catalogKind;
    });

    var order = [];
    var groups = {};
    items.forEach(function (x) {
      var key = x.brand + ' · ' + x.series;
      if (!groups[key]) { groups[key] = []; order.push(key); }
      groups[key].push(x);
    });

    var html = '';
    order.forEach(function (key) {
      html += '<div class="catalog__group"><h3>' + key + '</h3>';
      groups[key].forEach(function (x) {
        html += '<div class="catalog__row">' +
          '<span class="catalog__model">' + x.model + '</span>' +
          '<span class="catalog__price">' + money(x.price) + ' ₽</span>' +
          '</div>';
      });
      html += '</div>';
    });

    catalogList.innerHTML = html || '<p class="catalog__note">Ничего не найдено.</p>';
  }

  if (catalogFilters) {
    catalogFilters.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      var siblings = catalogFilters.querySelectorAll('.chip');
      for (var i = 0; i < siblings.length; i++) siblings[i].classList.remove('is-active');
      chip.classList.add('is-active');
      catalogKind = chip.getAttribute('data-kind') || 'all';
      renderCatalog();
    });
  }

  renderCatalog();
})();
