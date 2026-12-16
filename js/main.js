/* IELTS C1 — page behaviour
   - counts the hero numbers up
   - reveals sections as they scroll in
   - loads the JSON databases into the live preview
*/
(function () {
  'use strict';

  var DATABASES = {
    grammar: 'data/grammar/grammar.json',
    vocabulary: 'data/vocabulary/vocabulary.json',
    collocations: 'data/collocations/collocations.json',
    errors: 'data/errors/writing-errors.json'
  };

  var TERM_KEYS = ['word', 'term', 'title', 'name', 'pattern', 'rule', 'phrase', 'item', 'error', 'collocation', 'entry'];
  var DEF_KEYS = ['def', 'definition', 'meaning', 'description', 'explanation', 'rule', 'note', 'issue', 'correction', 'example'];
  var TAG_KEYS = ['pos', 'cefr', 'topic', 'register', 'category', 'type', 'level', 'skill', 'phase'];

  function firstOf(entry, keys) {
    for (var i = 0; i < keys.length; i++) {
      var v = entry[keys[i]];
      if (typeof v === 'string' && v.trim()) return v.trim();
    }
    return '';
  }

  /* ---------- hero counters ---------- */
  function runCounters() {
    var nums = document.querySelectorAll('.hs-num[data-count]');
    Array.prototype.forEach.call(nums, function (el) {
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = String(target);
        return;
      }
      var start = null;
      var duration = 900;
      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min(1, (ts - start) / duration);
        el.textContent = String(Math.round(target * (p < 1 ? p * p : 1)));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* ---------- reveal on scroll ---------- */
  function setupReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(items, function (el) { el.classList.add('visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  }

  /* ---------- header shadow ---------- */
  function setupHeader() {
    var header = document.querySelector('.header');
    if (!header) return;
    function onScroll() {
      header.style.boxShadow = window.scrollY > 8 ? '0 6px 20px rgba(16,32,56,.08)' : 'none';
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- preview ---------- */
  var cache = {};

  function renderEntries(body, entries, label) {
    body.innerHTML = '';
    if (!entries || !entries.length) {
      body.innerHTML = '<p class="preview-error">No entries in this file yet.</p>';
      return;
    }
    entries.slice(0, 8).forEach(function (entry) {
      var card = document.createElement('div');
      card.className = 'entry';

      var head = document.createElement('div');
      head.className = 'entry-head';
      var term = document.createElement('span');
      term.className = 'entry-term';
      term.textContent = firstOf(entry, TERM_KEYS) || '(entry)';
      head.appendChild(term);

      TAG_KEYS.forEach(function (k) {
        var v = entry[k];
        if (typeof v === 'string' && v.trim() && v.length <= 24) {
          var tag = document.createElement('span');
          tag.className = 'entry-tag';
          tag.textContent = v.trim();
          head.appendChild(tag);
        }
      });
      card.appendChild(head);

      var def = firstOf(entry, DEF_KEYS);
      if (def) {
        var p = document.createElement('p');
        p.className = 'entry-def';
        p.textContent = def.length > 220 ? def.slice(0, 220) + '…' : def;
        card.appendChild(p);
      }

      var meta = document.createElement('div');
      meta.className = 'entry-meta';
      meta.textContent = label + ' · ' + entries.length + ' entries in this database';
      card.appendChild(meta);

      body.appendChild(card);
    });
  }

  function loadDatabase(key, body) {
    body.innerHTML = '<p class="loading">Loading…</p>';
    var path = DATABASES[key];
    if (!path) {
      body.innerHTML = '<p class="preview-error">Unknown database.</p>';
      return;
    }
    if (cache[key]) {
      renderEntries(body, cache[key], key);
      return;
    }
    fetch(path, { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        var entries = Array.isArray(data) ? data : (data.entries || []);
        cache[key] = entries;
        renderEntries(body, entries, key);
      })
      .catch(function (err) {
        body.innerHTML = '<p class="preview-error">Could not load ' + path + ' (' + err.message + ').</p>';
      });
  }

  function setupPreview() {
    var body = document.getElementById('previewBody');
    var tabs = document.querySelectorAll('.preview-tabs .tab');
    if (!body || !tabs.length) return;

    Array.prototype.forEach.call(tabs, function (tab) {
      tab.addEventListener('click', function () {
        Array.prototype.forEach.call(tabs, function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        var title = document.querySelector('.preview-title');
        if (title) title.textContent = tab.getAttribute('data-db') + '.json';
        loadDatabase(tab.getAttribute('data-db'), body);
      });
    });

    loadDatabase('grammar', body);
  }

  /* ---------- boot ---------- */
  function boot() {
    runCounters();
    setupReveal();
    setupHeader();
    setupPreview();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
