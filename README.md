# Dapur Sambal Kala — Website

Website statis (HTML + CSS + JS), dibuka langsung lewat `index.html`.

## Struktur
```
index.html          Beranda
menu.html           Menu (Main Course, Sambal Botolan, Camilan, Minuman) + Cara bayar
catering.html       Catering Box
kerja-sama.html     Kerja Sama (reseller, katering, event, sponsor + formulir)
lokasi.html         Lokasi & Fasilitas (alamat, peta, jam buka, fasilitas)
css/style.css       CSS kustom (tema api, search bar atas, slider, pembayaran)
images/menu/        Foto menu (dari PDF Menu_makanan_berat & Camilan_Minuman)
images/hero/        Gambar slider banner Beranda (lama, tidak dipakai); banner aktif ada di images/banner/
images/payment/     QRIS (qris.png) — lihat bagian Pembayaran
js/tailwind-config.js  Warna, font, spacing (Tailwind)
js/main.js          JS bersama + KONFIGURASI (nomor WA, link sosial)
js/home.js (slider banner), menu.js, catering.js, lokasi.js, kerja-sama.js, faq.js   JS per halaman
js/search.js        Kolom pencarian di header (semua halaman)
js/search-data.js   Daftar yang bisa dicari (menu, produk, FAQ, halaman)
DESIGN.md           Design system dari Stitch
```

## Keranjang
- Logikanya ada di `js/main.js` (objek `Cart`), tersimpan di localStorage sehingga ikut berpindah antarhalaman.
- Tombol "Pesan" di Menu dan Beranda memasukkan item ke keranjang (sambal botolan kini ada di halaman Menu).
- Ikon keranjang di header membuka panel (ubah jumlah, level pedas, catatan, hapus) dan wajib memilih **Makan di tempat / Bawa pulang** sebelum pesanan dikirim. Jika memilih Makan di tempat, muncul kolom **Nomor meja** (wajib diisi) yang ikut terkirim ke WhatsApp.
- "Pesan Sekarang" di header dan tombol WhatsApp melayang mengirim isi keranjang ke WhatsApp. Jika keranjang kosong, "Pesan Sekarang" mengarah ke Menu.
- Tombol lain bisa dibuat menambah ke keranjang dengan atribut `data-add-to-cart data-name="..." data-price="12000"`.

## Data kontak & ongkir
Buka `js/main.js`, bagian `window.SITE`. Semua nomor di seluruh halaman diambil dari sini:
- `waNumber` — WhatsApp kasir / pemesanan (0831-3553-5882)
- `waPartnership` — WhatsApp kerja sama / reseller / formulir (0812-3044-8727)
- `delivery` — pilihan pengambilan pesanan bawa pulang beserta estimasi ongkir. Ubah `fee` sesuai tarif asli.
- `links` — GoFood, GrabFood, ShopeeFood, Instagram, TikTok

## FAQ
Ada di `faq.html` (menu "FAQ" paling kanan di navigasi), section `id="faq"`. Tambah pertanyaan dengan menyalin satu blok `<details class="faq-item" id="...">`.
Tambahkan juga di blok JSON-LD (`application/ld+json`) di `<head>` faq.html dan di `js/search-data.js` agar tetap sinkron. Tautan seperti `faq.html#faq-simpan` langsung membuka jawaban tertentu.

## Pencarian
Kolom cari ada di header semua halaman (layar >= 1440px tampil langsung; layar lebih kecil lewat tombol "Cari").
Daftar yang bisa dicari ada di `js/search-data.js` (`t` judul, `d` deskripsi, `u` tautan, `c` label, `k` kata kunci).
Jika menu, produk, atau FAQ berubah, perbarui entri yang sesuai di file itu.

## Level pedas
Level pedas ditentukan pembeli (0-5) saat memesan dan bisa diubah di keranjang, jadi kartu menu tidak memakai label level tetap.
Menu non-pedas (minuman, Pisang Goreng Keju) memakai `addToOrder(nama, harga, false)` supaya tidak diberi level.

## Catatan
- Tailwind dimuat via CDN (butuh internet). Untuk produksi, sebaiknya di-build dengan Tailwind CLI.
- Foto masih memakai URL eksternal. Foto sambal botolan di Beranda memakai gambar yang sama dengan halaman Sambal Botolan.


## Tema & font
- Palet api: merah pekat (#7A0F14, #A3141B), putih, oranye (#C2410C, #F97316) dan kuning (#FFC21A). Semua token ada di `js/tailwind-config.js`; gradasi api ada di `css/style.css` (`--fire`).
- Font: **Bricolage Grotesque** untuk semua teks (dimuat dari Google Fonts, butuh internet).

## Banner Beranda (slider otomatis; hero satu layar penuh, teks menimpa foto)
- Slide ada di `index.html` (`<figure class="hero-slider__slide">` di dalam `[data-hero-slider]`); logikanya di `js/home.js`.
- Ganti gambar: timpa file di `images/banner/` (banner 1–4.jpeg) atau ubah `src` pada tiap `<figure>`. Jeda geser: `INTERVAL` di `js/home.js` (4500 ms). Ada tombol jeda, panah, titik, dan swipe.

## Pembayaran
- Diatur di `window.SITE.payment` (`js/main.js`): QRIS, transfer (daftar bank + nomor rekening), dan bayar di kasir.
- **QRIS:** simpan gambar QRIS asli sebagai `images/payment/qris.png`. Jika file belum ada, tampil gambar penanda (bukan QRIS yang bisa di-scan).
- **Transfer:** nomor rekening di `SITE.payment.transfer.accounts` masih penanda `0000...` — ganti dengan rekening asli.
- Pembeli wajib memilih cara bayar di keranjang; pilihan ikut terkirim ke WhatsApp. "Bayar di kasir" tidak tersedia untuk pesanan antar kurir.


## Animasi
- **Beranda**: teks hero muncul berurutan + kilau api pada kata SAMBAL, banner zoom-out pelan (css/style.css, bagian "ANIMASI BERANDA"); kartu "Cara menikmati" muncul bergantian (`data-stagger`, js/home.js).
- **Foto produk** (Beranda, Menu termasuk Sambal Botolan): beri class `product-fx` pada `<img>` -> muncul memantul, zoom saat hover, klik = pop-up (js/main.js).
- Semua animasi mengikuti pengaturan "kurangi gerakan" di perangkat.
