/* ==========================================================
   Dapur Sambal Kala — JS bersama (dimuat di semua halaman)
   Alur pesanan: Keranjang (centang menu) -> Checkout (qty, pengambilan, pembayaran)
                 -> Halaman Pembayaran (hitung mundur 1 jam, rekening / QRIS dinamis, petunjuk)
   ========================================================== */

/* ---------- KONFIGURASI: ubah di sini saja ---------- */
window.SITE = {
  // Format WhatsApp: kode negara tanpa + dan tanpa 0 di depan (contoh 6281234567890).
  waNumber: '6283135535882',          // 0831-3553-5882 (kasir / pemesanan)
  waPartnership: '6281230448727',     // 0812-3044-8727 (kerja sama)
  waDefaultText: 'Halo Dapur Sambal Kala, saya ingin memesan.',

  // Batas waktu pembayaran (menit)
  paymentExpiryMinutes: 60,

  // Pilihan pengambilan untuk pesanan BAWA PULANG (takeaway).
  delivery: [
    { id: 'ambil',     label: 'Ambil sendiri di kedai', note: 'Tanpa ongkir',                  fee: 0,     pickup: true },
    { id: 'gosend',    label: 'GoSend',                 note: 'Kurir online, estimasi ongkir', fee: 12000 },
    { id: 'grab',      label: 'GrabExpress',            note: 'Kurir online, estimasi ongkir', fee: 13000 },
    { id: 'kurirkala', label: 'Kurir Kala',             note: 'Area sekitar Dipati Ukur',      fee: 8000 },
  ],

  payment: {
    // QRIS STATIS (dari penyedia QRIS). Dari string inilah QR dinamis (dengan nominal) dibuat otomatis.
    qrisStatic: '00020101021126570011ID.DANA.WWW011893600915303734968202090373496820303UMI51440014ID.CO.QRIS.WWW0215ID10266482167980303UMI5204581253033605802ID5917Dapur Sambal Kala6007Bandung61054013263040222',
    // Gambar QRIS statis: hanya dipakai di halaman Menu (bagian "Cara bayar") & cadangan bila QR dinamis gagal dibuat.
    qrisImage: 'images/QR/QR Code.jpeg',
    qrisPlaceholder: 'images/payment/qris-placeholder.svg',
    qrisName: 'DAPUR SAMBAL KALA',
    transferNote: 'Transfer ke rekening di bawah ini. Bisa dari bank mana pun lewat m-banking, ATM, atau BI-FAST.',
    cashNote: 'Bayar langsung di kasir. Kasir menerima tunai, QRIS, kartu debit, GoPay, OVO, ShopeePay, dan DANA.',

    // Rekening + petunjuk per bank. {rek} = nomor rekening, {nominal} = total bayar (otomatis).
    banks: {
      bca: {
        name: 'BCA', number: '901348682014', holder: 'Dapur Sambal Kala',
        methods: [
          { title: 'Petunjuk Transfer m-BCA (BCA mobile)', steps: [
            'Login ke aplikasi BCA mobile',
            'Pilih m-BCA, lalu masukkan kode akses',
            'Pilih m-Transfer > Antar Rekening',
            'Masukkan nomor rekening {rek}',
            'Masukkan nominal {nominal}, lalu Send',
            'Cek nama penerima (Dapur Sambal Kala), masukkan PIN m-BCA, lalu OK',
          ] },
          { title: 'Petunjuk Transfer ATM BCA', steps: [
            'Masukkan kartu ATM dan PIN',
            'Pilih Transaksi Lainnya > Transfer > Ke Rekening BCA',
            'Masukkan nomor rekening {rek}',
            'Masukkan nominal {nominal}',
            'Periksa nama penerima, lalu pilih Ya',
            'Ambil struk',
          ] },
          { title: 'Petunjuk Transfer KlikBCA (internet banking)', steps: [
            'Login di ibank.klikbca.com',
            'Pilih Transfer Dana > Transfer ke Rekening BCA',
            'Masukkan rekening tujuan {rek} dan nominal {nominal}',
            'Masukkan respons KeyBCA, lalu konfirmasi',
          ] },
        ],
      },
      mandiri: {
        name: 'Mandiri', number: '1710018856727', holder: 'Dapur Sambal Kala',
        methods: [
          { title: "Petunjuk Transfer Livin' by Mandiri", steps: [
            "Login ke aplikasi Livin' by Mandiri",
            'Pilih Transfer > Ke Rekening Mandiri',
            'Masukkan nomor rekening {rek}',
            'Masukkan nominal {nominal}',
            'Periksa nama penerima, lalu Konfirmasi',
            'Masukkan PIN',
          ] },
          { title: 'Petunjuk Transfer ATM Mandiri', steps: [
            'Masukkan kartu dan PIN',
            'Pilih Transaksi Lainnya > Transfer > Ke Rekening Mandiri',
            'Masukkan nomor rekening {rek} dan nominal {nominal}',
            'Periksa data, lalu pilih Ya',
            'Ambil struk',
          ] },
          { title: "Petunjuk Transfer Internet Banking Mandiri (Livin' web / Mandiri Online)", steps: [
            'Login ke internet banking Mandiri',
            'Pilih Transfer > Ke Rekening Mandiri',
            'Masukkan rekening tujuan {rek} dan nominal {nominal}',
            'Konfirmasi dengan token/otorisasi yang diminta',
          ] },
        ],
      },
      bri: {
        name: 'BRI', number: '388001040033539', holder: 'Dapur Sambal Kala',
        methods: [
          { title: 'Petunjuk Transfer BRImo', steps: [
            'Login ke aplikasi BRImo',
            'Pilih Transfer > Tambah Daftar Baru > BRI',
            'Masukkan nomor rekening {rek}',
            'Masukkan nominal {nominal}',
            'Periksa nama penerima, lalu Kirim',
            'Masukkan PIN',
          ] },
          { title: 'Petunjuk Transfer ATM BRI', steps: [
            'Masukkan kartu dan PIN',
            'Pilih Transaksi Lain > Transfer > Ke Rekening BRI',
            'Masukkan nomor rekening {rek} dan nominal {nominal}',
            'Periksa data, lalu Ya',
            'Ambil struk',
          ] },
          { title: 'Petunjuk Transfer Internet Banking BRI (IB BRI)', steps: [
            'Login di ib.bri.co.id',
            'Pilih Transfer > Transfer Antar Rekening BRI',
            'Isi rekening tujuan {rek} dan nominal {nominal}',
            'Konfirmasi dengan mToken/otorisasi',
          ] },
        ],
      },
      bni: {
        name: 'BNI', number: '2901500328370', holder: 'Dapur Sambal Kala',
        methods: [
          { title: 'Petunjuk Transfer BNI Mobile Banking', steps: [
            'Login ke aplikasi BNI Mobile Banking',
            'Pilih Transfer > Antar Rekening BNI',
            'Masukkan nomor rekening {rek}',
            'Masukkan nominal {nominal}',
            'Periksa nama penerima, lalu Lanjut',
            'Masukkan password transaksi',
          ] },
          { title: 'Petunjuk Transfer ATM BNI', steps: [
            'Masukkan kartu dan PIN',
            'Pilih Menu Lain > Transfer > Rekening Tabungan > Ke Rekening BNI',
            'Masukkan nomor rekening {rek} dan nominal {nominal}',
            'Periksa data, lalu Ya',
            'Ambil struk',
          ] },
          { title: 'Petunjuk Transfer BNI Internet Banking', steps: [
            'Login di ibank.bni.co.id',
            'Pilih Transfer > Tambah Rekening Favorit (jika belum ada)',
            'Lanjut ke Transfer Antar Rekening BNI, isi nominal {nominal}',
            'Masukkan kode otentikasi (token), lalu konfirmasi',
          ] },
        ],
      },
    },
  },

  links: {
    gofood:     'https://gofood.co.id/',
    grabfood:   'https://food.grab.com/id/id/',
    shopeefood: 'https://shopee.co.id/m/shopeefood',
    instagram:  'https://www.instagram.com/dapursambalkala/',
    tiktok:     'https://www.tiktok.com/@dapursambalkala',
  },
};

// Daftar rekening untuk halaman Menu ("Cara bayar") dibentuk dari data bank di atas.
SITE.payment.transfer = {
  note: SITE.payment.transferNote,
  accounts: ['bca', 'mandiri', 'bni', 'bri'].map(function (k) {
    var b = SITE.payment.banks[k];
    return { bank: b.name, number: b.number, holder: b.holder };
  }),
};

(function () {
  'use strict';

  /* ---------- 1. Link WhatsApp ---------- */
  function setupWhatsAppLinks() {
    document.querySelectorAll('a[href^="https://wa.me/"], a[data-wa]').forEach(function (a) {
      var url = a.getAttribute('href') || 'https://wa.me/';
      var m = url.match(/^https:\/\/wa\.me\/(\d*)(\?.*)?$/);
      var number = (m && m[1]) || SITE.waNumber;
      var query = (m && m[2]) || '';
      if (!/[?&]text=/.test(query)) {
        query = '?text=' + encodeURIComponent(SITE.waDefaultText);
      }
      a.setAttribute('href', 'https://wa.me/' + number + query);
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
    });
  }

  /* ---------- 1b. Kontak dari konfigurasi ---------- */
  function pretty(wa) {
    var n = String(wa || '').replace(/^62/, '0');
    return n.replace(/^(\d{4})(\d{4})(\d+)$/, '$1-$2-$3');
  }
  function setupContactData() {
    document.querySelectorAll('[data-wa-to]').forEach(function (a) {
      var number = a.getAttribute('data-wa-to') === 'kerjasama' ? SITE.waPartnership : SITE.waNumber;
      var text = a.getAttribute('data-wa-text') || SITE.waDefaultText;
      a.setAttribute('href', 'https://wa.me/' + number + '?text=' + encodeURIComponent(text));
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
    });
    document.querySelectorAll('[data-site]').forEach(function (el) {
      var key = el.getAttribute('data-site');
      var map = { waKasir: pretty(SITE.waNumber), waKerjasama: pretty(SITE.waPartnership) };
      var val = (key in map) ? map[key] : SITE[key];
      if (val) el.textContent = val;
    });
  }

  /* ---------- 2. Link sosial & platform pesan online ---------- */
  function setupSocialLinks() {
    document.querySelectorAll('a[data-link]').forEach(function (a) {
      var url = SITE.links[a.getAttribute('data-link')];
      if (!url) return;
      a.setAttribute('href', url);
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
    });
  }

  /* ---------- 3. Tandai menu navigasi yang aktif ---------- */
  function highlightActiveNav() {
    var current = location.pathname.split('/').pop() || 'index.html';
    var activeClasses = ['text-primary', 'font-body-md-bold', 'text-body-md-bold'];
    document.querySelectorAll('header nav a[href]').forEach(function (a) {
      var target = a.getAttribute('href').split('#')[0];
      if (target === current) {
        a.classList.remove('text-on-surface-variant');
        activeClasses.forEach(function (c) { a.classList.add(c); });
        a.setAttribute('aria-current', 'page');
      }
    });
  }

  /* ---------- 4. Navigasi mobile (hamburger) ---------- */
  function setupMobileNav() {
    var nav = document.querySelector('header nav');
    var header = document.querySelector('header');
    if (!nav || !header) return;
    var right = header.querySelector('nav + div');
    if (!right) return;

    var cta = right.querySelector('a');
    var avatar = right.lastElementChild;
    if (cta) cta.classList.add('hidden', 'sm:inline-flex');
    if (avatar && avatar !== cta) avatar.classList.add('hidden', 'md:flex');

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'mobile-nav-toggle';
    btn.className = 'lg:hidden w-10 h-10 rounded-full inline-flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors';
    btn.setAttribute('aria-label', 'Buka menu navigasi');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'mobile-nav');
    btn.innerHTML = '<span class="material-symbols-outlined">menu</span>';
    right.appendChild(btn);

    var panel = document.createElement('div');
    panel.id = 'mobile-nav';
    panel.className = 'lg:hidden';
    panel.hidden = true;

    var inner = document.createElement('div');
    inner.className = 'px-margin py-space-md flex flex-col gap-space-xs';
    nav.querySelectorAll('a').forEach(function (a) {
      var link = a.cloneNode(true);
      link.className = 'py-3 px-4 rounded-lg font-body-md text-body-md hover:bg-surface-container-low transition-colors ' +
        (a.getAttribute('aria-current') ? 'text-primary font-body-md-bold text-body-md-bold bg-surface-container-low' : 'text-on-surface');
      inner.appendChild(link);
    });
    if (cta) {
      var ctaClone = cta.cloneNode(true);
      ctaClone.className = 'sm:hidden mt-space-xs h-[52px] rounded-full bg-primary-container text-on-primary font-button-text text-button-text inline-flex items-center justify-center hover:bg-primary';
      inner.appendChild(ctaClone);
    }
    panel.appendChild(inner);
    header.appendChild(panel);

    function setOpen(open) {
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.firstChild.textContent = open ? 'close' : 'menu';
    }
    btn.addEventListener('click', function () { setOpen(panel.hidden); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (e) { if (e.matches) setOpen(false); });
  }

  /* ==========================================================
     KERANJANG / CHECKOUT / PEMBAYARAN — disimpan di localStorage
     ========================================================== */
  var LEVELS = {
    0: 'Tanpa Cabai', 1: 'Ringan', 2: 'Sedang',
    3: 'Pedas Nampol', 4: 'Sangat Pedas', 5: 'Tantangan Kala',
  };
  var KEY = 'kala_cart_v1';
  var NOTE_KEY = 'kala_cart_note_v1';
  var SERVICE_KEY = 'kala_cart_service_v1';
  var DELIVERY_KEY = 'kala_cart_delivery_v1';
  var ADDRESS_KEY = 'kala_cart_address_v1';
  var TABLE_KEY = 'kala_cart_table_v1';
  var PAY_KEY = 'kala_cart_pay_v1';
  var ORDER_KEY = 'kala_order_v1';
  var PAY_ORDER = ['qris', 'bca', 'mandiri', 'bri', 'bni'];
  var PAYMENTS = { qris: 'QRIS', bca: 'Transfer BCA', mandiri: 'Transfer Mandiri', bri: 'Transfer BRI', bni: 'Transfer BNI' };
  var SERVICES = { dinein: 'Makan di tempat (dine-in)', takeaway: 'Bawa pulang (takeaway)' };

  var items = [];
  var order = null;            // pesanan yang menunggu pembayaran
  var view = 'cart';           // 'cart' | 'checkout' | 'pay'
  var errors = {};             // error validasi checkout
  var timer = null;
  var drawer, overlay, titleEl, backEl, bodyEl, footEl, badgeEl, toastEl, toastTimer, confirmEl, confirmLastFocus;

  function rupiah(n) { return 'Rp' + Number(n || 0).toLocaleString('id-ID'); }
  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  /* ----- penyimpanan ----- */
  function load() {
    try { items = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { items = []; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { /* mode privat: abaikan */ }
  }
  function loadOrder() {
    try { order = JSON.parse(localStorage.getItem(ORDER_KEY)) || null; } catch (e) { order = null; }
  }
  function saveOrder() {
    try { if (order) localStorage.setItem(ORDER_KEY, JSON.stringify(order)); else localStorage.removeItem(ORDER_KEY); } catch (e) {}
  }
  function getNote() { try { return localStorage.getItem(NOTE_KEY) || ''; } catch (e) { return ''; } }
  function setNote(v) { try { localStorage.setItem(NOTE_KEY, v); } catch (e) {} }
  function getService() { try { var v = localStorage.getItem(SERVICE_KEY); return SERVICES[v] ? v : ''; } catch (e) { return ''; } }
  function setService(v) { try { if (v) localStorage.setItem(SERVICE_KEY, v); else localStorage.removeItem(SERVICE_KEY); } catch (e) {} }
  function deliveryList() { return (window.SITE && SITE.delivery) || []; }
  function getDeliveryId() {
    try { var v = localStorage.getItem(DELIVERY_KEY); return deliveryList().some(function (d) { return d.id === v; }) ? v : ''; } catch (e) { return ''; }
  }
  function setDeliveryId(v) { try { if (v) localStorage.setItem(DELIVERY_KEY, v); else localStorage.removeItem(DELIVERY_KEY); } catch (e) {} }
  function getPayment() { try { var v = localStorage.getItem(PAY_KEY); return PAYMENTS[v] ? v : ''; } catch (e) { return ''; } }
  function setPayment(v) { try { if (v) localStorage.setItem(PAY_KEY, v); else localStorage.removeItem(PAY_KEY); } catch (e) {} }
  function getTable() { try { return localStorage.getItem(TABLE_KEY) || ''; } catch (e) { return ''; } }
  function setTable(v) { try { localStorage.setItem(TABLE_KEY, v); } catch (e) {} }
  function getAddress() { try { return localStorage.getItem(ADDRESS_KEY) || ''; } catch (e) { return ''; } }
  function setAddress(v) { try { localStorage.setItem(ADDRESS_KEY, v); } catch (e) {} }

  function currentDelivery() {
    if (getService() !== 'takeaway') return null;
    var id = getDeliveryId();
    return deliveryList().filter(function (d) { return d.id === id; })[0] || null;
  }
  function shippingFee() { var d = currentDelivery(); return d ? d.fee : 0; }

  function findIdx(name, level) {
    for (var i = 0; i < items.length; i++) {
      if (items[i].name === name && items[i].level === level) return i;
    }
    return -1;
  }
  function isChecked(it) { return it.checked !== false; }
  function selectedItems() { return items.filter(isChecked); }
  function selectedCount() { return selectedItems().reduce(function (n, it) { return n + it.qty; }, 0); }
  function selectedTotal() { return selectedItems().reduce(function (n, it) { return n + it.qty * it.price; }, 0); }

  var Cart = {
    selectedLevel: 3,

    add: function (item) {
      var level = (item.level === undefined || item.level === null) ? null : Number(item.level);
      var price = Number(item.price) || 0;
      var idx = findIdx(item.name, level);
      if (idx >= 0) items[idx].qty += 1;
      else items.push({ name: item.name, price: price, qty: 1, level: level, checked: true });
      save(); render();
      showToast(item.name + ' ditambahkan ke keranjang', true);
    },
    setQty: function (idx, qty) {
      if (!items[idx]) return;
      if (qty <= 0) items.splice(idx, 1); else items[idx].qty = Math.min(qty, 99);
      save(); render();
    },
    setLevel: function (idx, level) {
      if (!items[idx]) return;
      var target = findIdx(items[idx].name, level);
      if (target >= 0 && target !== idx) {
        items[target].qty += items[idx].qty;
        items.splice(idx, 1);
      } else {
        items[idx].level = level;
      }
      save(); render();
    },
    clear: function () { items = []; save(); render(); },
    count: function () { return items.reduce(function (n, it) { return n + it.qty; }, 0); },
    total: function () { return items.reduce(function (n, it) { return n + it.qty * it.price; }, 0); },
    selectedTotal: selectedTotal,
    shipping: function () { return shippingFee(); },
    grandTotal: function () { return selectedTotal() + shippingFee(); },

    // Tombol "Pesan Sekarang" dll.: buka keranjang untuk memilih menu & checkout
    checkout: function () {
      if (!items.length && !order) return;
      Cart.open();
    },
    open: function () {
      if (!drawer) return;
      loadOrder();
      view = 'cart'; errors = {};
      render();
      drawer.classList.add('is-open');
      overlay.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    },
    close: function () {
      if (!drawer) return;
      stopTimer();
      drawer.classList.remove('is-open');
      overlay.classList.remove('is-open');
      document.body.style.overflow = '';
    },
  };
  window.Cart = Cart;

  function showToast(msg, withLink) {
    if (!toastEl) return;
    toastEl.querySelector('[data-toast-text]').textContent = msg;
    toastEl.querySelector('[data-toast-link]').classList.toggle('hidden', !withLink);
    toastEl.classList.add('is-open');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-open');
    }, 2600);
  }
  Cart.toast = showToast;

  /* ==========================================================
     QRIS DINAMIS
     Static QRIS (tag 010211) -> dinamis (010212) + tag 54 (nominal) + CRC16 baru
     ========================================================== */
  function crc16(str) {
    var crc = 0xFFFF;
    for (var i = 0; i < str.length; i++) {
      crc ^= str.charCodeAt(i) << 8;
      for (var j = 0; j < 8; j++) {
        crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
        crc &= 0xFFFF;
      }
    }
    var hex = crc.toString(16).toUpperCase();
    while (hex.length < 4) hex = '0' + hex;
    return hex;
  }
  function dynamicQris(amount) {
    var base = String(SITE.payment.qrisStatic || '').trim();
    if (!base) return '';
    base = base.slice(0, -8);                                   // buang "6304XXXX" (CRC lama)
    base = base.replace('010211', '010212');                    // statis -> dinamis
    var amt = String(Math.round(Number(amount) || 0));
    var tag54 = '54' + (amt.length < 10 ? '0' : '') + amt.length + amt;
    var pos = base.indexOf('5802ID');                           // tag 54 harus sebelum kode negara (58)
    if (pos < 0) return '';
    base = base.slice(0, pos) + tag54 + base.slice(pos);
    base += '6304';
    return base + crc16(base);
  }
  window.KalaQris = { dynamic: dynamicQris };

  // Pembuat gambar QR dimuat sekali saja dari CDN (qrcode-generator)
  function loadQrLib(cb) {
    if (window.qrcode) return cb(true);
    var s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
    s.onload = function () { cb(!!window.qrcode); };
    s.onerror = function () { cb(false); };
    document.head.appendChild(s);
  }
  function drawQr(el, text) {
    loadQrLib(function (ok) {
      if (!ok || !text) {
        el.innerHTML = '<img class="pay-qr" src="' + esc(SITE.payment.qrisImage) + '" alt="QRIS statis" width="220" height="250">' +
          '<p class="mt-2 font-body-sm text-body-sm text-error">QR dinamis gagal dimuat. Ini QRIS statis, masukkan nominal secara manual.</p>';
        return;
      }
      var qr = window.qrcode(0, 'M');
      qr.addData(text);
      qr.make();
      el.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
      var svg = el.querySelector('svg');
      if (svg) { svg.style.width = '100%'; svg.style.height = 'auto'; svg.style.display = 'block'; }
    });
  }

  /* ---------- Rincian pembayaran statis (halaman Menu) ---------- */
  function hookQr(root) {
    root.querySelectorAll('img.pay-qr').forEach(function (img) {
      img.addEventListener('error', function () {
        if (img.getAttribute('data-fb') === '1') return;
        img.setAttribute('data-fb', '1');
        img.src = SITE.payment.qrisPlaceholder;
      });
    });
  }
  function payQris() {
    var p = SITE.payment;
    return '<div class="flex flex-col gap-2 text-center">' +
      '<img class="pay-qr" src="' + esc(p.qrisImage) + '" alt="Kode QRIS Dapur Sambal Kala" width="220" height="250">' +
      '<p class="font-body-md-bold text-body-md-bold text-on-surface">' + esc(p.qrisName) + '</p>' +
      '<p class="font-body-sm text-body-sm text-on-surface-variant">Scan dengan m-banking atau e-wallet apa pun: GoPay, OVO, DANA, ShopeePay, LinkAja.</p>' +
      '<p class="font-body-sm text-body-sm text-on-surface-variant">Setelah bayar, kirim bukti pembayaran lewat WhatsApp.</p></div>';
  }
  function payTransfer() {
    var t = SITE.payment.transfer;
    return '<div class="flex flex-col gap-3">' +
      '<p class="font-body-sm text-body-sm text-on-surface-variant">' + esc(t.note) + '</p>' +
      t.accounts.map(function (a) {
        return '<div class="rounded-xl bg-surface-container-lowest border border-outline-variant p-3 flex items-center justify-between gap-3">' +
          '<div class="min-w-0"><p class="font-body-md-bold text-body-md-bold text-on-surface">' + esc(a.bank) + '</p>' +
          '<p class="pay-account">' + esc(a.number) + '</p>' +
          '<p class="font-body-sm text-body-sm text-on-surface-variant">a.n. ' + esc(a.holder) + '</p></div>' +
          '<button type="button" class="pay-copy shrink-0" data-copy="' + esc(a.number.replace(/\s/g, '')) + '" aria-label="Salin nomor rekening ' + esc(a.bank) + '">' +
          '<span class="material-symbols-outlined text-[18px]">content_copy</span>Salin</button></div>';
      }).join('') +
      '<p class="font-body-sm text-body-sm text-on-surface-variant">Setelah transfer, kirim bukti transfer lewat WhatsApp.</p></div>';
  }
  function payCash() {
    return '<p class="font-body-sm text-body-sm text-on-surface-variant">' + esc(SITE.payment.cashNote) + '</p>';
  }
  window.KalaPay = { hook: hookQr };

  function setupPaymentInfo() {
    document.querySelectorAll('[data-payment-info]').forEach(function (el) {
      var card = function (icon, title, body) {
        return '<div class="bg-surface-container-lowest rounded-xl p-space-lg ring-outline flex flex-col gap-space-sm">' +
          '<div class="flex items-center gap-space-xs"><span class="material-symbols-outlined text-primary text-[24px]">' + icon + '</span>' +
          '<h3 class="font-headline-sm text-headline-sm text-on-surface">' + title + '</h3></div>' + body + '</div>';
      };
      el.innerHTML = card('qr_code_2', 'QRIS', payQris()) + card('account_balance', 'Transfer semua bank', payTransfer()) + card('storefront', 'Bayar di kasir', payCash());
      hookQr(el);
    });
  }

  /* ==========================================================
     HITUNG MUNDUR
     ========================================================== */
  function fmtLeft(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), d = s % 60;
    return (h ? h + ' jam ' : '') + m + ' menit ' + d + ' detik';
  }
  function fmtDue(ts) {
    var d = new Date(ts);
    var tgl = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    return tgl + ', ' + pad2(d.getHours()) + '.' + pad2(d.getMinutes());
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function tick() {
    if (!order || view !== 'pay') return stopTimer();
    var left = order.expiresAt - Date.now();
    if (left <= 0) { stopTimer(); render(); return; }
    var el = drawer.querySelector('[data-countdown]');
    if (el) el.textContent = fmtLeft(left);
  }
  function startTimer() { stopTimer(); timer = setInterval(tick, 1000); tick(); }

  /* ==========================================================
     PESANAN
     ========================================================== */
  function validateCheckout() {
    errors = {};
    var svc = getService();
    if (!svc) errors.service = true;
    if (svc === 'dinein' && !getTable().trim()) errors.table = true;
    if (svc === 'takeaway') {
      var d = currentDelivery();
      if (!d) errors.delivery = true;
      else if (!d.pickup && getAddress().trim().length < 8) errors.address = true;
    }
    if (!getPayment()) errors.pay = true;
    return Object.keys(errors).length === 0;
  }

  function createOrder() {
    var sel = selectedItems();
    if (!sel.length) return;
    var d = currentDelivery();
    var subtotal = selectedTotal();
    var ship = shippingFee();
    order = {
      id: 'KALA-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
      createdAt: Date.now(),
      expiresAt: Date.now() + (SITE.paymentExpiryMinutes || 60) * 60000,
      items: sel.map(function (it) { return { name: it.name, price: it.price, qty: it.qty, level: it.level }; }),
      service: getService(),
      table: getTable().trim(),
      delivery: d ? { label: d.label, fee: d.fee, pickup: !!d.pickup } : null,
      address: getAddress().trim(),
      note: getNote().trim(),
      method: getPayment(),
      subtotal: subtotal,
      shipping: ship,
      total: subtotal + ship,
    };
    saveOrder();
    items = items.filter(function (it) { return !isChecked(it); }); // menu yang dipesan keluar dari keranjang
    save();
    setNote('');
    view = 'pay'; errors = {};
    render();
  }

  function restoreOrderToCart() {
    if (!order) return;
    order.items.forEach(function (o) {
      var idx = findIdx(o.name, o.level);
      if (idx >= 0) { items[idx].qty = Math.min(99, items[idx].qty + o.qty); items[idx].checked = true; }
      else items.push({ name: o.name, price: o.price, qty: o.qty, level: o.level, checked: true });
    });
    save();
    order = null; saveOrder();
  }

  function orderMessage() {
    var o = order;
    var lines = ['Halo Dapur Sambal Kala, saya sudah membayar pesanan ini:', '', 'No. pesanan: *' + o.id + '*', ''];
    o.items.forEach(function (it, i) {
      lines.push((i + 1) + '. *' + it.name + '*');
      lines.push('    ' + it.qty + ' x ' + rupiah(it.price) + ' = ' + rupiah(it.qty * it.price));
      if (it.level !== null && it.level !== undefined) lines.push('    Level pedas: ' + it.level + ' (' + LEVELS[it.level] + ')');
    });
    lines.push('', 'Subtotal menu: ' + rupiah(o.subtotal));
    lines.push('*Jenis pesanan: ' + SERVICES[o.service] + '*');
    if (o.service === 'dinein') lines.push('*Nomor meja: ' + o.table + '*');
    if (o.delivery) {
      lines.push('*Pengambilan: ' + o.delivery.label + '*');
      if (!o.delivery.pickup) {
        lines.push('Estimasi ongkir: ' + rupiah(o.delivery.fee) + ' (dikonfirmasi kasir)');
        lines.push('Alamat pengantaran: ' + o.address);
      }
    }
    lines.push('*Total dibayar: ' + rupiah(o.total) + '*');
    lines.push('*Pembayaran: ' + PAYMENTS[o.method] + '*');
    lines.push('Bukti pembayaran saya kirim di chat ini.');
    if (o.note) lines.push('', 'Catatan: ' + o.note);
    lines.push('', 'Terima kasih!');
    return lines.join('\n');
  }

  /* ==========================================================
     RENDER
     ========================================================== */
  var lastView = '';

  function render() {
    if (!badgeEl) return;
    var n = Cart.count();
    badgeEl.textContent = n > 99 ? '99+' : n;
    badgeEl.classList.toggle('hidden', n === 0);
    if (!drawer) return;

    if (view === 'pay' && !order) view = 'cart';
    if (view === 'checkout' && !selectedItems().length) view = 'cart';

    var keepScroll = (lastView === view) ? bodyEl.scrollTop : 0;
    if (view !== 'pay') stopTimer();
    backEl.classList.toggle('hidden', view === 'cart');

    if (view === 'cart') renderCart();
    else if (view === 'checkout') renderCheckout();
    else renderPay();

    lastView = view;
    bodyEl.scrollTop = keepScroll;

    if (view === 'checkout') {
      var firstErr = bodyEl.querySelector('[data-err]:not(.hidden)');
      if (firstErr) firstErr.scrollIntoView({ block: 'center' });
    }
  }

  /* ----- 1. KERANJANG ----- */
  function renderCart() {
    titleEl.textContent = 'Keranjang Pesanan';
    var html = '';

    if (order) {
      var expired = Date.now() >= order.expiresAt;
      html += '<div class="mb-space-md rounded-xl border border-primary p-space-md flex items-center justify-between gap-space-sm">' +
        '<div class="min-w-0"><p class="font-body-md-bold text-body-md-bold text-on-surface">' + (expired ? 'Waktu pembayaran habis' : 'Menunggu pembayaran') + '</p>' +
        '<p class="font-body-sm text-body-sm text-on-surface-variant">' + esc(order.id) + ' &middot; ' + rupiah(order.total) + '</p></div>' +
        '<button type="button" data-action="viewOrder" class="h-9 px-4 shrink-0 rounded-full bg-primary-container text-on-primary font-body-sm-bold text-body-sm-bold hover:bg-primary">Lihat</button></div>';
    }

    if (!items.length) {
      html += '<div class="text-center py-space-xl text-on-surface-variant">' +
        '<span class="material-symbols-outlined text-[48px] text-outline-variant">shopping_basket</span>' +
        '<p class="mt-2 font-body-md text-body-md">Keranjangmu masih kosong.</p>' +
        '<a href="menu.html" class="mt-space-md inline-flex h-11 px-6 rounded-full bg-primary-container text-on-primary font-button-text text-button-text items-center hover:bg-primary">Lihat Menu</a></div>';
      bodyEl.innerHTML = html;
      footEl.classList.add('hidden');
      footEl.innerHTML = '';
      return;
    }

    var allChecked = items.every(isChecked);
    html += '<label class="mb-space-sm flex items-center gap-space-sm cursor-pointer">' +
      '<input type="checkbox" data-action="checkall" class="w-5 h-5 accent-primary"' + (allChecked ? ' checked' : '') + '>' +
      '<span class="font-body-md-bold text-body-md-bold text-on-surface">Pilih semua (' + items.length + ' menu)</span></label>';

    html += '<ul class="flex flex-col gap-space-sm">' + items.map(function (it, i) {
      var levelSelect = '';
      if (it.level !== null && it.level !== undefined) {
        levelSelect = '<select data-action="level" data-idx="' + i + '" class="mt-2 h-9 w-full rounded-lg border border-outline-variant bg-surface-container-lowest px-2 font-body-sm text-body-sm text-on-surface">' +
          Object.keys(LEVELS).map(function (l) {
            return '<option value="' + l + '"' + (Number(l) === it.level ? ' selected' : '') + '>Level ' + l + ' - ' + LEVELS[l] + '</option>';
          }).join('') + '</select>';
      }
      return '<li class="rounded-xl bg-surface-container-lowest p-space-md ring-outline">' +
        '<div class="flex items-start gap-space-sm">' +
          '<input type="checkbox" data-action="check" data-idx="' + i + '" aria-label="Pilih ' + esc(it.name) + '" class="mt-1 w-5 h-5 shrink-0 accent-primary"' + (isChecked(it) ? ' checked' : '') + '>' +
          '<div class="flex-1 min-w-0"><p class="font-body-md-bold text-body-md-bold text-on-surface">' + esc(it.name) + '</p>' +
          '<p class="font-body-sm text-body-sm text-on-surface-variant">' + rupiah(it.price) + '</p>' + levelSelect + '</div>' +
          '<button type="button" data-action="remove" data-idx="' + i + '" aria-label="Hapus ' + esc(it.name) + '" class="w-8 h-8 shrink-0 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high">' +
          '<span class="material-symbols-outlined text-[20px]">delete</span></button>' +
        '</div>' +
        '<div class="mt-3 flex items-center justify-between">' + stepper(i, 'dec') +
          '<span class="font-body-md-bold text-body-md-bold text-on-surface">' + rupiah(it.qty * it.price) + '</span></div></li>';
    }).join('') + '</ul>';

    bodyEl.innerHTML = html;

    var cnt = selectedCount();
    footEl.classList.remove('hidden');
    footEl.innerHTML =
      '<div class="flex items-center justify-between"><div><p class="font-body-md-bold text-body-md-bold text-on-surface">Total</p>' +
        '<p class="font-body-sm text-body-sm text-on-surface-variant">' + cnt + ' item dipilih</p></div>' +
        '<span class="font-price-lg text-price-lg text-on-surface">' + rupiah(selectedTotal()) + '</span></div>' +
      '<button type="button" data-action="goCheckout"' + (cnt ? '' : ' disabled') + ' class="h-[52px] w-full rounded-full bg-primary-container text-on-primary font-button-text text-button-text hover:bg-primary transition-colors disabled:opacity-40 disabled:cursor-not-allowed">Checkout' + (cnt ? ' (' + cnt + ')' : '') + '</button>';
  }

  function stepper(i, decAction) {
    var it = items[i];
    return '<div class="inline-flex items-center gap-1 rounded-full bg-surface-container-high p-1">' +
      '<button type="button" data-action="' + decAction + '" data-idx="' + i + '" aria-label="Kurangi" class="w-8 h-8 rounded-full inline-flex items-center justify-center hover:bg-surface-container-highest"><span class="material-symbols-outlined text-[18px]">remove</span></button>' +
      '<span class="w-8 text-center font-body-md-bold text-body-md-bold">' + it.qty + '</span>' +
      '<button type="button" data-action="inc" data-idx="' + i + '" aria-label="Tambah" class="w-8 h-8 rounded-full inline-flex items-center justify-center hover:bg-surface-container-highest"><span class="material-symbols-outlined text-[18px]">add</span></button></div>';
  }

  /* ----- 2. CHECKOUT ----- */
  function errP(key, text) {
    return '<p data-err="' + key + '" role="alert" class="' + (errors[key] ? '' : 'hidden ') + 'mt-space-xs font-body-sm text-body-sm text-error">' + text + '</p>';
  }

  function renderCheckout() {
    titleEl.textContent = 'Checkout';
    var svc = getService();
    var take = svc === 'takeaway';
    var dsel = currentDelivery();
    var pay = getPayment();
    var html = '';

    // Daftar menu yang dibeli (qty masih bisa diubah)
    html += '<h3 class="font-body-md-bold text-body-md-bold text-on-surface mb-space-xs">Pesanan kamu</h3><ul class="flex flex-col gap-space-sm">';
    items.forEach(function (it, i) {
      if (!isChecked(it)) return;
      html += '<li class="rounded-xl bg-surface-container-lowest p-space-md ring-outline">' +
        '<p class="font-body-md-bold text-body-md-bold text-on-surface">' + esc(it.name) + '</p>' +
        '<p class="font-body-sm text-body-sm text-on-surface-variant">' + rupiah(it.price) +
          (it.level !== null && it.level !== undefined ? ' &middot; Level ' + it.level + ' (' + LEVELS[it.level] + ')' : '') + '</p>' +
        '<div class="mt-3 flex items-center justify-between">' + stepper(i, 'cdec') +
          '<span class="font-body-md-bold text-body-md-bold text-on-surface">' + rupiah(it.qty * it.price) + '</span></div></li>';
    });
    html += '</ul>';

    // Jenis pesanan
    html += '<fieldset class="service-group border-0 p-0 m-0 mt-space-md' + (errors.service ? ' is-invalid' : '') + '">' +
      '<legend class="font-body-md-bold text-body-md-bold text-on-surface mb-space-xs">Pesanan ini untuk</legend>' +
      '<div class="grid grid-cols-2 gap-space-sm">' +
        '<label class="service-option"><input type="radio" name="cart-service" value="dinein"' + (svc === 'dinein' ? ' checked' : '') + '><span class="opt"><span class="material-symbols-outlined text-[20px]">restaurant</span>Makan di tempat</span></label>' +
        '<label class="service-option"><input type="radio" name="cart-service" value="takeaway"' + (take ? ' checked' : '') + '><span class="opt"><span class="material-symbols-outlined text-[20px]">takeout_dining</span>Bawa pulang</span></label>' +
      '</div>' + errP('service', 'Pilih dulu: makan di tempat atau bawa pulang.') + '</fieldset>';

    if (svc === 'dinein') {
      html += '<div class="mt-space-md flex flex-col gap-1">' +
        '<label class="font-body-md-bold text-body-md-bold text-on-surface" for="cart-table">Nomor meja</label>' +
        '<input id="cart-table" type="text" inputmode="numeric" maxlength="10" autocomplete="off" placeholder="Mis. 7" value="' + esc(getTable()) + '" class="w-full h-11 rounded-lg border ' + (errors.table ? 'border-error' : 'border-outline-variant') + ' bg-surface px-3 font-body-md text-body-md focus:outline-none focus:border-primary">' +
        '<p class="font-body-sm text-body-sm text-on-surface-variant">Nomor ada di meja kamu, supaya pesanan diantar ke meja yang pas.</p>' +
        errP('table', 'Isi nomor mejanya dulu.') + '</div>';
    }

    if (take) {
      html += '<fieldset class="service-group border-0 p-0 m-0 mt-space-md' + (errors.delivery ? ' is-invalid' : '') + '">' +
        '<legend class="font-body-md-bold text-body-md-bold text-on-surface mb-space-xs">Pengambilan &amp; ongkir</legend>' +
        '<div class="flex flex-col gap-space-xs">' +
        deliveryList().map(function (d) {
          return '<label class="delivery-option"><input type="radio" name="cart-delivery" value="' + d.id + '"' + (dsel && dsel.id === d.id ? ' checked' : '') + '><span class="dopt">' +
            '<span class="flex flex-col min-w-0"><span class="font-body-md-bold text-body-md-bold">' + esc(d.label) + '</span><span class="font-body-sm text-body-sm opacity-80">' + esc(d.note) + '</span></span>' +
            '<span class="font-body-md-bold text-body-md-bold shrink-0">' + (d.fee ? rupiah(d.fee) : 'Gratis') + '</span></span></label>';
        }).join('') + '</div>' + errP('delivery', 'Pilih cara pengambilan dulu.') + '</fieldset>';

      if (dsel && !dsel.pickup) {
        html += '<div class="mt-space-md flex flex-col gap-1">' +
          '<label class="font-label-tag text-label-tag text-on-surface-variant" for="cart-address">Alamat pengantaran</label>' +
          '<textarea id="cart-address" rows="2" placeholder="Nama jalan, nomor, patokan..." class="w-full rounded-lg border ' + (errors.address ? 'border-error' : 'border-outline-variant') + ' bg-surface px-3 py-2 font-body-sm text-body-sm focus:outline-none focus:border-primary">' + esc(getAddress()) + '</textarea>' +
          errP('address', 'Isi alamat pengantaran dulu.') + '</div>';
      }
    }

    // Pembayaran: QRIS, BCA, Mandiri, BRI, BNI
    html += '<fieldset class="service-group border-0 p-0 m-0 mt-space-md' + (errors.pay ? ' is-invalid' : '') + '">' +
      '<legend class="font-body-md-bold text-body-md-bold text-on-surface mb-space-xs">Metode pembayaran</legend>' +
      '<div class="flex flex-col gap-space-xs">' +
      PAY_ORDER.map(function (k) {
        var icon = k === 'qris' ? 'qr_code_2' : 'account_balance';
        var title = k === 'qris' ? 'QRIS' : 'Transfer ' + SITE.payment.banks[k].name;
        var sub = k === 'qris' ? 'Semua bank &amp; e-wallet, nominal otomatis' : 'm-banking, ATM, atau internet banking';
        return '<label class="pay-option"><input type="radio" name="cart-pay" value="' + k + '"' + (pay === k ? ' checked' : '') + '><span class="popt">' +
          '<span class="material-symbols-outlined text-[22px]">' + icon + '</span><span class="flex flex-col"><span class="font-body-md-bold text-body-md-bold">' + title + '</span>' +
          '<span class="font-body-sm text-body-sm opacity-80">' + sub + '</span></span></span></label>';
      }).join('') + '</div>' + errP('pay', 'Pilih metode pembayaran dulu.') + '</fieldset>';

    // Catatan + rincian
    html += '<div class="mt-space-md flex flex-col gap-1">' +
      '<label class="font-body-md-bold text-body-md-bold text-on-surface" for="cart-note">Catatan (opsional)</label>' +
      '<textarea id="cart-note" rows="3" placeholder="Mis. sambal dipisah, tanpa bawang, level pedas beda tiap menu..." class="cart-note w-full rounded-lg border border-outline-variant bg-surface font-body-md text-body-md focus:outline-none focus:border-primary">' + esc(getNote()) + '</textarea></div>';

    html += '<div class="mt-space-md flex flex-col gap-space-xs">' +
      '<div class="flex items-center justify-between"><span class="font-body-sm text-body-sm text-on-surface-variant">Subtotal menu</span><span class="font-body-md text-body-md text-on-surface">' + rupiah(selectedTotal()) + '</span></div>' +
      (take ? '<div class="flex items-center justify-between"><span class="font-body-sm text-body-sm text-on-surface-variant">Ongkir (estimasi)</span><span class="font-body-md text-body-md text-on-surface">' + (dsel ? (dsel.fee ? rupiah(dsel.fee) : 'Gratis') : 'Pilih dulu') + '</span></div>' : '') +
      '</div>';

    bodyEl.innerHTML = html;

    footEl.classList.remove('hidden');
    footEl.innerHTML =
      '<div class="flex items-center justify-between"><span class="font-body-md-bold text-body-md-bold text-on-surface">Total pembayaran</span>' +
        '<span class="font-price-lg text-price-lg text-on-surface">' + rupiah(Cart.grandTotal()) + '</span></div>' +
      '<button type="button" data-action="createOrder" class="h-[52px] w-full rounded-full bg-primary-container text-on-primary font-button-text text-button-text hover:bg-primary transition-colors">Buat Pesanan</button>';
  }

  /* ----- 3. HALAMAN PEMBAYARAN ----- */
  function renderPay() {
    titleEl.textContent = 'Pembayaran';
    var o = order;
    var expired = Date.now() >= o.expiresAt;
    var isQris = o.method === 'qris';
    var bank = isQris ? null : SITE.payment.banks[o.method];
    var html = '';

    html += '<div class="flex items-center justify-between py-space-sm border-b border-outline-variant/40">' +
      '<span class="font-body-md text-body-md text-on-surface">Total Pembayaran</span>' +
      '<span class="font-price-lg text-price-lg text-primary">' + rupiah(o.total) + '</span></div>';

    html += '<div class="flex items-start justify-between gap-space-sm py-space-sm border-b border-outline-variant/40">' +
      '<span class="font-body-md text-body-md text-on-surface">Bayar Dalam</span><div class="text-right">' +
      (expired
        ? '<p class="font-body-md-bold text-body-md-bold text-error">Waktu habis</p>'
        : '<p data-countdown class="font-body-md-bold text-body-md-bold text-primary">' + fmtLeft(o.expiresAt - Date.now()) + '</p>') +
      '<p class="font-body-sm text-body-sm text-on-surface-variant">Jatuh tempo ' + esc(fmtDue(o.expiresAt)) + '</p></div></div>';

    html += '<p class="py-space-xs font-body-sm text-body-sm text-on-surface-variant">No. pesanan <strong class="text-on-surface">' + esc(o.id) + '</strong></p>';

    if (expired) {
      html += '<div class="mt-space-sm rounded-xl bg-surface-container-high p-space-md font-body-md text-body-md text-on-surface">' +
        'Waktu pembayaran sudah habis. Menu pesananmu bisa dikembalikan ke keranjang untuk dipesan ulang.</div>';
      bodyEl.innerHTML = html;
      footEl.classList.remove('hidden');
      footEl.innerHTML = '<button type="button" data-action="reorder" class="h-[52px] w-full rounded-full bg-primary-container text-on-primary font-button-text text-button-text hover:bg-primary">Pesan ulang</button>';
      return;
    }

    if (isQris) {
      html += '<div class="mt-space-md flex flex-col items-center gap-space-sm text-center">' +
        '<p class="font-body-md-bold text-body-md-bold text-on-surface">QRIS ' + esc(SITE.payment.qrisName) + '</p>' +
        '<div data-qr class="w-full max-w-[260px] rounded-xl bg-white p-3 ring-outline"><p class="font-body-sm text-body-sm text-on-surface-variant">Membuat QR...</p></div>' +
        '<p class="font-body-sm text-body-sm text-on-surface-variant">Nominal otomatis muncul saat di-scan: <strong class="text-on-surface">' + rupiah(o.total) + '</strong></p></div>';
      html += instrList('Petunjuk Pembayaran QRIS', [
        'Buka aplikasi m-banking atau e-wallet (GoPay, OVO, DANA, ShopeePay, LinkAja, dan lainnya)',
        'Pilih menu Scan / Bayar, lalu arahkan kamera ke kode QR di atas',
        'Pastikan nama merchant <strong>Dapur Sambal Kala</strong> dan nominal <strong>' + rupiah(o.total) + '</strong> sudah benar',
        'Konfirmasi dan masukkan PIN',
      ], true);
    } else {
      html += '<div class="mt-space-md flex items-center gap-2"><span class="material-symbols-outlined text-primary">account_balance</span>' +
        '<span class="font-body-md-bold text-body-md-bold text-on-surface">Bank ' + esc(bank.name) + '</span></div>' +
        '<div class="mt-space-xs pl-8">' +
          '<p class="font-body-sm text-body-sm text-on-surface-variant">No. Rekening</p>' +
          '<div class="flex items-center gap-space-sm flex-wrap"><span class="pay-account text-primary">' + esc(bank.number) + '</span>' +
          '<button type="button" class="pay-copy shrink-0" data-copy="' + esc(bank.number) + '" data-copy-label="Nomor rekening disalin"><span class="material-symbols-outlined text-[18px]">content_copy</span>Salin</button></div>' +
          '<p class="font-body-sm text-body-sm text-on-surface-variant">a.n. ' + esc(bank.holder) + '</p>' +
          '<div class="mt-space-xs flex items-center gap-space-sm flex-wrap"><span class="font-body-sm text-body-sm text-on-surface-variant">Nominal:</span>' +
          '<strong class="font-body-md-bold text-body-md-bold text-on-surface">' + rupiah(o.total) + '</strong>' +
          '<button type="button" class="pay-copy shrink-0" data-copy="' + o.total + '" data-copy-label="Nominal disalin"><span class="material-symbols-outlined text-[18px]">content_copy</span>Salin</button></div>' +
        '</div>';
      bank.methods.forEach(function (m, i) {
        var steps = m.steps.map(function (s) {
          return esc(s).replace(/\{rek\}/g, '<strong>' + esc(bank.number) + '</strong>').replace(/\{nominal\}/g, '<strong>' + rupiah(o.total) + '</strong>');
        });
        html += instrList(m.title, steps, i === 0);
      });
    }

    html += '<div class="mt-space-md rounded-xl bg-surface-container-high p-space-md flex gap-space-sm">' +
      '<span class="material-symbols-outlined text-primary">receipt_long</span>' +
      '<p class="font-body-sm text-body-sm text-on-surface">Setelah membayar, <strong>simpan bukti pembayaranmu</strong> (screenshot atau struk), lalu kirim ke WhatsApp kasir lewat tombol di bawah.</p></div>';

    bodyEl.innerHTML = html;

    footEl.classList.remove('hidden');
    footEl.innerHTML =
      '<button type="button" data-action="sendProof" class="btn-wa-wide rounded-full bg-secondary text-on-secondary font-button-text inline-flex items-center justify-center gap-space-sm hover:bg-on-secondary-fixed-variant active:translate-y-px transition-colors"><span class="material-symbols-outlined text-[30px]">chat</span><span>Kirim Bukti Pembayaran via WhatsApp</span></button>' +
      '<div class="flex items-center justify-between">' +
        '<button type="button" data-action="cancelOrder" class="h-10 font-body-sm text-body-sm text-on-surface-variant hover:text-primary">Batalkan pesanan</button>' +
        '<button type="button" data-action="doneOrder" class="h-10 font-body-sm text-body-sm text-on-surface-variant hover:text-primary">Sudah kirim bukti, selesai</button></div>';

    if (isQris) drawQr(bodyEl.querySelector('[data-qr]'), dynamicQris(o.total));
    startTimer();
  }

  // [DIUBAH] name="pay-instr": semua petunjuk satu grup, hanya satu yang bisa terbuka
  function instrList(title, steps, open) {
    return '<details name="pay-instr" class="mt-space-sm border-b border-outline-variant/40"' + (open ? ' open' : '') + '>' +
      '<summary class="cursor-pointer py-space-sm font-body-md-bold text-body-md-bold text-on-surface">' + esc(title) + '</summary>' +
      '<ol class="pb-space-sm pl-5 list-decimal flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface-variant">' +
      steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') +
      '<li><strong class="text-on-surface">Simpan bukti pembayaran</strong>, lalu kirim ke WhatsApp kasir lewat tombol di bawah.</li>' +
      '</ol></details>';
  }

  /* ==========================================================
     [BARU] Dialog konfirmasi batalkan pesanan (tengah layar,
     latar belakang transparan gelap + blur ringan)
     ========================================================== */
  function buildConfirmDialog() {
    confirmEl = document.createElement('div');
    confirmEl.setAttribute('role', 'alertdialog');
    confirmEl.setAttribute('aria-modal', 'true');
    confirmEl.setAttribute('aria-labelledby', 'cancel-confirm-title');
    confirmEl.setAttribute('aria-describedby', 'cancel-confirm-desc');
    confirmEl.className = 'cart-ui-confirm p-space-md bg-black/40';
    confirmEl.innerHTML =
      '<div data-confirm-box class="w-full max-w-[380px] rounded-2xl bg-surface shadow-2xl p-space-lg text-center">' +
        '<div class="mx-auto mb-space-sm w-14 h-14 rounded-full bg-surface-container-high inline-flex items-center justify-center">' +
          '<span class="material-symbols-outlined text-primary text-[32px]">help</span></div>' +
        '<h3 id="cancel-confirm-title" class="font-headline-sm text-headline-sm text-on-surface">Batalkan pesanan?</h3>' +
        '<p id="cancel-confirm-desc" class="mt-space-xs font-body-md text-body-md text-on-surface-variant">Menu akan dikembalikan ke keranjang.</p>' +
        '<div class="mt-space-lg flex gap-space-sm">' +
          '<button type="button" data-confirm="no" class="flex-1 h-12 rounded-full border border-outline-variant text-on-surface font-button-text hover:bg-surface-container-high transition-colors">Tidak</button>' +
          '<button type="button" data-confirm="yes" class="flex-1 h-12 rounded-full bg-primary text-on-primary font-button-text hover:opacity-90 active:translate-y-px transition">Ya, batalkan</button>' +
        '</div>' +
      '</div>';

    confirmEl.addEventListener('click', function (e) {
      if (e.target === confirmEl) { closeConfirm(); return; }           // klik area gelap = Tidak
      var b = e.target.closest('[data-confirm]');
      if (!b) return;
      var yes = b.getAttribute('data-confirm') === 'yes';
      closeConfirm();
      if (yes) { restoreOrderToCart(); view = 'cart'; render(); }
    });
    document.body.appendChild(confirmEl);
  }

  function confirmCancelOrder() {
    if (!confirmEl) return;
    confirmLastFocus = document.activeElement;
    confirmEl.classList.add('is-open');
    var no = confirmEl.querySelector('[data-confirm="no"]');
    if (no) no.focus();
  }

  function closeConfirm() {
    if (!confirmEl) return;
    confirmEl.classList.remove('is-open');
    if (confirmLastFocus && confirmLastFocus.focus && document.contains(confirmLastFocus)) confirmLastFocus.focus();
  }

  /* ==========================================================
     UI: tombol header, drawer, toast
     ========================================================== */
  function buildCartUI() {
    var header = document.querySelector('header');
    var right = header && header.querySelector('nav + div');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Buka keranjang');
    btn.className = 'relative w-11 h-11 rounded-full inline-flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors';
    btn.innerHTML = '<span class="material-symbols-outlined">shopping_basket</span>' +
      '<span data-cart-badge class="hidden absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-primary text-on-primary text-[11px] font-bold items-center justify-center flex">0</span>';
    if (right) right.insertBefore(btn, right.firstChild);
    badgeEl = btn.querySelector('[data-cart-badge]');
    btn.addEventListener('click', Cart.open);

    overlay = document.createElement('div');
    overlay.className = 'cart-ui-overlay bg-black/40';
    overlay.addEventListener('click', Cart.close);

    drawer = document.createElement('aside');
    drawer.setAttribute('aria-label', 'Keranjang pesanan');
    drawer.className = 'cart-ui-drawer w-full max-w-[480px] bg-surface shadow-2xl flex flex-col';
    drawer.innerHTML =
      '<div class="flex items-center gap-space-xs px-space-lg h-20 border-b border-outline-variant/40 shrink-0">' +
        '<button type="button" data-action="back" aria-label="Kembali" class="hidden w-10 h-10 -ml-2 rounded-full inline-flex items-center justify-center hover:bg-surface-container-high"><span class="material-symbols-outlined">arrow_back</span></button>' +
        '<h2 data-title class="flex-1 font-headline-sm text-headline-sm text-on-surface">Keranjang Pesanan</h2>' +
        '<button type="button" data-action="close" aria-label="Tutup keranjang" class="w-10 h-10 rounded-full inline-flex items-center justify-center hover:bg-surface-container-high"><span class="material-symbols-outlined">close</span></button>' +
      '</div>' +
      '<div data-body class="flex-1 overflow-y-auto px-space-lg py-space-md"></div>' +
      '<div data-foot class="hidden flex shrink-0 border-t border-outline-variant/40 px-space-lg py-space-md flex-col gap-space-sm bg-surface-container-lowest"></div>';

    titleEl = drawer.querySelector('[data-title]');
    backEl = drawer.querySelector('[data-action="back"]');
    bodyEl = drawer.querySelector('[data-body]');
    footEl = drawer.querySelector('[data-foot]');

    drawer.addEventListener('click', function (e) {
      var t = e.target.closest('[data-action]');
      if (!t || t.tagName === 'INPUT' || t.tagName === 'SELECT') return;
      var idx = Number(t.getAttribute('data-idx'));
      switch (t.getAttribute('data-action')) {
        case 'close': Cart.close(); break;
        case 'back': view = (view === 'pay') ? 'cart' : 'cart'; errors = {}; render(); break;
        case 'inc': Cart.setQty(idx, items[idx].qty + 1); break;
        case 'dec': Cart.setQty(idx, items[idx].qty - 1); break;
        case 'cdec': if (items[idx] && items[idx].qty > 1) Cart.setQty(idx, items[idx].qty - 1); break;
        case 'remove': Cart.setQty(idx, 0); break;
        case 'goCheckout':
          if (!selectedItems().length) break;
          view = 'checkout'; errors = {}; render(); break;
        case 'createOrder':
          if (!validateCheckout()) { render(); break; }
          createOrder(); break;
        case 'viewOrder': loadOrder(); if (order) { view = 'pay'; render(); } break;
        case 'sendProof':
          if (!order) break;
          window.open('https://wa.me/' + SITE.waNumber + '?text=' + encodeURIComponent(orderMessage()), '_blank', 'noopener');
          break;
        case 'cancelOrder':
          // [DIUBAH] Dialog konfirmasi kustom di tengah layar (bukan window.confirm bawaan browser)
          confirmCancelOrder();
          break;
        case 'reorder': restoreOrderToCart(); view = 'cart'; render(); break;
        case 'doneOrder':
          order = null; saveOrder(); view = 'cart'; render(); Cart.close();
          showToast('Terima kasih! Pesananmu segera diproses setelah pembayaran dicek.', false);
          break;
      }
    });

    drawer.addEventListener('change', function (e) {
      var el = e.target;
      if (el.matches('[data-action="check"]')) {
        var i = Number(el.getAttribute('data-idx'));
        if (items[i]) { items[i].checked = el.checked; save(); render(); }
        return;
      }
      if (el.matches('[data-action="checkall"]')) {
        items.forEach(function (it) { it.checked = el.checked; });
        save(); render(); return;
      }
      if (el.matches('[data-action="level"]')) {
        Cart.setLevel(Number(el.getAttribute('data-idx')), Number(el.value)); return;
      }
      if (el.matches('input[name="cart-service"]')) {
        setService(el.value); delete errors.service; delete errors.table; delete errors.delivery; delete errors.address;
        render(); return;
      }
      if (el.matches('input[name="cart-pay"]')) { setPayment(el.value); delete errors.pay; render(); return; }
      if (el.matches('input[name="cart-delivery"]')) { setDeliveryId(el.value); delete errors.delivery; delete errors.address; render(); return; }
    });

    // Ketik di kolom teks: simpan saja (tanpa render ulang agar fokus tidak hilang)
    drawer.addEventListener('input', function (e) {
      var el = e.target;
      var hideErr = function (k) { var m = drawer.querySelector('[data-err="' + k + '"]'); if (m) m.classList.add('hidden'); delete errors[k]; el.classList.remove('border-error'); };
      if (el.id === 'cart-note') setNote(el.value);
      else if (el.id === 'cart-table') { setTable(el.value); if (el.value.trim()) hideErr('table'); }
      else if (el.id === 'cart-address') { setAddress(el.value); if (el.value.trim().length >= 8) hideErr('address'); }
    });

    // [BARU] Accordion petunjuk pembayaran: saat satu dibuka, tutup yang lain
    // (cadangan untuk browser yang belum mendukung atribut name pada <details>)
    drawer.addEventListener('toggle', function (e) {
      var d = e.target;
      if (d.tagName !== 'DETAILS' || !d.open) return;
      drawer.querySelectorAll('details[open]').forEach(function (x) {
        if (x !== d) x.open = false;
      });
    }, true); // true = capture, karena event 'toggle' tidak bubble

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (confirmEl && confirmEl.classList.contains('is-open')) { closeConfirm(); return; }
      Cart.close();
    });

    toastEl = document.createElement('div');
    toastEl.className = 'cart-ui-toast';
    toastEl.innerHTML = '<div class="px-space-lg py-space-sm rounded-full bg-inverse-surface text-inverse-on-surface shadow-xl flex items-center gap-space-sm">' +
      '<span class="material-symbols-outlined text-secondary-fixed text-[20px]">check_circle</span>' +
      '<span data-toast-text class="font-body-md-bold text-body-md-bold text-surface-container-lowest"></span>' +
      '<button type="button" data-toast-link class="hidden font-body-md-bold text-body-md-bold text-secondary-fixed underline">Lihat</button></div>';
    toastEl.querySelector('[data-toast-link]').addEventListener('click', Cart.open);

    document.body.appendChild(overlay);
    document.body.appendChild(drawer);
    document.body.appendChild(toastEl);
    buildConfirmDialog();
    // Aktifkan animasi setelah render pertama (hindari animasi/kedip saat halaman dimuat)
    requestAnimationFrame(function () { requestAnimationFrame(function () { document.documentElement.classList.add('cart-ui-ready'); }); });
  }

  // Tombol "Pesan Sekarang" (data-order="checkout") & WhatsApp melayang (data-order="chat"):
  // keranjang berisi -> buka keranjang untuk memilih menu & checkout; kosong -> perilaku semula.
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-order]');
    if (!el) return;
    if (Cart.count() > 0) {
      e.preventDefault();
      Cart.checkout();
    } else if (el.getAttribute('data-order') === 'checkout' && /menu\.html$/.test(location.pathname)) {
      e.preventDefault();
      showToast('Keranjang masih kosong, pilih menu dulu ya', false);
    }
  });

  // Elemen mana pun dengan data-add-to-cart (+ data-name, data-price, data-level opsional)
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-add-to-cart]');
    if (!el) return;
    e.preventDefault();
    Cart.add({
      name: el.getAttribute('data-name'),
      price: el.getAttribute('data-price'),
      level: el.hasAttribute('data-level') ? el.getAttribute('data-level') : null,
    });
  });

  // Tombol "Salin" (nomor rekening / nominal)
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]');
    if (!b) return;
    var v = b.getAttribute('data-copy');
    var label = b.getAttribute('data-copy-label') || 'Nomor rekening disalin';
    var done = function () { showToast(label, false); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, done);
    else { var ta = document.createElement('textarea'); ta.value = v; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (err) {} ta.remove(); done(); }
  });

  window.addEventListener('storage', function (e) {
    if (e.key === KEY) { load(); render(); }
    if (e.key === ORDER_KEY) { loadOrder(); render(); }
  });

  document.addEventListener('DOMContentLoaded', function () {
    highlightActiveNav();
    setupMobileNav();
    load();
    loadOrder();
    buildCartUI();
    render();
    setupWhatsAppLinks();
    setupContactData();
    setupSocialLinks();
    setupPaymentInfo();
  });
})();


/* ==========================================================
   [BARU] Animasi foto produk + pop-up foto  (pasangan CSS: "Animasi foto produk")
   <img class="product-fx"> : muncul dengan efek memantul saat masuk layar,
   zoom/miring saat di-hover, dan saat diklik terbuka sebagai pop-up di tengah layar.
   ========================================================== */
(function () {
  'use strict';
  var imgs = Array.prototype.slice.call(document.querySelectorAll('img.product-fx'));
  if (!imgs.length) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ZOOM_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.8-4.8M10.5 8v5M8 10.5h5"/></svg>';
  var CLOSE_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  /* ---------- Ambil teks pop-up dari kartu produk ---------- */
  function cardOf(img) { return img.closest('.fx-card') || img.parentElement; }
  function textOf(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function infoOf(img) {
    var card = cardOf(img);
    var name = textOf(card.querySelector('h3, h4')) || img.getAttribute('alt') || '';
    var desc = textOf(card.querySelector('p'));
    var m = textOf(card).match(/Rp\s?[\d.,]+(?:\s?\/\s?[A-Za-z]+)?/);
    return { name: name, desc: desc, price: m ? m[0] : '' };
  }

  /* ---------- Siapkan tiap foto: bingkai, kartu, ikon kaca pembesar, akses keyboard ---------- */
  imgs.forEach(function (img, i) {
    var wrap = img.parentElement;
    if (!wrap) return;
    wrap.classList.add('product-fx-wrap');
    wrap.style.setProperty('--fx-rot', (i % 2 ? 1.6 : -1.6) + 'deg');   // miring bergantian kiri/kanan
    var card = img.closest('.menu-item-card, .carousel-card, .ring-outline, .bg-surface-container-lowest');
    (card || wrap).classList.add('fx-card');

    var badge = document.createElement('span');
    badge.className = 'fx-zoom-badge';
    badge.setAttribute('aria-hidden', 'true');
    badge.innerHTML = ZOOM_SVG;
    wrap.appendChild(badge);

    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Perbesar foto ' + (infoOf(img).name || 'produk'));
  });

  /* ==========================================================
     A. Animasi muncul saat masuk layar
     ========================================================== */
  function finish(wrap, img) {
    window.setTimeout(function () {            // setelah animasi muncul selesai -> mode hover
      wrap.style.removeProperty('--fx-delay');
      wrap.classList.remove('fx-armed');
      img.classList.remove('fx-armed');
      img.classList.add('fx-done');
    }, 2000);
  }

  function reveal(img, delay) {
    var wrap = img.parentElement;
    if (img.classList.contains('is-revealed')) return;
    var go = function () {
      if (img.classList.contains('is-revealed')) return;
      wrap.style.setProperty('--fx-delay', delay + 's');
      wrap.classList.add('is-revealed');
      img.classList.add('is-revealed');
      finish(wrap, img);
    };
    if (img.complete) go();                    // sudah termuat
    else { img.addEventListener('load', go, { once: true }); img.addEventListener('error', go, { once: true }); }
  }

  if (reduce || !('IntersectionObserver' in window)) {
    imgs.forEach(function (img) { img.classList.add('is-revealed', 'fx-done'); });
  } else {
    imgs.forEach(function (img) {
      img.classList.add('fx-armed');
      if (img.parentElement) img.parentElement.classList.add('fx-armed');
    });
    var io = new IntersectionObserver(function (entries) {
      var shown = entries.filter(function (e) { return e.isIntersecting; });
      shown.forEach(function (e, i) {          // beberapa foto sekaligus -> muncul bergantian
        reveal(e.target, Math.min(i, 5) * 0.11);
        io.unobserve(e.target);
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -4% 0px' });
    imgs.forEach(function (img) { io.observe(img); });
  }

  /* ==========================================================
     B. Pop-up foto: foto "terbang" dari posisinya ke tengah layar
     ========================================================== */
  var lb = document.createElement('div');
  lb.className = 'fx-lb';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-hidden', 'true');
  lb.setAttribute('aria-labelledby', 'fx-lb-title');
  lb.innerHTML =
    '<div class="fx-lb__bg"></div>' +
    '<figure class="fx-lb__panel">' +
      '<button type="button" class="fx-lb__close" aria-label="Tutup foto">' + CLOSE_SVG + '</button>' +
      '<div class="fx-lb__imgwrap"><img class="fx-lb__img" alt=""></div>' +
      '<figcaption class="fx-lb__cap">' +
        '<h3 class="fx-lb__title" id="fx-lb-title"></h3>' +
        '<p class="fx-lb__desc"></p>' +
        '<span class="fx-lb__price"></span>' +
      '</figcaption>' +
    '</figure>';
  document.body.appendChild(lb);

  var panel = lb.querySelector('.fx-lb__panel');
  var lbImg = lb.querySelector('.fx-lb__img');
  var closeBtn = lb.querySelector('.fx-lb__close');
  var tTitle = lb.querySelector('.fx-lb__title');
  var tDesc = lb.querySelector('.fx-lb__desc');
  var tPrice = lb.querySelector('.fx-lb__price');
  var openImg = null, busy = false;

  function center(r) { return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
  function flyKeyframes(from, to) {            // transform yang memetakan panel ke posisi foto kecil
    var a = center(from), b = center(to);
    var s = Math.max(0.12, from.width / to.width);
    return 'translate(' + (a.x - b.x) + 'px,' + (a.y - b.y) + 'px) scale(' + s + ')';
  }

  function openLightbox(img) {
    if (busy || openImg) return;
    busy = true; openImg = img;
    var info = infoOf(img);
    var from = (img.parentElement || img).getBoundingClientRect();

    tTitle.textContent = info.name;
    tDesc.textContent = info.desc; tDesc.style.display = info.desc ? '' : 'none';
    tPrice.textContent = info.price; tPrice.style.display = info.price ? '' : 'none';
    lbImg.alt = img.getAttribute('alt') || info.name;
    lbImg.src = img.currentSrc || img.src;

    document.body.style.overflow = 'hidden';
    panel.style.opacity = '0';                 // sembunyikan sampai ukuran akhir diketahui
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');

    var go = function () {
      lb.classList.add('is-shown');            // latar gelap memudar masuk
      var to = panel.getBoundingClientRect();
      if (reduce || !panel.animate) {
        panel.style.opacity = ''; busy = false; closeBtn.focus(); return;
      }
      var a = panel.animate([
        { transform: flyKeyframes(from, to), opacity: 0 },
        { opacity: 1, offset: 0.3 },
        { transform: 'none', opacity: 1 }
      ], { duration: 560, easing: 'cubic-bezier(.3, 1.25, .5, 1)' });
      panel.style.opacity = '';
      a.onfinish = function () { busy = false; closeBtn.focus(); };
    };
    if (lbImg.decode) lbImg.decode().then(go, go); else go();
  }

  function closeLightbox() {
    if (!openImg || busy) return;
    busy = true;
    var img = openImg;
    var r = (img.parentElement || img).getBoundingClientRect();
    var inView = r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;

    var done = function () {
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      openImg = null; busy = false;
      try { img.focus({ preventScroll: true }); } catch (e) {}
    };

    lb.classList.remove('is-shown');           // latar gelap memudar keluar
    if (reduce || !panel.animate) { done(); return; }

    var to = panel.getBoundingClientRect();
    var frames = inView
      ? [{ transform: 'none', opacity: 1 }, { opacity: 1, offset: 0.65 }, { transform: flyKeyframes(r, to), opacity: 0 }]
      : [{ transform: 'none', opacity: 1 }, { transform: 'scale(.9)', opacity: 0 }];
    var a = panel.animate(frames, { duration: 400, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' });
    a.onfinish = function () { done(); a.cancel(); };
  }

  // Klik foto (atau bingkainya) -> buka
  document.addEventListener('click', function (e) {
    var wrap = e.target.closest('.product-fx-wrap');
    if (!wrap || lb.contains(e.target)) return;
    var img = wrap.querySelector('img.product-fx');
    if (img) openLightbox(img);
  });
  // Keyboard: Enter / Spasi pada foto
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('img.product-fx')) {
      e.preventDefault(); openLightbox(e.target);
    }
  });
  // Tutup: tombol X, klik area gelap, atau Esc
  closeBtn.addEventListener('click', closeLightbox);
  lb.addEventListener('click', function (e) { if (!e.target.closest('.fx-lb__panel')) closeLightbox(); });
  document.addEventListener('keydown', function (e) {
    if (!openImg) return;
    if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
    else if (e.key === 'Tab') { e.preventDefault(); closeBtn.focus(); }   // fokus tetap di dalam pop-up
  });
})();

/* ==========================================================
   [BARU] Fade in setiap halaman (pasangan CSS: "Fade in setiap halaman")
   <section class="fx-fade"> muncul perlahan saat tergulir ke layar.
   (<section class="fx-fade-load"> = bagian paling atas, fade in lewat CSS saat dibuka.)
   ========================================================== */
(function () {
  'use strict';
  var secs = Array.prototype.slice.call(document.querySelectorAll('.fx-fade'));
  if (!secs.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;   // tanpa animasi: bagian tetap terlihat

  secs.forEach(function (el) { el.classList.add('fx-fade-armed'); });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      el.classList.add('is-in');
      io.unobserve(el);
      // setelah selesai, lepas semua class animasi agar tidak ada sisa efek pada bagian tsb
      window.setTimeout(function () { el.classList.remove('fx-fade-armed', 'is-in'); }, 1100);
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });

  secs.forEach(function (el) { io.observe(el); });
})();
