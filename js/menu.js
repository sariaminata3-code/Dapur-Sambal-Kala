// Halaman Menu: filter kategori, pilihan level pedas, dan dan tombol "Pesan" yang memasukkan menu ke keranjang.

function selectHeatLevel(lvl) {
  const buttons = document.querySelectorAll('.heat-level-btn');
  const activeBtn = document.querySelector(`.heat-level-btn[data-level="${lvl}"]`);

  // Penting: pakai :scope > agar hanya mengambil anak LANGSUNG tombol.
  // (Sebelumnya `span:last-child` ikut mengenai <span> ikon di dalam <div>,
  //  sehingga class "material-symbols-outlined" terhapus dan ikon berubah jadi teks.)
  const parts = (btn) => ({
    title: btn.querySelector(':scope > span:first-child'),
    icon: btn.querySelector(':scope > div'),
    sub: btn.querySelector(':scope > span:last-child'),
  });

  buttons.forEach(btn => {
    btn.classList.remove('bg-primary-container', 'text-on-primary');
    btn.classList.add('bg-surface');
    btn.setAttribute('aria-pressed', 'false');

    const { title, icon, sub } = parts(btn);
    if (title) title.className = 'font-label-tag text-label-tag text-on-surface-variant font-bold';
    if (sub) sub.className = 'font-label-tag text-[10px] text-on-surface-variant leading-tight text-center';
    if (icon) {
      icon.className = 'flex items-center justify-center my-1 ' +
        (btn.getAttribute('data-level') === '0' ? 'text-outline-variant' : 'text-primary');
    }
  });

  if (!activeBtn) return;
  activeBtn.classList.remove('bg-surface');
  activeBtn.classList.add('bg-primary-container', 'text-on-primary');
  activeBtn.setAttribute('aria-pressed', 'true');

  const { title, icon, sub } = parts(activeBtn);
  if (title) title.className = 'font-label-tag text-label-tag font-bold text-on-primary';
  if (sub) sub.className = 'font-label-tag text-[10px] text-on-primary leading-tight text-center';
  if (icon) icon.className = 'flex items-center justify-center my-1 text-on-primary';

  const labelElem = document.getElementById('active-level-label');
  const descElem = document.getElementById('active-level-desc');
  if (labelElem) labelElem.textContent = activeBtn.getAttribute('data-title');
  if (descElem) descElem.textContent = activeBtn.getAttribute('data-desc');

  // Level yang dipilih dipakai untuk item berikutnya yang dimasukkan ke keranjang
  if (window.Cart) Cart.selectedLevel = Number(lvl);
}

function filterCategory(cat) {
  const chips = document.querySelectorAll('.filter-chip');
  chips.forEach(chip => {
    if (chip.getAttribute('data-cat') === cat) {
      chip.className = 'filter-chip h-10 px-space-lg rounded-full font-body-md-bold text-body-md-bold transition-all whitespace-nowrap bg-primary-container text-on-primary';
    } else {
      chip.className = 'filter-chip h-10 px-space-lg rounded-full font-body-md-bold text-body-md-bold transition-all whitespace-nowrap bg-surface-container-high text-on-surface hover:bg-surface-container-highest';
    }
  });

  const items = document.querySelectorAll('.menu-item-card');
  const blocks = document.querySelectorAll('.category-block');

  if (cat === 'semua') {
    blocks.forEach(b => b.classList.remove('hidden'));
    items.forEach(i => i.classList.remove('hidden'));
  } else if (cat === 'vegetarian') {
    blocks.forEach(b => {
      const hasVeg = b.querySelector('[data-category*="vegetarian"]');
      if (hasVeg) {
        b.classList.remove('hidden');
      } else {
        b.classList.add('hidden');
      }
    });
    items.forEach(i => {
      const itemCat = i.getAttribute('data-category') || '';
      if (itemCat.includes('vegetarian')) {
        i.classList.remove('hidden');
      } else {
        i.classList.add('hidden');
      }
    });
  } else {
    blocks.forEach(b => {
      if (b.getAttribute('data-section') === cat) {
        b.classList.remove('hidden');
      } else {
        b.classList.add('hidden');
      }
    });
    items.forEach(i => {
      const itemCat = i.getAttribute('data-category') || '';
      if (itemCat.includes(cat)) {
        i.classList.remove('hidden');
      } else {
        i.classList.add('hidden');
      }
    });
  }
}

function addToOrder(name, price, spicy) {
  // Masukkan ke keranjang (js/main.js). Menu pedas memakai level yang sedang dipilih;
  // minuman & camilan manis (spicy === false) tidak memakai level pedas.
  const level = spicy === false ? null : Cart.selectedLevel;
  Cart.add({ name: name, price: Number(price), level: level });
}

// Sinkronkan level awal dengan tombol yang aktif di HTML (default Level 3)
(function () {
  const active = document.querySelector('.heat-level-btn.bg-primary-container');
  selectHeatLevel(active ? active.getAttribute('data-level') : 3);
})();


// Tautan seperti menu.html#section-sambal-botolan: tampilkan semua kategori lalu gulir ke bagiannya
(function () {
  function goHash() {
    var id = location.hash.slice(1);
    if (!id) return;
    var el = document.getElementById(id);
    if (el) { filterCategory('semua'); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }
  window.addEventListener('hashchange', goHash);
  window.addEventListener('load', function () { setTimeout(goHash, 80); });
})();


/* ---------- Halaman Menu: satu baris kartu yang bisa digeser (tombol panah + geser jari/trackpad) ---------- */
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
      var card = row.querySelector('.menu-item-card:not(.hidden)');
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
