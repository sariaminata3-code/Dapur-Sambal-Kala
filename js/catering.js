// Halaman Catering: kalkulator estimasi, pilih paket, dan kirim formulir via WhatsApp.

// Calculator micro-interaction
function calculateEstimate() {
  const menuSelect = document.getElementById('calc-menu');
  const pricePerBox = parseInt(menuSelect.value, 10);
  const countInput = document.getElementById('calc-count');
  let count = parseInt(countInput.value, 10);

  if (isNaN(count) || count < 20) {
    count = 20;
  }

  const total = pricePerBox * count;
  const formattedTotal = 'Rp' + total.toLocaleString('id-ID');
  document.getElementById('calc-total-display').innerText = formattedTotal;
}

function selectPackage(packageName, price) {
  const menuSelect = document.getElementById('calc-menu');
  for (let i = 0; i < menuSelect.options.length; i++) {
    if (menuSelect.options[i].getAttribute('data-name') === packageName) {
      menuSelect.selectedIndex = i;
      break;
    }
  }
  calculateEstimate();

  // Scroll smoothly to calculator or form
  const formSection = document.getElementById('form-catering');
  if (formSection) {
    formSection.scrollIntoView({ behavior: 'smooth' });
  }

  // Set also in the main form
  const mainFormSelect = document.getElementById('form-pilihan-menu');
  for (let i = 0; i < mainFormSelect.options.length; i++) {
    if (mainFormSelect.options[i].value.includes(packageName)) {
      mainFormSelect.selectedIndex = i;
      break;
    }
  }
}

function applyEstimateToForm() {
  const menuSelect = document.getElementById('calc-menu');
  const selectedOption = menuSelect.options[menuSelect.selectedIndex];
  const pkgName = selectedOption.getAttribute('data-name');
  const count = document.getElementById('calc-count').value;

  const mainFormSelect = document.getElementById('form-pilihan-menu');
  for (let i = 0; i < mainFormSelect.options.length; i++) {
    if (mainFormSelect.options[i].value.includes(pkgName)) {
      mainFormSelect.selectedIndex = i;
      break;
    }
  }

  const mainCountInput = document.getElementById('form-box-count');
  if (mainCountInput) {
    mainCountInput.value = count;
  }

  const formSection = document.getElementById('form-catering');
  if (formSection) {
    formSection.scrollIntoView({ behavior: 'smooth' });
  }
}

function sendCateringWhatsApp(event) {
  event.preventDefault();

  const pic = document.getElementById('form-pic').value;
  const instansi = document.getElementById('form-instansi').value;
  const tanggal = document.getElementById('form-tanggal').value;
  const jam = document.getElementById('form-jam').value;
  const menu = document.getElementById('form-pilihan-menu').value;
  const jumlah = document.getElementById('form-box-count').value;
  const lokasi = document.getElementById('form-lokasi').value;
  const catatan = document.getElementById('form-catatan').value || '-';

  const message = `Halo Admin Dapur Sambal Kala, saya ingin mengajukan pemesanan Catering Box:\n\n` +
    `*Nama PIC:* ${pic}\n` +
    `*Instansi/Komunitas:* ${instansi}\n` +
    `*Tanggal Acara:* ${tanggal}\n` +
    `*Waktu Santap:* ${jam} WIB\n` +
    `*Pilihan Menu:* ${menu}\n` +
    `*Jumlah:* ${jumlah} Box\n` +
    `*Lokasi Pengiriman:* ${lokasi}\n` +
    `*Catatan Khusus:* ${catatan}\n\n` +
    `Mohon konfirmasi ketersediaan slot dan rincian pembayarannya. Terima kasih!`;

  const encodedMessage = encodeURIComponent(message);
  const waUrl = `https://wa.me/${SITE.waNumber}?text=${encodedMessage}`;

  window.open(waUrl, '_blank');
}
