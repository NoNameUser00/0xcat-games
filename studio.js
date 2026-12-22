window.HELPER_CONFIG = {
  title: '0xHELPER',
  subtitle: 'Техническая поддержка',
  welcome: 'Привет! Нужна помощь с 0xCAT Studio? Опиши проблему — мы проверим и ответим.',
  hideFloating: true,
  apiBase: 'https://0xhelper.catagent-relay-2026.workers.dev',
  fallbackEmail: 'server.alerts02@gmail.com',
  topics: ['Игра — баг', 'Игра — предложение', 'Сайт — баг', 'Сайт — предложение', 'Прочее']
};
(function () {
  var BRAND_LOGO = 'data:image/png;base64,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';

  // ---- Защита: не даём встраивать агрегатор в iframe чужих сайтов ----
  (function () {
    try {
      if (window.top !== window.self) {
        try { window.top.location = window.location.href; }
        catch (e) { window.location.href = 'about:blank'; }
      }
    } catch (e) {}
    try {
      var wm = document.createElement('meta');
      wm.name = 'x-0xcat-studio';
      wm.content = '© 2026 0xCAT Studio — protected';
      document.head.appendChild(wm);
    } catch (e) {}
  })();

  // ===== Конфигурация игр =====
  // mirrors: [{name, url}] — реальные проверенные ссылки; url: undefined => «скоро»
  var GAMES = [
    {
      id: 'animal',
      icon: '🦊',
      name: '0xAnimal',
      tags: 'головоломка · merge · 3 мира',
      desc: 'Пушистая головоломка: сливай одинаковых зверей, открывай 30 пород в каждом мире, играй в соло или по QR.',
      mirrors: [
        { name: 'Зеркало 1 · Playgama', url: 'https://playgama.ai/play/acyj5f2aem2hjy' },
        { name: 'Зеркало 2 · GameMonetize', url: 'https://uncached.gamemonetize.co/21rd6fcu8dqdryfjda93xwdimkl1o3pw/' }
      ],
      donate: 'https://pay.cloudtips.ru/p/d70cea02',
      status: 'live'
    },
    {
      id: 'coderun',
      icon: '🐱',
      name: 'CODERUN',
      tags: 'раннер · неон',
      desc: 'Неоновый раннер: прыгай, приседай, лови байты и лапки.',
      mirrors: [
        { name: 'Зеркало 1 · Playgama', url: 'https://playgama.ai/play/2iib6kbokftyj3' },
        { name: 'Зеркало 2 · GameMonetize', url: 'https://uncached.gamemonetize.co/wal1aft3tazakgjw02srqqwtcelq1qr5/' }
      ],
      donate: 'https://pay.cloudtips.ru/p/d70cea02',
      status: 'live'
    },
    {
      id: 'flap',
      icon: '🐾',
      name: '0xFLAP',
      tags: 'аркада · неон',
      desc: 'Кибер-флаппи: пролети сквозь неоновые стойки.',
      mirrors: [
        { name: 'Зеркало 1 · Playgama', url: 'https://playgama.ai/play/hc6tircwnyfyhr' },
        { name: 'Зеркало 2 · GameMonetize', url: 'https://uncached.gamemonetize.co/yqzuoqmodt2hpqnxauh13fso1ajtzhq5/' }
      ],
      donate: 'https://pay.cloudtips.ru/p/d70cea02',
      status: 'live'
    },
    {
      id: 'geometry',
      icon: '◈',
      name: 'GEOMETRY',
      tags: 'платформер · ритм',
      desc: 'Геометрический демон: 30 уровней, гравитация, ринги.',
      mirrors: [
        { name: 'Зеркало 1 · Playgama', url: 'https://playgama.ai/play/pxk5cd75sqao76' },
        { name: 'Зеркало 2 · GameMonetize', url: 'https://uncached.gamemonetize.co/g24cgtx2ge9psqov8cayz2jb7oirc0rn/' }
      ],
      donate: 'https://pay.cloudtips.ru/p/d70cea02',
      status: 'live'
    },
    {
      id: 'case',
      icon: '🎁',
      name: '0xCASE',
      tags: 'коробки · коллекция',
      desc: 'Открывай коробки, собирай 177 предметов в 13 коллекциях и продавай дубли за монеты.',
      mirrors: [
        { name: 'Зеркало 1 · GameMonetize', url: 'https://uncached.gamemonetize.co/72z1t1sul9yy0hhls3xc7ppmwka9twtf/' },
        { name: 'Зеркало 2 · Playgama — скоро' }
      ],
      donate: 'https://pay.cloudtips.ru/p/d70cea02',
      status: 'live'
    },
    {
      id: '0xkeyboard',
      icon: '⌨',
      name: '0xKeyboard',
      tags: 'тренажёр печати · гонка · уроки',
      desc: 'Клавиатурный тренажёр: тесты по времени/слова/цитата, RU/EN, гонка по скорости со скейтбордистами и уроки слепой печати.',
      mirrors: [
        { name: 'Учебная версия · GitHub Pages', url: 'typing-lab.html' }
      ],
      donate: 'https://pay.cloudtips.ru/p/d70cea02',
      status: 'live'
    },
    {
      id: 'missii-baytom',
      icon: '🤖',
      name: '0xBYTE',
      tags: 'учебная кампания · информатика · 18 миссий',
      desc: '0xBYTE — учебная кампания по информатике: 18 миссий и 12 глав — железо, ОС, кодирование текста, графики, звука, видео, сети и алгоритмы.',
      mirrors: [
        { name: 'Играть · GitHub Pages', url: 'https://nonameuser00.github.io/missii-s-baytom/' }
      ],
      donate: 'https://pay.cloudtips.ru/p/d70cea02',
      status: 'live'
    }
  ];

  function badgeHtml(st) {
    if (st === 'live') return '<span class="status-dot status-live"></span>live';
    return '<span class="status-dot status-soon"></span>скоро';
  }

  function render() {
    document.getElementById('hdLogo').src = BRAND_LOGO;
    document.getElementById('brandLogo').src = BRAND_LOGO;

    var anySoon = GAMES.some(function (g) { return g.status === 'soon'; });
    document.getElementById('soonNotice').hidden = !anySoon;

    var grid = document.getElementById('gameGrid');
    grid.innerHTML = GAMES.map(function (g) {
      var mirrors = g.mirrors.map(function (m, i) {
        if (m.url) {
          return '<a class="btn btn-mirror" href="' + m.url + '" target="_blank" rel="noopener nofollow">' + m.name + '</a>';
        }
        return '<a class="btn btn-mirror" disabled>' + m.name + '</a>';
      }).join('');

      var donate = g.donate
        ? '<a class="btn btn-donate" href="' + g.donate + '" target="_blank" rel="noopener nofollow">❤ Донаты</a>'
        : '';

      return '<div class="game">' +
        '<span class="g-badge">' + badgeHtml(g.status) + '</span>' +
        '<div class="g-head"><div class="g-ic">' + g.icon + '</div><div><div class="g-name">' + g.name + '</div><div class="g-tags">' + g.tags + '</div></div></div>' +
        '<div class="g-desc">' + g.desc + '</div>' +
        '<div class="g-mirrors">' + mirrors + '</div>' +
        '<div class="g-actions">' + donate + '</div>' +
        '</div>';
    }).join('');
  }

  render();
})();

// --- Техническая поддержка ---
(function () {
  var btn = document.getElementById('supportBtn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    if (typeof window.HELPER_OPEN === 'function') { window.HELPER_OPEN({ tab: 'msg' }); }
  });
})();
