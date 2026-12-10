/* ============================================================================
   STEPZONE FOOTWEAR - APLIKASI TOKO SEPATU ONLINE
   UAS Pemrograman Web 1 | Danang Dwi Prasetio (241091700111) - Absen 8
   Fitur Teknis: Object, Array, Function, Selection, Looping, DOM,
                 EventListener, LocalStorage, Form Validation, dan jQuery.
============================================================================ */

// 1. OBJECT & ARRAY: Data Master Katalog Sepatu
const DATA_SEPATU_AWAL = [
  {
    id: "SZ-01",
    nama: "AeroStride Velocity X",
    kategori: "Running",
    harga: 485000,
    stok: 12,
    ukuranTersedia: [38, 39, 40, 41, 42, 43, 44],
    unggulan: true,
    warnaUtama: "#2563eb",
    warnaAksen: "#f97316",
    material: "Engineered Breathable Mesh & Phylon Sole",
    deskripsi: "Sepatu lari ringan dengan bantalan responsif untuk lari jarak pendek maupun maraton."
  },
  {
    id: "SZ-02",
    nama: "Urban Court Classic Low",
    kategori: "Sneakers",
    harga: 420000,
    stok: 15,
    ukuranTersedia: [38, 39, 40, 41, 42, 43],
    unggulan: true,
    warnaUtama: "#0f172a",
    warnaAksen: "#38bdf8",
    material: "Premium Synthetic Leather & Rubber Cupsole",
    deskripsi: "Sneakers bergaya retro-modern yang cocok dipadukan dengan outfit harian maupun kampus."
  },
  {
    id: "SZ-03",
    nama: "Oxford Heritage Executive",
    kategori: "Formal",
    harga: 650000,
    stok: 8,
    ukuranTersedia: [39, 40, 41, 42, 43, 44],
    unggulan: true,
    warnaUtama: "#451a03",
    warnaAksen: "#d97706",
    material: "Full-Grain Faux Leather & Anti-Slip Outsole",
    deskripsi: "Sepatu pantofel formal dengan desain elegan untuk acara resmi, presentasi, dan kerja."
  },
  {
    id: "SZ-04",
    nama: "Breeze Slip-On Canvas",
    kategori: "Casual",
    harga: 295000,
    stok: 20,
    ukuranTersedia: [38, 39, 40, 41, 42],
    unggulan: true,
    warnaUtama: "#0d9488",
    warnaAksen: "#fde047",
    material: "Heavyweight Cotton Canvas & Vulcanized Rubber",
    deskripsi: "Sepatu slip-on praktis tanpa tali dengan insole empuk untuk aktivitas santai."
  },
  {
    id: "SZ-05",
    nama: "NitroPulse Marathon Pro",
    kategori: "Running",
    harga: 590000,
    stok: 9,
    ukuranTersedia: [39, 40, 41, 42, 43],
    unggulan: false,
    warnaUtama: "#dc2626",
    warnaAksen: "#facc15",
    material: "Carbon-Plate Foam & Knit Upper",
    deskripsi: "Dirancang untuk kecepatan tinggi dengan cengkeraman kuat di permukaan aspal basah."
  },
  {
    id: "SZ-06",
    nama: "StreetVibe High-Top 86",
    kategori: "Sneakers",
    harga: 510000,
    stok: 10,
    ukuranTersedia: [38, 39, 40, 41, 42, 43, 44],
    unggulan: false,
    warnaUtama: "#7c3aed",
    warnaAksen: "#f472b6",
    material: "Suede Panel & High-Abrasion Outsole",
    deskripsi: "Sneakers potongan tinggi dengan perlindungan pergelangan kaki dan tampilan streetwear."
  },
  {
    id: "SZ-07",
    nama: "Derby Monaco Matte Black",
    kategori: "Formal",
    harga: 615000,
    stok: 6,
    ukuranTersedia: [40, 41, 42, 43],
    unggulan: false,
    warnaUtama: "#1e293b",
    warnaAksen: "#94a3b8",
    material: "Microfiber Matte Leather & Cushioned Insole",
    deskripsi: "Model Derby modern dengan kenyamanan ekstra untuk berdiri maupun berjalan lama."
  },
  {
    id: "SZ-08",
    nama: "DailyWalk Knit Loafer",
    kategori: "Casual",
    harga: 340000,
    stok: 14,
    ukuranTersedia: [38, 39, 40, 41, 42, 43],
    unggulan: false,
    warnaUtama: "#475569",
    warnaAksen: "#fb923c",
    material: "3D Stretch Knit & Ultra-Light EVA Sole",
    deskripsi: "Sepatu kasual super ringan yang mengikuti bentuk kaki dan sejuk dipakai seharian."
  }
];

// State global sementara untuk halaman aktif
const ukuranTerpilihMap = {};
let kategoriAktif = "Semua";
let diskonPersen = 0;

// 2. FUNCTION: Helper Format Rupiah & Generator Ilustrasi Sepatu SVG (Anti-Broken Image)
function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function buatIlustrasiSepatu(warnaUtama, warnaAksen, kategori) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180">
      <defs>
        <linearGradient id="g-${warnaUtama.replace("#", "")}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${warnaUtama}"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="154" rx="125" ry="12" fill="rgba(15,23,42,0.12)"/>
      <path d="M35 128 C42 92, 85 88, 118 62 L148 82 C175 95, 225 96, 275 112 C288 117, 290 132, 282 140 L38 140 C30 140, 31 133, 35 128 Z"
            fill="url(#g-${warnaUtama.replace("#", "")})"/>
      <path d="M34 134 L285 134 C287 142, 281 148, 272 148 L42 148 C33 148, 30 141, 34 134 Z"
            fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <path d="M95 104 Q155 122 230 116" fill="none" stroke="${warnaAksen}" stroke-width="7" stroke-linecap="round"/>
      <line x1="128" y1="76" x2="146" y2="68" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <line x1="142" y1="84" x2="160" y2="76" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <line x1="156" y1="91" x2="174" y2="83" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <text x="54" y="124" fill="rgba(255,255,255,0.75)" font-family="sans-serif" font-size="11" font-weight="bold">${kategori.toUpperCase()}</text>
    </svg>
  `.trim();
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

// 3. LOCALSTORAGE: Manajemen Penyimpanan Produk, Keranjang & Riwayat
function ambilDataProduk() {
  const tersimpan = localStorage.getItem("stepzone_products");
  if (!tersimpan) {
    localStorage.setItem("stepzone_products", JSON.stringify(DATA_SEPATU_AWAL));
    return JSON.parse(JSON.stringify(DATA_SEPATU_AWAL));
  }
  return JSON.parse(tersimpan);
}

function simpanDataProduk(daftarProduk) {
  localStorage.setItem("stepzone_products", JSON.stringify(daftarProduk));
}

function ambilKeranjang() {
  const tersimpan = localStorage.getItem("stepzone_cart");
  return tersimpan ? JSON.parse(tersimpan) : [];
}

function simpanKeranjang(keranjang) {
  localStorage.setItem("stepzone_cart", JSON.stringify(keranjang));
  updateBadgeKeranjang();
}

function ambilRiwayatPesanan() {
  const tersimpan = localStorage.getItem("stepzone_orders");
  return tersimpan ? JSON.parse(tersimpan) : [];
}

function simpanRiwayatPesanan(riwayat) {
  localStorage.setItem("stepzone_orders", JSON.stringify(riwayat));
}

// 4. DOM & LOOPING: Update Badge Jumlah Item Keranjang di Navbar
function updateBadgeKeranjang() {
  const keranjang = ambilKeranjang();
  const totalItem = keranjang.reduce(function (akumulasi, item) {
    return akumulasi + item.qty;
  }, 0);

  const badgeEl = document.getElementById("cartBadge");
  if (badgeEl) {
    badgeEl.textContent = totalItem;
  }
}

// 5. DOM, LOOPING & SELECTION: Render Kartu Produk Sepatu
function renderKartuProduk(containerId, daftarProduk) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (daftarProduk.length === 0) {
    container.innerHTML = `
      <div class="empty-cart" style="grid-column: 1 / -1;">
        <p>Sepatu yang kamu cari tidak ditemukan. Coba kata kunci atau kategori lain.</p>
      </div>
    `;
    return;
  }

  let html = "";
  daftarProduk.forEach(function (produk) {
    const gambarUrl = buatIlustrasiSepatu(produk.warnaUtama, produk.warnaAksen, produk.kategori);
    const habis = produk.stok <= 0;
    const ukuranAktif = ukuranTerpilihMap[produk.id] || null;

    // LOOPING (for): Membuat tombol pilihan ukuran sepatu
    let tombolUkuranHtml = "";
    for (let i = 0; i < produk.ukuranTersedia.length; i++) {
      const sz = produk.ukuranTersedia[i];
      const isSelected = ukuranAktif === sz ? "selected" : "";
      tombolUkuranHtml += `
        <button type="button"
                class="size-pill ${isSelected}"
                data-action="pilih-ukuran"
                data-id="${produk.id}"
                data-size="${sz}"
                ${habis ? "disabled" : ""}>
          ${sz}
        </button>
      `;
    }

    html += `
      <article class="product-card">
        <div class="product-img-wrap">
          <span class="cat-tag">${produk.kategori}</span>
          <span class="stock-tag ${habis ? "out" : ""}">
            ${habis ? "Stok Habis" : "Stok: " + produk.stok}
          </span>
          <img src="${gambarUrl}" alt="${produk.nama}">
        </div>
        <div class="product-body">
          <h3 class="product-title">${produk.nama}</h3>
          <div class="product-price">${formatRupiah(produk.harga)}</div>
          <span class="size-label">Pilih Ukuran (EU):</span>
          <div class="size-options">${tombolUkuranHtml}</div>
          <div class="card-actions">
            <button type="button"
                    class="btn btn-outline btn-sm"
                    data-action="detail-produk"
                    data-id="${produk.id}">
              Detail
            </button>
            <button type="button"
                    class="btn btn-primary btn-sm"
                    data-action="tambah-keranjang"
                    data-id="${produk.id}"
                    ${habis ? "disabled" : ""}>
              ${habis ? "Habis" : "+ Keranjang"}
            </button>
          </div>
        </div>
      </article>
    `;
  });

  container.innerHTML = html;
}

// 6. SELECTION & EVENT LISTENER: Filter & Urutkan Produk di Halaman Katalog
function terapkanFilterKatalog() {
  const catalogEl = document.getElementById("catalogProducts");
  if (!catalogEl) return;

  const semuaProduk = ambilDataProduk();
  const kataKunci = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();
  const urutan = document.getElementById("sortSelect")?.value || "default";

  // Filter berdasarkan kategori & pencarian
  let hasil = semuaProduk.filter(function (item) {
    const cocokKategori = kategoriAktif === "Semua" || item.kategori === kategoriAktif;
    const cocokNama =
      item.nama.toLowerCase().includes(kataKunci) ||
      item.kategori.toLowerCase().includes(kataKunci);
    return cocokKategori && cocokNama;
  });

  // SELECTION (switch): Pengurutan produk
  switch (urutan) {
    case "termurah":
      hasil.sort((a, b) => a.harga - b.harga);
      break;
    case "termahal":
      hasil.sort((a, b) => b.harga - a.harga);
      break;
    case "stok":
      hasil.sort((a, b) => b.stok - a.stok);
      break;
    default:
      break;
  }

  const infoEl = document.getElementById("resultCount");
  if (infoEl) {
    infoEl.textContent = `Menampilkan ${hasil.length} dari ${semuaProduk.length} model sepatu`;
  }

  renderKartuProduk("catalogProducts", hasil);
}

// 7. FUNCTION & SELECTION: Tambah Sepatu ke Keranjang Belanja
function tambahKeKeranjang(produkId) {
  const daftarProduk = ambilDataProduk();
  const produk = daftarProduk.find((p) => p.id === produkId);
  if (!produk) return;

  const ukuranDipilih = ukuranTerpilihMap[produkId];

  // SELECTION: Validasi wajib pilih ukuran
  if (!ukuranDipilih) {
    tampilkanToast("Silakan pilih ukuran sepatu (38–44) terlebih dahulu!");
    return;
  }

  if (produk.stok <= 0) {
    tampilkanToast("Maaf, stok sepatu ini sedang habis.");
    return;
  }

  const keranjang = ambilKeranjang();
  const keyItem = `${produk.id}-${ukuranDipilih}`;
  const itemAda = keranjang.find((item) => item.key === keyItem);

  // Hitung total qty produk yang sama di keranjang agar tidak melebihi stok
  const totalQtyProdukIni = keranjang
    .filter((item) => item.id === produk.id)
    .reduce((sum, item) => sum + item.qty, 0);

  if (totalQtyProdukIni + 1 > produk.stok) {
    tampilkanToast(`Stok ${produk.nama} hanya tersisa ${produk.stok} pasang.`);
    return;
  }

  if (itemAda) {
    itemAda.qty += 1;
  } else {
    keranjang.push({
      key: keyItem,
      id: produk.id,
      nama: produk.nama,
      kategori: produk.kategori,
      harga: produk.harga,
      ukuran: ukuranDipilih,
      qty: 1,
      warnaUtama: produk.warnaUtama,
      warnaAksen: produk.warnaAksen
    });
  }

  simpanKeranjang(keranjang);
  tampilkanToast(`${produk.nama} (Size ${ukuranDipilih}) masuk keranjang!`);
}

// 8. HALAMAN CHECKOUT: Render Keranjang, Ongkir, Diskon & Ringkasan
function hitungOngkir(kurir) {
  switch (kurir) {
    case "Reguler":
      return 15000;
    case "Express":
      return 30000;
    case "SameDay":
      return 45000;
    default:
      return 0;
  }
}

function renderHalamanCheckout() {
  const cartContainer = document.getElementById("cartContainer");
  const summaryEl = document.getElementById("cartSummary");
  if (!cartContainer || !summaryEl) return;

  const keranjang = ambilKeranjang();

  if (keranjang.length === 0) {
    cartContainer.innerHTML = `
      <div class="empty-cart">
        <p>Keranjang belanja kamu masih kosong.</p>
        <a href="katalog.html" class="btn btn-primary btn-sm">Pilih Sepatu di Katalog</a>
      </div>
    `;
    summaryEl.innerHTML = `
      <div class="summary-row total">
        <span>Total Pembayaran</span>
        <span>Rp 0</span>
      </div>
    `;
    return;
  }

  let itemsHtml = "";
  let subtotal = 0;

  keranjang.forEach(function (item) {
    const totalPerItem = item.harga * item.qty;
    subtotal += totalPerItem;
    const imgUrl = buatIlustrasiSepatu(item.warnaUtama, item.warnaAksen, item.kategori);

    itemsHtml += `
      <div class="cart-item">
        <div class="cart-item-left">
          <img src="${imgUrl}" alt="${item.nama}">
          <div class="cart-item-info">
            <h4>${item.nama}</h4>
            <div class="cart-item-meta">Ukuran: <strong>${item.ukuran}</strong> | ${formatRupiah(item.harga)}</div>
            <div class="cart-item-meta">Subtotal: <strong>${formatRupiah(totalPerItem)}</strong></div>
          </div>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-action="kurang-qty" data-key="${item.key}">-</button>
          <span><strong>${item.qty}</strong></span>
          <button type="button" class="qty-btn" data-action="tambah-qty" data-key="${item.key}">+</button>
          <button type="button" class="remove-btn" data-action="hapus-item" data-key="${item.key}">Hapus</button>
        </div>
      </div>
    `;
  });

  cartContainer.innerHTML = itemsHtml;

  const kurirDipilih = document.getElementById("kurirPengiriman")?.value || "";
  const ongkir = hitungOngkir(kurirDipilih);
  const potonganDiskon = Math.round((subtotal * diskonPersen) / 100);
  const totalAkhir = subtotal - potonganDiskon + ongkir;

  summaryEl.innerHTML = `
    <div class="summary-row">
      <span>Subtotal Produk</span>
      <span>${formatRupiah(subtotal)}</span>
    </div>
    <div class="summary-row">
      <span>Diskon Voucher (${diskonPersen}%)</span>
      <span style="color: var(--success);">- ${formatRupiah(potonganDiskon)}</span>
    </div>
    <div class="summary-row">
      <span>Ongkos Kirim (${kurirDipilih || "Belum dipilih"})</span>
      <span>${formatRupiah(ongkir)}</span>
    </div>
    <div class="summary-row total">
      <span>Total Pembayaran</span>
      <span>${formatRupiah(totalAkhir)}</span>
    </div>
  `;
}

function ubahJumlahItem(keyItem, perubahan) {
  const keranjang = ambilKeranjang();
  const daftarProduk = ambilDataProduk();
  const index = keranjang.findIndex((i) => i.key === keyItem);
  if (index === -1) return;

  const item = keranjang[index];
  const produkAsli = daftarProduk.find((p) => p.id === item.id);

  if (perubahan > 0 && produkAsli) {
    const totalQtyProdukIni = keranjang
      .filter((i) => i.id === item.id)
      .reduce((sum, i) => sum + i.qty, 0);

    if (totalQtyProdukIni + 1 > produkAsli.stok) {
      tampilkanToast(`Maksimal stok tersedia hanya ${produkAsli.stok} pasang.`);
      return;
    }
  }

  item.qty += perubahan;
  if (item.qty <= 0) {
    keranjang.splice(index, 1);
  }

  simpanKeranjang(keranjang);
  renderHalamanCheckout();
}

// 9. VALIDASI FORM CHECKOUT
function setFieldError(inputId, errorId, pesan) {
  const inputEl = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);
  if (inputEl) inputEl.classList.add("input-error");
  if (errorEl) errorEl.textContent = pesan;
}

function clearFieldError(inputId, errorId) {
  const inputEl = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);
  if (inputEl) inputEl.classList.remove("input-error");
  if (errorEl) errorEl.textContent = "";
}

function validasiFormCheckout() {
  let valid = true;

  const nama = document.getElementById("namaPembeli").value.trim();
  const hp = document.getElementById("noHp").value.trim();
  const email = document.getElementById("emailPembeli").value.trim();
  const kota = document.getElementById("kotaTujuan").value.trim();
  const alamat = document.getElementById("alamatLengkap").value.trim();
  const kurir = document.getElementById("kurirPengiriman").value;
  const bayar = document.getElementById("metodePembayaran").value;

  // Reset semua error terlebih dahulu
  clearFieldError("namaPembeli", "errNama");
  clearFieldError("noHp", "errHp");
  clearFieldError("emailPembeli", "errEmail");
  clearFieldError("kotaTujuan", "errKota");
  clearFieldError("alamatLengkap", "errAlamat");
  clearFieldError("kurirPengiriman", "errKurir");
  clearFieldError("metodePembayaran", "errBayar");

  if (nama.length < 3) {
    setFieldError("namaPembeli", "errNama", "Nama lengkap wajib diisi minimal 3 karakter.");
    valid = false;
  }

  const regexHp = /^08[0-9]{8,12}$/;
  if (!regexHp.test(hp)) {
    setFieldError("noHp", "errHp", "Nomor HP harus diawali 08 dan berisi 10–14 digit angka.");
    valid = false;
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    setFieldError("emailPembeli", "errEmail", "Masukkan format alamat email yang valid.");
    valid = false;
  }

  if (kota.length < 3) {
    setFieldError("kotaTujuan", "errKota", "Kota/Kabupaten tujuan wajib diisi.");
    valid = false;
  }

  if (alamat.length < 15) {
    setFieldError("alamatLengkap", "errAlamat", "Alamat lengkap minimal 15 karakter agar kurir mudah menemukan lokasi.");
    valid = false;
  }

  if (!kurir) {
    setFieldError("kurirPengiriman", "errKurir", "Silakan pilih layanan kurir pengiriman.");
    valid = false;
  }

  if (!bayar) {
    setFieldError("metodePembayaran", "errBayar", "Silakan pilih metode pembayaran.");
    valid = false;
  }

  return valid;
}

// 10. RENDER RIWAYAT TRANSAKSI
function renderRiwayatPesanan() {
  const container = document.getElementById("orderHistoryContainer");
  if (!container) return;

  const riwayat = ambilRiwayatPesanan();
  if (riwayat.length === 0) {
    container.innerHTML = `
      <div class="empty-cart" style="grid-column: 1 / -1;">
        <p>Belum ada riwayat transaksi pemesanan.</p>
      </div>
    `;
    return;
  }

  let html = "";
  riwayat.forEach(function (order) {
    html += `
      <article class="history-card">
        <div class="history-top">
          <strong>${order.kodeOrder}</strong>
          <span class="status-pill">Pesanan Berhasil</span>
        </div>
        <p style="font-size: 0.85rem; color: var(--muted); margin-bottom: 8px;">${order.tanggal}</p>
        <p style="font-size: 0.9rem;">Penerima: <strong>${order.nama}</strong> (${order.kota})</p>
        <p style="font-size: 0.9rem;">Pembayaran: ${order.metodePembayaran}</p>
        <p style="font-size: 1rem; font-weight: 800; color: var(--primary); margin: 10px 0;">
          Total: ${formatRupiah(order.totalBayar)}
        </p>
        <button type="button" class="btn btn-outline btn-sm btn-block" data-action="lihat-struk" data-order="${order.kodeOrder}">
          Lihat Detail Struk
        </button>
      </article>
    `;
  });

  container.innerHTML = html;
}

// ============================================================================
// 11. IMPLEMENTASI JQUERY (Modal Detail, Struk, Toast Notifikasi, Accordion, Nav)
// ============================================================================
function tampilkanToast(pesan) {
  const $toast = $("#toastNotif");
  $toast.stop(true, true).text(pesan).fadeIn(200).delay(2200).fadeOut(300);
}

function bukaModalDetailProduk(produkId) {
  const produk = ambilDataProduk().find((p) => p.id === produkId);
  if (!produk) return;

  const imgUrl = buatIlustrasiSepatu(produk.warnaUtama, produk.warnaAksen, produk.kategori);
  const htmlDetail = `
    <div class="modal-detail-grid">
      <img src="${imgUrl}" alt="${produk.nama}">
      <div>
        <span class="pill-tag" style="background:#dbeafe; color:#1d4ed8;">${produk.kategori}</span>
        <h2 style="margin-bottom:6px;">${produk.nama}</h2>
        <p style="font-size:1.25rem; font-weight:800; color:var(--primary); margin-bottom:10px;">
          ${formatRupiah(produk.harga)}
        </p>
        <p style="font-size:0.92rem; color:var(--muted); margin-bottom:10px;">${produk.deskripsi}</p>
        <p style="font-size:0.88rem; margin-bottom:6px;"><strong>Material:</strong> ${produk.material}</p>
        <p style="font-size:0.88rem; margin-bottom:6px;"><strong>Ukuran Tersedia:</strong> ${produk.ukuranTersedia.join(", ")}</p>
        <p style="font-size:0.88rem; margin-bottom:16px;"><strong>Sisa Stok:</strong> ${produk.stok} pasang</p>
        <a href="katalog.html" class="btn btn-primary btn-sm">Pilih Ukuran di Katalog</a>
      </div>
    </div>
  `;

  $("#modalBody").html(htmlDetail);
  $("#productModal").fadeIn(200);
}

function bukaModalStruk(kodeOrder) {
  const order = ambilRiwayatPesanan().find((o) => o.kodeOrder === kodeOrder);
  if (!order) return;

  const daftarItemHtml = order.items
    .map((it) => `<li>${it.nama} (Size ${it.ukuran}) x${it.qty} — <strong>${formatRupiah(it.harga * it.qty)}</strong></li>`)
    .join("");

  const htmlStruk = `
    <h2 style="margin-bottom:4px;">Bukti Pemesanan</h2>
    <p style="color:var(--muted); font-size:0.88rem; margin-bottom:14px;">Kode Transaksi: <strong>${order.kodeOrder}</strong> | ${order.tanggal}</p>
    <hr style="border:0; border-top:1px solid var(--border); margin-bottom:14px;">
    <p><strong>Penerima:</strong> ${order.nama} (${order.noHp})</p>
    <p><strong>Tujuan:</strong> ${order.alamat}, ${order.kota}</p>
    <p><strong>Kurir & Pembayaran:</strong> ${order.kurir} • ${order.metodePembayaran}</p>
    <h4 style="margin:14px 0 6px;">Rincian Sepatu:</h4>
    <ul style="padding-left:18px; margin-bottom:14px; font-size:0.92rem;">${daftarItemHtml}</ul>
    <div class="summary-box">
      <div class="summary-row"><span>Subtotal</span><span>${formatRupiah(order.subtotal)}</span></div>
      <div class="summary-row"><span>Diskon</span><span>- ${formatRupiah(order.diskon)}</span></div>
      <div class="summary-row"><span>Ongkir</span><span>${formatRupiah(order.ongkir)}</span></div>
      <div class="summary-row total"><span>Total Dibayar</span><span>${formatRupiah(order.totalBayar)}</span></div>
    </div>
  `;

  $("#receiptBody").html(htmlStruk);
  $("#receiptModal").fadeIn(200);
}

// ============================================================================
// 12. EVENT LISTENERS UTAMA SAAT HALAMAN SELESAI DIMUAT
// ============================================================================
document.addEventListener("DOMContentLoaded", function () {
  updateBadgeKeranjang();

  // Render produk unggulan di Beranda (index.html)
  if (document.getElementById("featuredProducts")) {
    const unggulan = ambilDataProduk().filter((p) => p.unggulan);
    renderKartuProduk("featuredProducts", unggulan);
  }

  // Render semua katalog di Katalog (katalog.html)
  if (document.getElementById("catalogProducts")) {
    terapkanFilterKatalog();
  }

  // Render keranjang & riwayat di Checkout (checkout.html)
  if (document.getElementById("cartContainer")) {
    renderHalamanCheckout();
    renderRiwayatPesanan();
  }

  // Event Delegation untuk klik pada kartu produk, keranjang, dan riwayat
  document.addEventListener("click", function (e) {
    const target = e.target;
    const action = target.getAttribute("data-action");
    if (!action) return;

    if (action === "pilih-ukuran") {
      const id = target.getAttribute("data-id");
      const size = Number(target.getAttribute("data-size"));
      ukuranTerpilihMap[id] = size;

      // Update tampilan pill ukuran aktif pada kartu yang sama
      const parentCard = target.closest(".product-card");
      if (parentCard) {
        parentCard.querySelectorAll(".size-pill").forEach((btn) => btn.classList.remove("selected"));
        target.classList.add("selected");
      }
    } else if (action === "detail-produk") {
      bukaModalDetailProduk(target.getAttribute("data-id"));
    } else if (action === "tambah-keranjang") {
      tambahKeKeranjang(target.getAttribute("data-id"));
    } else if (action === "tambah-qty") {
      ubahJumlahItem(target.getAttribute("data-key"), 1);
    } else if (action === "kurang-qty") {
      ubahJumlahItem(target.getAttribute("data-key"), -1);
    } else if (action === "hapus-item") {
      ubahJumlahItem(target.getAttribute("data-key"), -9999);
      tampilkanToast("Item dihapus dari keranjang.");
    } else if (action === "lihat-struk") {
      bukaModalStruk(target.getAttribute("data-order"));
    }
  });

  // Event Listener Filter, Search & Sort di Katalog
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", terapkanFilterKatalog);
  }

  const sortSelect = document.getElementById("sortSelect");
  if (sortSelect) {
    sortSelect.addEventListener("change", terapkanFilterKatalog);
  }

  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      kategoriAktif = this.getAttribute("data-kategori");
      terapkanFilterKatalog();
    });
  });

  // Reset Stok Awal (memudahkan demo video)
  const btnResetDemo = document.getElementById("btnResetDemo");
  if (btnResetDemo) {
    btnResetDemo.addEventListener("click", function () {
      simpanDataProduk(DATA_SEPATU_AWAL);
      terapkanFilterKatalog();
      tampilkanToast("Stok seluruh sepatu berhasil di-reset ke kondisi awal!");
    });
  }

  // Event Listener di Halaman Checkout
  const kurirSelect = document.getElementById("kurirPengiriman");
  if (kurirSelect) {
    kurirSelect.addEventListener("change", renderHalamanCheckout);
  }

  const btnApplyPromo = document.getElementById("btnApplyPromo");
  if (btnApplyPromo) {
    btnApplyPromo.addEventListener("click", function () {
      const kode = document.getElementById("promoInput").value.trim().toUpperCase();
      const msgEl = document.getElementById("promoMessage");
      if (kode === "STEP10") {
        diskonPersen = 10;
        msgEl.style.color = "var(--success)";
        msgEl.textContent = "Voucher STEP10 berhasil diterapkan! Diskon 10% aktif.";
        tampilkanToast("Voucher diskon 10% berhasil digunakan!");
      } else {
        diskonPersen = 0;
        msgEl.style.color = "var(--danger)";
        msgEl.textContent = "Kode voucher tidak valid. Coba masukkan STEP10.";
      }
      renderHalamanCheckout();
    });
  }

  const btnEmptyCart = document.getElementById("btnEmptyCart");
  if (btnEmptyCart) {
    btnEmptyCart.addEventListener("click", function () {
      simpanKeranjang([]);
      diskonPersen = 0;
      renderHalamanCheckout();
      tampilkanToast("Keranjang belanja telah dikosongkan.");
    });
  }

  const btnClearHistory = document.getElementById("btnClearHistory");
  if (btnClearHistory) {
    btnClearHistory.addEventListener("click", function () {
      simpanRiwayatPesanan([]);
      renderRiwayatPesanan();
      tampilkanToast("Riwayat transaksi berhasil dihapus.");
    });
  }

  // Submit Form Checkout
  const checkoutForm = document.getElementById("checkoutForm");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const keranjang = ambilKeranjang();
      if (keranjang.length === 0) {
        tampilkanToast("Keranjang masih kosong! Pilih sepatu terlebih dahulu.");
        return;
      }

      if (!validasiFormCheckout()) {
        tampilkanToast("Periksa kembali kolom formulir yang bertanda merah.");
        return;
      }

      // Hitung rincian transaksi
      const subtotal = keranjang.reduce((sum, item) => sum + item.harga * item.qty, 0);
      const diskon = Math.round((subtotal * diskonPersen) / 100);
      const kurir = document.getElementById("kurirPengiriman").value;
      const ongkir = hitungOngkir(kurir);
      const totalBayar = subtotal - diskon + ongkir;

      // Kurangi stok produk di LocalStorage
      const daftarProduk = ambilDataProduk();
      keranjang.forEach(function (itemCart) {
        const prod = daftarProduk.find((p) => p.id === itemCart.id);
        if (prod) {
          prod.stok = Math.max(0, prod.stok - itemCart.qty);
        }
      });
      simpanDataProduk(daftarProduk);

      // Simpan pesanan baru ke Riwayat Transaksi
      const kodeOrder = "INV-" + Date.now().toString().slice(-6);
      const pesananBaru = {
        kodeOrder: kodeOrder,
        tanggal: new Date().toLocaleString("id-ID"),
        nama: document.getElementById("namaPembeli").value.trim(),
        noHp: document.getElementById("noHp").value.trim(),
        email: document.getElementById("emailPembeli").value.trim(),
        kota: document.getElementById("kotaTujuan").value.trim(),
        alamat: document.getElementById("alamatLengkap").value.trim(),
        kurir: kurir,
        metodePembayaran: document.getElementById("metodePembayaran").value,
        catatan: document.getElementById("catatanPesanan").value.trim(),
        items: keranjang,
        subtotal: subtotal,
        diskon: diskon,
        ongkir: ongkir,
        totalBayar: totalBayar
      };

      const riwayat = ambilRiwayatPesanan();
      riwayat.unshift(pesananBaru);
      simpanRiwayatPesanan(riwayat);

      // Kosongkan keranjang & reset form
      simpanKeranjang([]);
      diskonPersen = 0;
      checkoutForm.reset();
      renderHalamanCheckout();
      renderRiwayatPesanan();

      tampilkanToast("Pesanan berhasil dibuat!");
      bukaModalStruk(kodeOrder);
    });
  }

  // jQuery: Toggle Menu Mobile, Tutup Modal & Accordion Panduan Ukuran
  $("#menuToggle").on("click", function () {
    $("#navMenu").slideToggle(200);
  });

  $("#closeModal").on("click", function () {
    $("#productModal").fadeOut(200);
  });

  $("#closeReceiptModal").on("click", function () {
    $("#receiptModal").fadeOut(200);
  });

  $(".modal-backdrop").on("click", function (e) {
    if (e.target === this) {
      $(this).fadeOut(200);
    }
  });

  $(".accordion-header").on("click", function () {
    const $body = $(this).next(".accordion-body");
    const $icon = $(this).find(".acc-icon");
    $body.slideToggle(220);
    $icon.text($icon.text() === "+" ? "-" : "+");
  });
});