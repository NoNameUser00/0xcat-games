(function () {
  'use strict';

  var LOGO = 'logo.png';

  var DEFAULTS = {
    title: '0xHELPER',
    subtitle: 'Обратная связь',
    welcome: 'Привет! Что-то не работает? Расскажите — мы проверим и исправим.',
    hideFloating: false,
    fallbackEmail: '',
    apiBase: '',
    topics: ['Игра — баг', 'Игра — предложение', 'Сайт — баг', 'Сайт — предложение', 'Прочее'],
    faq: [
      { q: 'Как сообщить об ошибке?', a: 'Откройте чат, выберите тему (игра или сайт, баг или предложение), опишите проблему и отправьте. Мы получаем обращение на почту студии.' },
      { q: 'Какие данные нужны для разбора?', a: 'Опишите, что вы делали, что ожидали и что произошло вместо этого. Скриншот или видео упрощают разбор.' },
      { q: 'Сколько ждать ответа?', a: 'Признаём обращение в течение 1–2 рабочих дней. Статус обновим по email, если вы оставите его в форме.' },
      { q: 'Как предложить улучшение?', a: 'Выберите тему «предложение» и опишите идею: что сделать, какой результат даст. Мы читаем всё.' }
    ]
  };

  var cfg = Object.assign({}, DEFAULTS, window.HELPER_CONFIG || {});

  var host = document.createElement('div');
  host.id = 'xhelper-host';
  host.setAttribute('data-xhelper', '1');
  document.body.appendChild(host);

  var shadow = host.attachShadow({ mode: 'open' });

  var style = document.createElement('style');
  style.textContent = [
    ':host { all: initial; }',
    '* { box-sizing: border-box; margin: 0; padding: 0; }',
    '.x-btn, .x-panel { pointer-events: auto; }',
    '.x-btn { position: fixed; right: 18px; bottom: 18px; z-index: 2147483647; width: 58px; height: 58px; border-radius: 50%; border: 2px solid #ff4a2a; background: #0d0d12; cursor: pointer; box-shadow: 0 0 18px rgba(255,74,42,.55), 0 4px 14px rgba(0,0,0,.5); display: flex; align-items: center; justify-content: center; transition: transform .15s, box-shadow .15s; padding: 0; }',
    '.x-btn:hover { transform: scale(1.07); box-shadow: 0 0 26px rgba(255,74,42,.8); }',
    '.x-btn img { width: 38px; height: 40px; pointer-events: none; }',
    '.x-btn::after { content: ""; position: absolute; top: 0; right: 0; width: 12px; height: 12px; background: #ff4a2a; border-radius: 50%; border: 2px solid #0d0d12; box-shadow: 0 0 8px #ff4a2a; }',
    '.x-btn.hide-badge::after { display: none; }',
    '.x-panel { position: fixed; right: 18px; bottom: 88px; z-index: 2147483647; width: 370px; max-width: calc(100vw - 24px); max-height: min(620px, calc(100vh - 110px)); background: #0d0d12; border: 1px solid rgba(255,74,42,.55); border-radius: 18px; box-shadow: 0 0 30px rgba(255,74,42,.3), 0 10px 40px rgba(0,0,0,.6); display: none; flex-direction: column; overflow: hidden; font-family: "Cascadia Code", Consolas, monospace; color: #e8e4ff; }',
    '.x-panel.open { display: flex; animation: pop .18s ease-out; }',
    '@keyframes pop { from { transform: translateY(12px) scale(.96); opacity: 0; } to { transform: none; opacity: 1; } }',
    '.x-head { display: flex; align-items: center; gap: 10px; padding: 14px 14px 12px; border-bottom: 1px solid rgba(255,255,255,.1); background: linear-gradient(180deg, rgba(255,74,42,.14), transparent); }',
    '.x-head img { width: 32px; height: 34px; flex: none; }',
    '.x-title { font-weight: 900; font-size: 17px; color: #ff6b4a; letter-spacing: .02em; line-height: 1.2; }',
    '.x-sub { font-size: 10.5px; color: #8b86b8; letter-spacing: .04em; }',
    '.x-close { margin-left: auto; width: 30px; height: 30px; border-radius: 8px; border: 1px solid rgba(255,255,255,.18); background: rgba(255,255,255,.05); color: #b8b2e0; cursor: pointer; font-size: 15px; line-height: 1; }',
    '.x-close:hover { background: rgba(255,74,42,.2); border-color: #ff4a2a; color: #ffb4a0; }',
    '.x-tabs { display: flex; border-bottom: 1px solid rgba(255,255,255,.08); }',
    '.x-tab { flex: 1; padding: 10px 6px; font-size: 11.5px; letter-spacing: .05em; background: transparent; border: none; color: #8b86b8; cursor: pointer; font-family: inherit; text-transform: uppercase; }',
    '.x-tab.on { color: #ff8b6a; background: rgba(255,74,42,.1); box-shadow: inset 0 -2px 0 #ff4a2a; }',
    '.x-body { overflow-y: auto; padding: 14px; flex: 1; }',
    '.x-body::-webkit-scrollbar { width: 8px; }',
    '.x-body::-webkit-scrollbar-thumb { background: rgba(255,74,42,.35); border-radius: 4px; }',
    '.x-welcome { font-size: 12.5px; line-height: 1.55; color: #c9c3ea; margin-bottom: 10px; }',
    '.x-label { font-size: 10px; color: #8b86b8; letter-spacing: .06em; text-transform: uppercase; display: block; margin: 10px 0 5px; }',
    '.x-input, .x-select, .x-textarea { width: 100%; background: #14141d; border: 1px solid rgba(255,255,255,.14); border-radius: 9px; color: #e8e4ff; font-family: inherit; font-size: 13px; padding: 9px 10px; transition: border-color .12s, box-shadow .12s; }',
    '.x-input:focus, .x-select:focus, .x-textarea:focus { outline: none; border-color: #ff4a2a; box-shadow: 0 0 10px rgba(255,74,42,.3); }',
    '.x-textarea { min-height: 84px; resize: vertical; line-height: 1.5; }',
    '.x-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }',
    '.x-hp { position: absolute; left: -9999px; top: -9999px; height: 1px; width: 1px; overflow: hidden; }',
    '.x-submit { width: 100%; margin-top: 12px; padding: 11px; border-radius: 10px; border: 1px solid #ff4a2a; background: linear-gradient(180deg, #ff5a38, #d93a1e); color: #fff; font-family: inherit; font-weight: 800; font-size: 13.5px; letter-spacing: .03em; cursor: pointer; box-shadow: 0 0 14px rgba(255,74,42,.45); transition: filter .12s, transform .08s; }',
    '.x-submit:hover { filter: brightness(1.12); }',
    '.x-submit:active { transform: translateY(1px); }',
    '.x-submit:disabled { opacity: .6; cursor: default; }',
    '.x-note { font-size: 10px; color: #6b6793; text-align: center; margin-top: 9px; line-height: 1.5; }',
    '.x-faq-item { padding: 10px 11px; border: 1px solid rgba(255,255,255,.1); border-radius: 11px; background: #11111a; margin-bottom: 8px; }',
    '.x-faq-q { font-size: 12px; font-weight: 700; color: #ffb4a0; margin-bottom: 5px; line-height: 1.45; }',
    '.x-faq-a { font-size: 11.5px; color: #9a94c8; line-height: 1.55; }',
    '.x-success { text-align: center; padding: 22px 8px; }',
    '.x-success .big { font-size: 42px; margin-bottom: 10px; color: #3ddc68; }',
    '.x-success h3 { font-size: 16px; color: #3ddc68; margin-bottom: 8px; }',
    '.x-success p { font-size: 12px; color: #9a94c8; line-height: 1.6; }',
    '.x-faq-head { font-size: 11px; color: #8b86b8; letter-spacing: .05em; text-transform: uppercase; margin-bottom: 10px; }',
    '.x-err { color: #ff8b6a; font-size: 11px; margin-top: 8px; line-height: 1.5; display: none; }',
    '.x-err.show { display: block; }',
    '.x-foot { padding: 9px 12px; border-top: 1px solid rgba(255,255,255,.08); text-align: center; font-size: 9.5px; color: #6b6793; letter-spacing: .04em; background: rgba(0,0,0,.35); display: flex; align-items: center; justify-content: center; gap: 6px; }',
    '.x-foot img { width: 15px; height: 16px; opacity: .85; }',
    '.x-foot b { color: #ff8b6a; font-weight: 700; }',
    '@media (max-width: 480px) { .x-panel { right: 10px; bottom: 82px; width: calc(100vw - 20px); max-height: calc(100vh - 100px); } .x-btn { right: 12px; bottom: 12px; width: 54px; height: 54px; } }'
  ].join('\n');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function buildMarkup() {
    var topics = (cfg.topics || DEFAULTS.topics).map(function (t) { return '<option value="' + esc(t) + '">' + esc(t) + '</option>'; }).join('');
    return [
      '<img class="x-logo" src="' + LOGO + '" alt="" />',
      '<button class="x-btn" id="xBtn" type="button" aria-label="Открыть чат обратной связи"><img src="' + LOGO + '" alt="" /></button>',
      '<section class="x-panel" id="xPanel" role="dialog" aria-label="' + esc(cfg.title) + '">',
      '  <div class="x-head">',
      '    <img src="' + LOGO + '" alt="" />',
      '    <div><div class="x-title">' + esc(cfg.title) + '</div><div class="x-sub">' + esc(cfg.subtitle) + '</div></div>',
      '    <button class="x-close" id="xClose" type="button" aria-label="Закрыть">✕</button>',
      '  </div>',
      '  <div class="x-tabs">',
      '    <button class="x-tab on" id="tabMsg" type="button">Сообщить</button>',
      '    <button class="x-tab" id="tabFaq" type="button">Статьи</button>',
      '  </div>',
      '  <div class="x-body" id="tabBody"></div>',
      '  <div class="x-foot"><img src="' + LOGO + '" alt="" /><span><b>0xCAT Studio</b> · 0xHELPER</span></div>',
      '</section>'
    ].join('');
  }

  var markup = document.createElement('div');
  markup.style.cssText = 'position: fixed; inset: 0; pointer-events: none; z-index: 2147483647;';
  markup.innerHTML = buildMarkup();

  var wrap = document.createElement('div');
  wrap.style.cssText = 'all: initial; position: fixed; z-index: 2147483647; inset: 0; pointer-events: none;';
  wrap.appendChild(markup);

  shadow.appendChild(style);
  shadow.appendChild(wrap);

  var btn = shadow.querySelector('#xBtn');
  var panel = shadow.querySelector('#xPanel');
  var closeBtn = shadow.querySelector('#xClose');
  var tabMsgBtn = shadow.querySelector('#tabMsg');
  var tabFaqBtn = shadow.querySelector('#tabFaq');
  var body = shadow.querySelector('#tabBody');
  var isOpen = false;
  var activeTab = 'msg';
  var formStart = null;

  function open() { isOpen = true; panel.classList.add('open'); btn.classList.add('hide-badge'); renderTab(); }
  function close() { isOpen = false; panel.classList.remove('open'); }

  if (cfg.hideFloating) { btn.style.display = 'none'; }
  btn.addEventListener('click', function () { isOpen ? close() : open(); });
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen) close(); });

  tabMsgBtn.addEventListener('click', function () { activeTab = 'msg'; syncTabs(); renderTab(); });
  tabFaqBtn.addEventListener('click', function () { activeTab = 'faq'; syncTabs(); renderTab(); });

  function syncTabs() {
    tabMsgBtn.classList.toggle('on', activeTab === 'msg');
    tabFaqBtn.classList.toggle('on', activeTab === 'faq');
  }

  function renderTab() {
    if (activeTab === 'faq') renderFaq();
    else renderForm();
  }

  function renderForm() {
    var topics = (cfg.topics || DEFAULTS.topics).map(function (t) { return '<option value="' + esc(t) + '">' + esc(t) + '</option>'; }).join('');
    body.innerHTML = [
      '<div class="x-welcome">' + esc(cfg.welcome) + '</div>',
      '<form id="xForm" novalidate>',
      '  <label class="x-label" for="xTopic">Тема</label>',
      '  <select class="x-select" id="xTopic" required>' + topics + '</select>',
      '  <div class="x-row">',
      '    <div><label class="x-label" for="xName">Имя (необяз.)</label><input class="x-input" id="xName" type="text" maxlength="60" placeholder="Как к вам обращаться?" /></div>',
      '    <div><label class="x-label" for="xMail">Email (необяз.)</label><input class="x-input" id="xMail" type="email" maxlength="120" placeholder="чтобы ответить" /></div>',
      '  </div>',
      '  <label class="x-label" for="xMsg">Опишите проблему</label>',
      '  <textarea class="x-textarea" id="xMsg" maxlength="2000" placeholder="Что вы делали, что ожидали, что произошло?" required></textarea>',
      '  <div class="x-hp" aria-hidden="true"><label for="xWeb">Не заполняйте</label><input id="xWeb" type="text" tabindex="-1" autocomplete="off" /></div>',
      '  <button class="x-submit" id="xSubmit" type="submit">Отправить обращение</button>',
      '  <div class="x-err" id="xErr"></div>',
      '  <div class="x-note">Отправка на сервер студии · обращения видны в админке</div>',
      '</form>'
    ].join('');
    formStart = Date.now();
    body.querySelector('#xForm').addEventListener('submit', submit);
  }

  function renderFaq() {
    var items = (cfg.faq || DEFAULTS.faq).map(function (item) {
      return '<div class="x-faq-item"><div class="x-faq-q">' + esc(item.q) + '</div><div class="x-faq-a">' + esc(item.a) + '</div></div>';
    }).join('');
    body.innerHTML = '<div class="x-faq-head">База знаний · ' + (cfg.faq || DEFAULTS.faq).length + ' статей</div>' + items;
  }

  function openMailto(topic, name, userEmail, message) {
    if (!cfg.fallbackEmail) return false;
    var subject = '0xHELPER: ' + topic + ' — ' + (name || 'Аноним');
    var body = [
      'Тема: ' + topic,
      'Имя: ' + (name || 'Аноним'),
      'Email: ' + (userEmail || 'не указан'),
      'URL страницы: ' + location.href,
      '',
      'Обращение:',
      message
    ].join('\n');
    window.location.href = 'mailto:' + cfg.fallbackEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    return true;
  }

  function submit(e) {
    e.preventDefault();
    var err = body.querySelector('#xErr');
    var btnSubmit = body.querySelector('#xSubmit');
    err.classList.remove('show');
    var topic = body.querySelector('#xTopic').value;
    var name = (body.querySelector('#xName').value || '').trim();
    var email = (body.querySelector('#xMail').value || '').trim();
    var message = (body.querySelector('#xMsg').value || '').trim();
    var website = (body.querySelector('#xWeb').value || '').trim();
    var elapsed = formStart ? Date.now() - formStart : 0;

    if (message.length < 10) { err.textContent = 'Опишите проблему чуть подробнее (минимум 10 символов).'; err.classList.add('show'); return; }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Проверьте формат email.'; err.classList.add('show'); return; }

    btnSubmit.disabled = true; btnSubmit.textContent = 'Отправляем…';

    var payload = {
      name: name || 'Аноним',
      email: email,
      topic: topic,
      message: message,
      url: location.href,
      website: website,
      elapsedMs: elapsed
    };

    function finishViaMailto() {
      if (cfg.fallbackEmail && openMailto(topic, name, email, message)) {
        var note = body.querySelector('.x-note');
        if (note) note.textContent = 'Открылось письмо — отправьте его по почте. Обращение видно в админке студии, если вы пришли со страницы сервера.';
        err.textContent = 'Сервер студии недоступен. Открыто письмо — отправьте его, чтобы обращение доехало.';
        err.classList.add('show');
        btnSubmit.disabled = false; btnSubmit.textContent = 'Отправить обращение';
        return;
      }
      err.textContent = 'Сервер недоступен. Попробуйте позже.';
      err.classList.add('show');
      btnSubmit.disabled = false; btnSubmit.textContent = 'Отправить обращение';
    }

    fetch((cfg.apiBase || '') + '/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    })
      .then(function (r) { return r.json().then(function (data) { return { status: r.status, data: data }; }).catch(function () { return { status: r.status, data: null }; }); })
      .then(function (res) {
        if (res.data && res.data.ok) {
          showSuccess();
          return;
        }
        finishViaMailto();
      })
      .catch(function () {
        finishViaMailto();
      });
  }

  function showSuccess() {
    body.innerHTML = [
      '<div class="x-success">',
      '  <div class="big">✓</div>',
      '  <h3>Обращение отправлено</h3>',
      '  <p>Спасибо. Обращение дошло до студии — просмотрим и ответим.</p>',
      '  <button class="x-submit" id="xAgain" type="button" style="margin-top:16px; width:auto; padding:9px 22px;">Новое обращение</button>',
      '</div>'
    ].join('');
    var again = shadow.querySelector('#xAgain');
    if (again) again.addEventListener('click', renderForm);
  }

  renderTab();

  window.HELPER_OPEN = function (opts) {
    var o = opts || {};
    if (o.tab === "faq" || o.tab === "msg") { activeTab = o.tab; syncTabs(); }
    if (!isOpen) open();
    else renderTab();
  };
  window.HELPER_CLOSE = close;
  window.HELPER_IS_OPEN = function () { return isOpen; };
})();
