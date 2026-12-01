/* ==========================================================
   Lokasi — kartu peta klik membuka Google Maps
   (Formulir kontak sekarang ada di halaman Kerja Sama: js/kerja-sama.js)
   ========================================================== */
document.addEventListener('DOMContentLoaded', function () {
  'use strict';
  var mapCard = document.querySelector('[data-location]');
  if (mapCard) {
    mapCard.classList.add('cursor-pointer');
    mapCard.addEventListener('click', function () {
      var q = mapCard.getAttribute('data-location') || 'Jl. Dipati Ukur No. 27 Bandung';
      window.open('https://maps.google.com/?q=' + encodeURIComponent(q), '_blank', 'noopener');
    });
  }
});
