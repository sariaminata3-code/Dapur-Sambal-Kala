/* ==========================================================
   Kerja Sama — formulir korespondensi dikirim lewat WhatsApp
   ========================================================== */
document.addEventListener('DOMContentLoaded', function () {
  'use strict';
  var form = document.getElementById('contactForm');
  var success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var nama = document.getElementById('nama').value.trim();
    var kontak = document.getElementById('kontak').value.trim();
    var select = document.getElementById('keperluan');
    var keperluan = select.options[select.selectedIndex].text;
    var pesan = document.getElementById('pesan').value.trim();

    var text =
      'Halo Tim Dapur Sambal Kala,\n\n' +
      '*Nama:* ' + nama + '\n' +
      '*Kontak:* ' + kontak + '\n' +
      '*Keperluan:* ' + keperluan + '\n' +
      '*Pesan:* ' + pesan;

    // Satu kontak saja: semua keperluan masuk ke nomor WhatsApp kerja sama
    var number = SITE.waPartnership;
    window.open('https://wa.me/' + number + '?text=' + encodeURIComponent(text), '_blank', 'noopener');

    if (success) success.classList.remove('hidden');
    form.reset();
  });
});
