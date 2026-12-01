/* ==========================================================
   FAQ — hanya satu pertanyaan terbuka sekali waktu, dan tautan
   seperti faq.html#faq-simpan langsung membuka jawabannya.
   Isi FAQ ada di faq.html (section #faq); cukup edit HTML-nya.
   ========================================================== */
(function () {
  'use strict';
  var list = document.getElementById('faq-list');
  if (!list) return;
  var items = list.querySelectorAll('details.faq-item');

  items.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      items.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  function openFromHash() {
    var id = decodeURIComponent(location.hash.replace('#', ''));
    if (!id) return;
    var target = document.getElementById(id);
    if (target && target.matches('details.faq-item')) {
      target.open = true;
      setTimeout(function () { target.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
    }
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();
