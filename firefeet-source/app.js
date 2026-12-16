(function () {
  var win = document.getElementById('win');
  var handle = document.getElementById('handle');
  var desk = document.getElementById('desktop');
  var task = document.getElementById('task');
  var startBtn = document.getElementById('start');
  var menu = document.getElementById('menu');
  var status = document.getElementById('status');
  var clock = document.getElementById('clock');
  var btnMin = document.getElementById('btn-min');
  var btnMax = document.getElementById('btn-max');
  var btnClose = document.getElementById('btn-close');
  if (!win || !handle) return;

  function say(m) { if (status) status.textContent = m; }

  /* ---------- clock ---------- */
  function tick() {
    if (!clock) return;
    var d = new Date();
    var h = d.getHours(), m = d.getMinutes();
    var ap = h >= 12 ? 'PM' : 'AM';
    h = h % 12; if (h === 0) h = 12;
    clock.textContent = h + ':' + (m < 10 ? '0' + m : m) + ' ' + ap;
  }
  tick(); setInterval(tick, 15000);

  /* ---------- drag ---------- */
  var drag = null, pos = { x: 0, y: 0 }, maxed = false, closed = false;
  function deskBox() { return desk.getBoundingClientRect(); }
  function box(el) { return el.getBoundingClientRect(); }
  function place(x, y) {
    var d = deskBox(), r = box(win), M = 4;
    var maxX = Math.max(M, d.width - r.width - M), maxY = Math.max(M, d.height - r.height - M);
    pos.x = Math.min(Math.max(Math.round(x), M), Math.round(maxX));
    pos.y = Math.min(Math.max(Math.round(y), M), Math.round(maxY));
    win.style.left = pos.x + 'px';
    win.style.top = pos.y + 'px';
    win.style.marginLeft = '0';
    win.style.marginRight = '0';
  }
  /* keep the window centred by default; only pin it once dragged */
  function pin() {
    if (win.dataset.pinned) return;
    var d = deskBox(), r = box(win);
    var left = r.left - d.left, top = r.top - d.top;
    win.style.position = 'absolute';
    win.style.left = left + 'px';
    win.style.top = top + 'px';
    win.style.margin = '0';
    win.style.width = Math.min(win.offsetWidth, desk.clientWidth - 8) + 'px';
    pos.x = left; pos.y = top;
    win.dataset.pinned = '1';
  }
  handle.addEventListener('pointerdown', function (e) {
    if (e.target.closest('.title-bar-controls')) return;
    if (maxed) return;
    pin();
    drag = { id: e.pointerId, dx: e.clientX - (box(win).left), dy: e.clientY - (box(win).top) };
    win.classList.add('dragging');
    try { handle.setPointerCapture(e.pointerId); } catch (err) {}
    e.preventDefault();
  });
  handle.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = deskBox();
    place(e.clientX - d.left - drag.dx, e.clientY - d.top - drag.dy);
  });
  function endDrag(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    drag = null;
    win.classList.remove('dragging');
    say('window placed ' + pos.x + ', ' + pos.y);
  }
  handle.addEventListener('pointerup', endDrag);
  handle.addEventListener('pointercancel', endDrag);
  handle.addEventListener('keydown', function (e) {
    var s = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key];
    if (!s || maxed) return;
    e.preventDefault(); pin(); place(pos.x + s[0], pos.y + s[1]);
  });

  /* ---------- minimise / maximise / close ---------- */
  function setTask(on) { if (task) task.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  if (btnMin) btnMin.addEventListener('click', function () {
    win.classList.add('is-min'); setTask(false); say('minimised. use the taskbar'); if (task) task.focus();
  });
  if (btnMax) btnMax.addEventListener('click', function () {
    maxed = !maxed;
    win.classList.toggle('is-max', maxed);
    btnMax.setAttribute('aria-label', maxed ? 'Restore' : 'Maximize');
    say(maxed ? 'maximised' : 'restored');
  });
  if (btnClose) btnClose.addEventListener('click', function () {
    win.classList.add('is-min'); closed = true; setTask(false); say('closed. click the taskbar to reopen');
  });
  if (task) task.addEventListener('click', function () {
    var hidden = win.classList.contains('is-min');
    if (hidden) {
      win.classList.remove('is-min'); closed = false; setTask(true); say('ready');
      if (maxed) return;
      handle.focus();
    } else {
      win.classList.add('is-min'); setTask(false); say('minimised');
    }
  });

  /* ---------- start menu ---------- */
  function items() { return [].slice.call(menu.querySelectorAll('.items > *:not(.sep)')); }
  function setMenu(open) {
    if (!menu) return;
    menu.hidden = !open;
    startBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { var f = items()[0]; if (f) f.focus(); }
  }
  if (startBtn) startBtn.addEventListener('click', function (e) {
    e.stopPropagation(); setMenu(menu.hidden);
  });
  document.addEventListener('click', function (e) {
    if (menu && !menu.hidden && !menu.contains(e.target) && !startBtn.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { setMenu(false); closeDialog(); }
  });
  if (menu) {
    menu.addEventListener('keydown', function (e) {
      var list = items(), i = list.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); list[(i + 1) % list.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); }
      else if (e.key === 'Home') { e.preventDefault(); list[0].focus(); }
      else if (e.key === 'End') { e.preventDefault(); list[list.length - 1].focus(); }
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a, button')) setMenu(false); });
  }

  /* ---------- tabs ---------- */
  [].forEach.call(document.querySelectorAll('[role=tablist]'), function (list) {
    var tabs = [].slice.call(list.querySelectorAll('a[role=tab]'));
    function pick(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        var p = document.querySelector(t.getAttribute('href'));
        if (p) p.hidden = !on;
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function (e) { e.preventDefault(); pick(t); say(t.textContent.trim().toLowerCase()); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (n) { e.preventDefault(); n.focus(); pick(n); }
      });
    });
    if (tabs[0]) pick(tabs[0]);
  });

  /* ---------- dialog ---------- */
  var dlg = document.getElementById('dialog');
  var dlgTitle = document.getElementById('dialog-title');
  var dlgBody = document.getElementById('dialog-body');
  function openDialog(title, body) {
    if (!dlg) return;
    dlgTitle.textContent = title;
    dlgBody.innerHTML = body;
    dlg.hidden = false;
    var ok = dlg.querySelector('button');
    if (ok) ok.focus();
  }
  function closeDialog() { if (dlg && !dlg.hidden) { dlg.hidden = true; say('ready'); } }
  if (dlg) {
    [].forEach.call(dlg.querySelectorAll('[data-close]'), function (b) {
      b.addEventListener('click', closeDialog);
    });
    [].forEach.call(document.querySelectorAll('[data-open]'), function (b) {
      b.addEventListener('click', function () { openDialog(b.dataset.title || 'sch1z0', b.dataset.open); });
    });
  }

  /* ---------- doors ---------- */
  [].forEach.call(document.querySelectorAll('.door'), function (b) {
    b.addEventListener('click', function () {
      var n = b.dataset.door;
      b.setAttribute('aria-pressed', 'true');
      setTimeout(function () { b.removeAttribute('aria-pressed'); }, 400);
      openDialog('Door ' + n, '<p>Door ' + n + ' is sealed.</p><p class="mono">no key on this machine. the club holds every door.</p>');
    });
  });

  /* ---------- join form ---------- */
  var form = document.getElementById('joinform');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var get = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
    var track = get('track') || 'both tracks';
    var msg = 'hi sch1z0. i want in. handle: ' + (get('handle') || '-') + '. track: ' + track + '. ' + (get('why') || '');
    var out = document.getElementById('compose');
    if (out) out.value = msg;
    if (navigator.clipboard) navigator.clipboard.writeText(msg).catch(function () {});
    say('request copied. paste it in the club server');
  });
})();
