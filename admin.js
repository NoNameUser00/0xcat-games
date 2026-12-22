var API_BASE = 'https://0xhelper.catagent-relay-2026.workers.dev';
var loginWrap = document.getElementById('loginWrap');
    var loginForm = document.getElementById('loginForm');
    var loginBtn = document.getElementById('loginBtn');
    var lcErr = document.getElementById('lcErr');
    var head = document.getElementById('head');
    var panel = document.getElementById('panel');
    var msgList = document.getElementById('msgList');
    var statsBox = document.getElementById('stats');
    var searchInput = document.getElementById('search');
    var statusFilter = document.getElementById('statusFilter');
    var allMessages = [];

    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }

    function fmtDate(iso) {
      var d = new Date(iso);
      if (isNaN(d)) return '—';
      return d.toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });
    }

    function statusLabel(s) {
      return { new: 'Новая', read: 'Прочитана', done: 'Решена' }[s] || s;
    }

    function renderStats(stats) {
      var top = '—';
      var topics = {};
      allMessages.forEach(function (m) { topics[m.topic] = (topics[m.topic] || 0) + 1; });
      var keys = Object.keys(topics).sort(function (a, b) { return topics[b] - topics[a]; });
      if (keys.length) top = keys[0];
      statsBox.innerHTML = [
        '<div class="stat"><div class="n">' + stats.total + '</div><div class="l">Всего</div></div>',
        '<div class="stat"><div class="n">' + stats.new + '</div><div class="l">Новые</div></div>',
        '<div class="stat"><div class="n">' + stats.read + '</div><div class="l">Прочитанные</div></div>',
        '<div class="stat"><div class="n">' + stats.done + '</div><div class="l">Решены</div></div>',
        '<div class="stat"><div class="n" style="font-size:14px;padding-top:8px;">' + esc(top) + '</div><div class="l">Топ-тема</div></div>'
      ].join('');
    }

    function getFiltered() {
      var q = (searchInput.value || '').trim().toLowerCase();
      var sf = statusFilter.value;
      return allMessages.filter(function (m) {
        if (sf && m.status !== sf) return false;
        if (!q) return true;
        return (m.topic + ' ' + m.message + ' ' + m.name + ' ' + m.email).toLowerCase().indexOf(q) !== -1;
      });
    }

    function renderList() {
      var list = getFiltered();
      var html = '';
      if (!list.length) {
        html = '<div class="empty"><div class="big">✉</div><div>Пока нет обращений</div><div style="font-size:11.5px;margin-top:8px;">Отправьте тестовое сообщение через виджет на демо-странице</div></div>';
      } else {
        list.forEach(function (m) {
          html += '<article class="msg ' + esc(m.status) + '">' +
            '<div class="msg-top"><span class="topic">' + esc(m.topic) + '</span><span class="st ' + esc(m.status) + '">' + esc(statusLabel(m.status)) + '</span><span class="msg-meta">' + fmtDate(m.createdAt) + '</span></div>' +
            '<div class="msg-name">' + esc(m.name) + (m.email ? ' <span class="mail">· ' + esc(m.email) + '</span>' : '') + '</div>' +
            '<div class="msg-body">' + esc(m.message) + '</div>' +
            '<div class="msg-actions">' +
              '<button type="button" data-act="read" data-id="' + esc(m.id) + '">Прочитано</button>' +
              '<button type="button" data-act="done" data-id="' + esc(m.id) + '">Решено</button>' +
              '<button type="button" data-act="new" data-id="' + esc(m.id) + '">Вернуть в новые</button>' +
              '<button type="button" data-act="delete" data-id="' + esc(m.id) + '">Удалить</button>' +
            '</div>' +
          '</article>';
        });
      }
      msgList.innerHTML = html;
    }

    function showPanel() {
      head.hidden = false;
      panel.hidden = false;
      loginWrap.hidden = true;
    }

    function showLogin() {
      head.hidden = true;
      panel.hidden = true;
      loginWrap.hidden = false;
    }

    async function loadMessages() {
      var res = await fetch(API_BASE + '/api/admin/messages', { credentials: 'include' });
      if (res.status === 401) { showLogin(); return; }
      if (!res.ok) { showLogin(); return; }
      var data = await res.json();
      if (!data.ok) { showLogin(); return; }
      allMessages = data.messages || [];
      renderStats(data.stats || { total: 0, new: 0, read: 0, done: 0 });
      renderList();
      showPanel();
    }

    loginForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      var pwd = document.getElementById('pwd').value;
      lcErr.classList.remove('show');
      loginBtn.disabled = true; loginBtn.textContent = 'Входим…';
      try {
        var res = await fetch(API_BASE + '/api/admin/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ password: pwd })
        });
        var data = await res.json().catch(function () { return {}; });
        if (res.ok && data.ok) { await loadMessages(); return; }
        if (res.status === 429) { lcErr.textContent = 'Слишком много попыток. Подождите 15 минут.'; }
        else if (res.status === 503) { lcErr.textContent = 'Админка отключена на сервере (нет ADMIN_PASSWORD или слабый пароль).'; }
        else { lcErr.textContent = 'Неверный пароль.'; }
        lcErr.classList.add('show');
      } catch (err) {
        lcErr.textContent = 'Сервер недоступен.';
        lcErr.classList.add('show');
      } finally {
        loginBtn.disabled = false; loginBtn.textContent = 'Войти';
      }
    });

    document.getElementById('btnLogout').addEventListener('click', async function () {
      await fetch(API_BASE + '/api/admin/logout', { method: 'POST', credentials: 'include' });
      allMessages = [];
      showLogin();
    });

    msgList.addEventListener('click', async function (e) {
      var btn = e.target.closest('button[data-act]');
      if (!btn) return;
      var id = btn.getAttribute('data-id');
      var act = btn.getAttribute('data-act');
      if (act === 'delete') {
        if (!confirm('Удалить это обращение?')) return;
        await fetch(API_BASE + '/api/admin/messages/' + encodeURIComponent(id), { method: 'DELETE', credentials: 'include' });
        await loadMessages();
        return;
      }
      await fetch(API_BASE + '/api/admin/messages/' + encodeURIComponent(id), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status: act })
      });
      await loadMessages();
    });

    searchInput.addEventListener('input', renderList);
    statusFilter.addEventListener('change', renderList);

    fetch(API_BASE + '/api/admin/status', { credentials: 'include' }).then(function (r) { return r.json(); }).then(function (d) {
      if (d && d.authed) { loadMessages(); } else { showLogin(); }
    }).catch(function () { showLogin(); });