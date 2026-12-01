/* ==========================================================
   Pencarian — kolom cari di bilah paling atas semua halaman (#topbar).
   Data ada di js/search-data.js. Bekerja tanpa server (bisa dibuka lewat file).
   ========================================================== */
(function () {
  'use strict';
  var DATA = window.SEARCH_DATA || [];
  var SUGGEST = ['Ayam geprek', 'Sambal botolan', 'Teh tarik', 'QRIS', 'Catering', 'Jam buka'];

  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  DATA.forEach(function (e) { e._t = norm(e.t); e._r = norm(e.k + ' ' + e.d + ' ' + e.c); });

  function search(q) {
    var tokens = norm(q).split(' ').filter(Boolean);
    if (!tokens.length) return [];
    var out = [];
    DATA.forEach(function (e) {
      var score = 0;
      for (var i = 0; i < tokens.length; i++) {
        var t = tokens[i], inT = e._t.indexOf(t), inR = e._r.indexOf(t);
        if (inT === -1 && inR === -1) return;           // semua kata harus cocok
        score += inT !== -1 ? (inT === 0 || e._t.charAt(inT - 1) === ' ' ? 10 : 6) : 2;
      }
      if (e._t.indexOf(tokens.join(' ')) !== -1) score += 8;
      out.push({ e: e, s: score });
    });
    out.sort(function (a, b) { return b.s - a.s; });
    return out.slice(0, 8).map(function (x) { return x.e; });
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function build(idPrefix) {
    var form = document.createElement('form');
    form.className = 'site-search';
    form.setAttribute('role', 'search');
    form.innerHTML =
      '<span class="material-symbols-outlined site-search__icon" aria-hidden="true">search</span>' +
      '<input class="site-search__input" type="search" autocomplete="off" enterkeyhint="search" ' +
      'placeholder="Cari menu, sambal, FAQ…" aria-label="Cari di website" ' +
      'aria-controls="' + idPrefix + '-results" aria-expanded="false" id="' + idPrefix + '-input">' +
      '<div class="site-search__results" id="' + idPrefix + '-results" role="listbox" hidden></div>';
    var input = form.querySelector('input'), box = form.querySelector('.site-search__results');
    var items = [], active = -1;

    function setActive(i) {
      var links = box.querySelectorAll('a');
      links.forEach(function (a) { a.classList.remove('is-active'); a.setAttribute('aria-selected', 'false'); });
      active = i;
      if (links[i]) { links[i].classList.add('is-active'); links[i].setAttribute('aria-selected', 'true'); links[i].scrollIntoView({ block: 'nearest' }); }
    }
    function close() { box.hidden = true; input.setAttribute('aria-expanded', 'false'); active = -1; }
    function render() {
      var q = input.value.trim();
      active = -1;
      if (!q) {
        items = [];
        box.innerHTML = '<p class="site-search__hint">Coba cari:</p><div class="site-search__chips">' +
          SUGGEST.map(function (s) { return '<button type="button" class="site-search__chip" data-q="' + esc(s) + '">' + esc(s) + '</button>'; }).join('') + '</div>';
      } else {
        items = search(q);
        box.innerHTML = items.length
          ? items.map(function (e, i) {
              return '<a role="option" aria-selected="false" class="site-search__item" href="' + esc(e.u) + '">' +
                '<span class="site-search__label">' + esc(e.c) + '</span>' +
                '<span class="site-search__title">' + esc(e.t) + '</span>' +
                '<span class="site-search__desc">' + esc(e.d) + '</span></a>';
            }).join('')
          : '<p class="site-search__empty">Tidak ada hasil untuk &ldquo;' + esc(q) + '&rdquo;. Coba kata lain, atau ' +
            '<a href="faq.html#faq">lihat FAQ</a>.</p>';
      }
      box.hidden = false; input.setAttribute('aria-expanded', 'true');
    }

    input.addEventListener('focus', render);
    input.addEventListener('input', render);
    input.addEventListener('keydown', function (e) {
      var n = box.querySelectorAll('a').length;
      if (e.key === 'ArrowDown') { e.preventDefault(); if (box.hidden) render(); if (n) setActive((active + 1) % n); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (n) setActive((active - 1 + n) % n); }
      else if (e.key === 'Escape') { close(); input.blur(); }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var links = box.querySelectorAll('a.site-search__item');
      var target = links[active >= 0 ? active : 0];
      if (target) { window.location.href = target.getAttribute('href'); }
    });
    box.addEventListener('mousedown', function (e) { e.preventDefault(); });      // jaga fokus input
    box.addEventListener('click', function (e) {
      var chip = e.target.closest('.site-search__chip');
      if (chip) { input.value = chip.getAttribute('data-q'); render(); input.focus(); return; }
      var a = e.target.closest('a');
      if (a) {
        close();
        // tautan ke #bagian di halaman yang sama: pastikan terbuka/tergulir
        var href = a.getAttribute('href'), cur = location.pathname.split('/').pop() || 'index.html';
        if (href.split('#')[0] === cur && href.indexOf('#') > -1 && ('#' + href.split('#')[1]) === location.hash) {
          var t = document.getElementById(href.split('#')[1]);
          if (t) { if (t.tagName === 'DETAILS') t.open = true; t.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        }
      }
    });
    document.addEventListener('click', function (e) { if (!form.contains(e.target)) close(); });
    return { form: form, input: input, close: close };
  }

  // Kolom cari ada di bilah paling atas halaman (#topbar), selalu terlihat di semua ukuran layar.
  function init() {
    var slot = document.querySelector('#topbar .site-container');
    if (!slot) return;
    var bar = build('ss-top');
    slot.appendChild(bar.form);
    // "/" memindahkan fokus ke kolom cari (kecuali sedang mengetik di kolom lain)
    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      if (e.key === '/' && tag !== 'input' && tag !== 'textarea' && tag !== 'select') { e.preventDefault(); bar.input.focus(); }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
