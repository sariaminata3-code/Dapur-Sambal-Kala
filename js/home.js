/* ==========================================================
   Beranda — slider banner otomatis + tombol "Pesan" (masuk keranjang)
   ========================================================== */
(function () {
  'use strict';

  /* ---------- Slider banner (otomatis bergeser) ----------
     Slide ada di index.html: <figure class="hero-slider__slide"> di dalam [data-hero-slider].
     Untuk mengganti gambar banner, ganti file/ src <img> tiap slide (atau tambah <figure> baru).
     Pengaturan: INTERVAL = jeda antar geser (ms). */
  var INTERVAL = 4500;

  function initSlider(root) {
    var track = root.querySelector('.hero-slider__track');
    var slides = Array.prototype.slice.call(track.children);
    var n = slides.length;
    if (n < 2) return;

    var idx = 0, timer = null, userPaused = false, hovering = false;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Salinan slide pertama di akhir agar geseran dari slide terakhir ke pertama tetap mulus
    var clone = slides[0].cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.removeAttribute('role');
    track.appendChild(clone);

    // Kontrol: titik, sebelumnya, jeda/putar, berikutnya
    var ui = document.createElement('div');
    ui.className = 'hero-slider__ui';
    var dotsWrap = document.createElement('div');
    dotsWrap.className = 'hero-slider__dots';
    var dots = slides.map(function (_, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'hero-slider__dot';
      b.setAttribute('aria-label', 'Tampilkan slide ' + (i + 1));
      b.addEventListener('click', function () { go(i); restart(); });
      dotsWrap.appendChild(b);
      return b;
    });
    function mk(icon, label) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'hero-slider__btn';
      b.setAttribute('aria-label', label);
      b.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">' + icon + '</span>';
      return b;
    }
    var prev = mk('chevron_left', 'Slide sebelumnya');
    var toggle = mk('pause', 'Jeda geser otomatis');
    var next = mk('chevron_right', 'Slide berikutnya');
    ui.appendChild(dotsWrap); ui.appendChild(prev); ui.appendChild(toggle); ui.appendChild(next);
    root.appendChild(ui);

    function render(animate) {
      track.style.transition = animate === false ? 'none' : '';
      track.style.transform = 'translateX(-' + (idx * 100) + '%)';
      var cur = idx % n;
      dots.forEach(function (d, i) { d.setAttribute('aria-current', i === cur ? 'true' : 'false'); });
      slides.forEach(function (sl, i) { sl.setAttribute('aria-hidden', i === cur ? 'false' : 'true'); });
    }
    function normalize() {          // setelah sampai di salinan -> lompat diam-diam ke slide 1
      if (idx === n) { idx = 0; render(false); void track.offsetWidth; track.style.transition = ''; }
    }
    function go(i) {
      if (i < 0) { idx = n; render(false); void track.offsetWidth; track.style.transition = ''; i = n - 1; }
      idx = i;
      render(true);
      if (idx === n && reduce) normalize();
    }
    track.addEventListener('transitionend', function (e) { if (e.target === track) normalize(); });

    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() { stop(); if (!userPaused && !hovering && !document.hidden) timer = setInterval(function () { go(idx + 1); }, INTERVAL); }
    function restart() { start(); }

    prev.addEventListener('click', function () { go(idx - 1); restart(); });
    next.addEventListener('click', function () { go(idx + 1); restart(); });
    toggle.addEventListener('click', function () {
      userPaused = !userPaused;
      toggle.firstChild.textContent = userPaused ? 'play_arrow' : 'pause';
      toggle.setAttribute('aria-label', userPaused ? 'Putar geser otomatis' : 'Jeda geser otomatis');
      start();
    });
    root.addEventListener('mouseenter', function () { hovering = true; stop(); });
    root.addEventListener('mouseleave', function () { hovering = false; start(); });
    root.addEventListener('focusin', function () { hovering = true; stop(); });
    root.addEventListener('focusout', function () { hovering = false; start(); });
    document.addEventListener('visibilitychange', start);

    // Geser dengan jari / mouse (swipe)
    var x0 = null;
    root.addEventListener('pointerdown', function (e) { if (!e.target.closest('button')) x0 = e.clientX; });
    root.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { go(dx < 0 ? idx + 1 : idx - 1); restart(); }
    });
    root.addEventListener('pointercancel', function () { x0 = null; });

    render(false);
    start();
  }

  var slider = document.querySelector('[data-hero-slider]');
  if (slider) initSlider(slider);

  /* ---- Tombol "Pesan" di tiap kartu Menu andalan -> masuk keranjang ---- */
  var carousel = document.getElementById('menu-carousel');
  if (!carousel) return;
  carousel.querySelectorAll('.carousel-card').forEach(function (card) {
    var btn = card.querySelector('button');
    var title = card.querySelector('h3');
    if (!btn || !title) return;
    var priceText = (card.textContent.match(/Rp\s?([\d.]+)/) || [])[1] || '0';
    var name = title.textContent.trim().replace(/\s+/g, ' ');
    var spicy = !/(Pisang|Teh|Kopi|Es )/i.test(name);
    // Level pedas ditentukan pembeli; item masuk dengan level yang dipilih (default 3) dan bisa diubah di keranjang.
    btn.addEventListener('click', function () {
      Cart.add({ name: name, price: parseInt(priceText.replace(/\./g, ''), 10), level: spicy ? Cart.selectedLevel : null });
    });
  });
})();


/* ---------- Menu andalan: satu baris kartu yang bisa digeser (tombol panah + geser jari/trackpad) ---------- */
(function () {
  document.querySelectorAll('[data-menu-row]').forEach(function (row) {
    var wrap = document.createElement('div');
    wrap.className = 'menu-row-wrap';
    row.parentNode.insertBefore(wrap, row);
    wrap.appendChild(row);

    function makeBtn(dir, icon, label) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'menu-row-btn menu-row-btn--' + dir;
      b.setAttribute('aria-label', label);
      b.innerHTML = '<span class="material-symbols-outlined">' + icon + '</span>';
      wrap.appendChild(b);
      return b;
    }
    var prev = makeBtn('prev', 'chevron_left', 'Geser ke kiri');
    var next = makeBtn('next', 'chevron_right', 'Geser ke kanan');

    function step() {
      // geser satu "halaman" sekaligus (sebanyak kartu yang tampil, mis. 3); di halaman terakhir otomatis berhenti pas di kartu paling ujung
      var card = row.querySelector('.carousel-card');
      if (!card) return row.clientWidth * 0.8;
      var unit = card.getBoundingClientRect().width + 24;
      return Math.max(1, Math.round(row.clientWidth / unit)) * unit;
    }
    function update() {
      var max = row.scrollWidth - row.clientWidth;
      wrap.classList.toggle('has-overflow', max > 4);
      prev.disabled = row.scrollLeft <= 4;
      next.disabled = row.scrollLeft >= max - 4;
    }
    prev.addEventListener('click', function () { row.scrollBy({ left: -step(), behavior: 'smooth' }); });
    next.addEventListener('click', function () { row.scrollBy({ left: step(), behavior: 'smooth' }); });
    row.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });
})();


/* ---------- Muncul bergantian: grup [data-stagger] (mis. kartu "Cara menikmati") ---------- */
(function () {
  'use strict';
  var groups = document.querySelectorAll('[data-stagger]');
  if (!groups.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;   // tanpa animasi: kartu tetap terlihat

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var g = e.target;
      io.unobserve(g);
      g.classList.add('is-in');
      // setelah selesai, lepas class animasi supaya efek hover kartu tidak ikut tertunda
      window.setTimeout(function () {
        g.classList.remove('is-armed', 'is-in');
        Array.prototype.forEach.call(g.children, function (c) { c.style.removeProperty('--i'); });
      }, 2000);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });

  Array.prototype.forEach.call(groups, function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--i', i); });
    g.classList.add('is-armed');
    io.observe(g);
  });
})();
