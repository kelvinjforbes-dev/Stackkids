/* ============================================
   THE STACK SCHOOL EDITION — Floating Save Widget
   Loaded on every page. Shares the kids tracker
   localStorage key.
   ============================================ */

(function () {
  const STORAGE_KEY = 'thestack_kids_v1';

  function getData() {
    const raw = localStorage.getItem(STORAGE_KEY);
    let data = { sessions: [], badges: [], notes: [], reflections: {}, planner: {} };
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        data = Object.assign(data, parsed);
        if (!data.sessions) data.sessions = [];
        if (!data.notes) data.notes = [];
        if (!data.reflections) data.reflections = {};
        if (!data.planner) data.planner = {};
      } catch (e) { /* ignore */ }
    }
    return data;
  }

  function counts() {
    const d = getData();
    return {
      sessions: d.sessions.length,
      notes: d.notes.length,
      cards: d.sessions.reduce((s, x) => s + (parseInt(x.cards) || 0), 0)
    };
  }

  function exportData() {
    const data = getData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'thestack-stickers-' + new Date().toISOString().split('T')[0] + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast('Backup saved! 💾');
    localStorage.setItem('thestack_kids_lastBackup', Date.now());
  }

  function importData(file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const imported = JSON.parse(e.target.result);
        if (typeof imported !== 'object' || imported === null) {
          toast('That file looks wrong 🤔', true); return;
        }
        if (!confirm('Load this backup? It will replace what you have now.')) return;
        const clean = {
          sessions: Array.isArray(imported.sessions) ? imported.sessions : [],
          badges: Array.isArray(imported.badges) ? imported.badges : [],
          notes: Array.isArray(imported.notes) ? imported.notes : [],
          reflections: (imported.reflections && typeof imported.reflections === 'object') ? imported.reflections : {},
          planner: (imported.planner && typeof imported.planner === 'object') ? imported.planner : {}
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
        toast('Backup loaded! 🎉');
        setTimeout(function () { location.reload(); }, 800);
      } catch (err) {
        toast('Could not read that file 🤔', true);
      }
    };
    reader.readAsText(file);
  }

  function toast(msg, danger) {
    let t = document.getElementById('skw-toast');
    if (!t) { t = document.createElement('div'); t.id = 'skw-toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.className = 'skw-toast show' + (danger ? ' danger' : '');
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.className = 'skw-toast' + (danger ? ' danger' : ''); }, 2500);
  }

  function buildWidget() {
    const c = counts();
    const wrap = document.createElement('div');
    wrap.id = 'save-widget';
    wrap.innerHTML =
      '<button id="skw-fab" aria-label="Save menu" title="Save your stuff">' +
        '<span class="skw-fab-icon">&#128190;</span>' +
      '</button>' +
      '<div id="skw-panel" hidden>' +
        '<div class="skw-head">My Stuff &#11088;</div>' +
        '<div class="skw-stats">' +
          '<span><strong id="skw-c-sessions">' + c.sessions + '</strong>sessions</span>' +
          '<span><strong id="skw-c-notes">' + c.notes + '</strong>notes</span>' +
          '<span><strong id="skw-c-cards">' + c.cards + '</strong>cards</span>' +
        '</div>' +
        '<button class="skw-btn skw-primary" id="skw-export">&#11015; Save my stuff</button>' +
        '<button class="skw-btn" id="skw-import">&#11014; Load a backup</button>' +
        '<a class="skw-btn skw-link" href="tracker.html">&#11088; My tracker</a>' +
        '<a class="skw-btn skw-link" href="notes.html">&#128221; My notes</a>' +
        '<input type="file" id="skw-file" accept=".json" hidden>' +
        '<div class="skw-hint">Saves on this device. Press "Save my stuff" to make a backup you can use on another device.</div>' +
      '</div>';
    document.body.appendChild(wrap);

    const fab = document.getElementById('skw-fab');
    const panel = document.getElementById('skw-panel');
    fab.addEventListener('click', function () {
      const open = !panel.hidden;
      panel.hidden = open;
      fab.classList.toggle('open', !open);
      if (!open) refreshCounts();
    });
    document.getElementById('skw-export').addEventListener('click', exportData);
    document.getElementById('skw-import').addEventListener('click', function () { document.getElementById('skw-file').click(); });
    document.getElementById('skw-file').addEventListener('change', function (e) {
      if (e.target.files[0]) importData(e.target.files[0]);
      e.target.value = '';
    });
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target) && !panel.hidden) { panel.hidden = true; fab.classList.remove('open'); }
    });
  }

  function refreshCounts() {
    const c = counts();
    const s = document.getElementById('skw-c-sessions');
    const n = document.getElementById('skw-c-notes');
    const k = document.getElementById('skw-c-cards');
    if (s) s.textContent = c.sessions;
    if (n) n.textContent = c.notes;
    if (k) k.textContent = c.cards;
  }

  window.StackData = {
    get: getData,
    save: function (data) { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); },
    export: exportData,
    toast: toast,
    refresh: refreshCounts
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildWidget);
  } else { buildWidget(); }
})();
