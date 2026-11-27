// ============================================================
// TUAH — admin.js (Panel Admin)
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  initSidebar();
  setAdminLogo();
  setAdminUser();
  const page = document.body.dataset.page;
  if (page === 'exec-dashboard') initExecDashboard();
  if (page === 'admin-produk') initAdminProduk();
  if (page === 'admin-jualan') initAdminJualan();
  if (page === 'admin-aktiviti') initAdminAktiviti();
  if (page === 'admin-perancangan') initAdminPerancangan();
  if (page === 'admin-profil') initAdminProfil();
  if (page === 'admin-dashboard') initAdminDashboard();
});

// ---- AUTH ----
function checkAuth() {
  if (document.body.dataset.page === 'login') return;
  const user = localStorage.getItem('tuah_admin');
  if (!user) window.location.href = 'login.html';
}

function setAdminLogo() {
  if (typeof LOGO_TUAH !== 'undefined') {
    document.querySelectorAll('.logo-img').forEach(img => {
      img.src = LOGO_TUAH;
      img.alt = 'Logo TUAH';
    });
  }
}

function setAdminUser() {
  const userStr = localStorage.getItem('tuah_admin');
  if (!userStr) return;
  const user = JSON.parse(userStr);
  document.querySelectorAll('.admin-nama').forEach(el => el.textContent = user.nama);
  document.querySelectorAll('.admin-jawatan').forEach(el => el.textContent = user.jawatan);
  document.querySelectorAll('.admin-initial').forEach(el => el.textContent = user.nama.charAt(0));
}

// ---- SIDEBAR ----
function initSidebar() {
  const toggleBtn = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      if (overlay) overlay.classList.toggle('show');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', () => {
      if (sidebar) sidebar.classList.remove('open');
      overlay.classList.remove('show');
    });
  }
  // Active nav
  const path = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-item').forEach(item => {
    if (item.dataset.href === path) item.classList.add('active');
  });
  // Logout
  document.querySelectorAll('.logout-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      localStorage.removeItem('tuah_admin');
      window.location.href = 'login.html';
    });
  });
}

// ---- ADMIN DASHBOARD ----
function initAdminDashboard() {
  const totalJualan = dataJualan.reduce((s, j) => s + j.jumlah, 0);
  const jumlahUsahawan = dataUsahawan.length;
  const totalKoloni = dataUsahawan.reduce((s, u) => s + u.jumlah_koloni, 0);
  const jumlahProduk = dataProduk.length;
  document.getElementById('dashJualan').textContent = 'RM ' + totalJualan.toLocaleString();
  document.getElementById('dashUsahawan').textContent = jumlahUsahawan;
  document.getElementById('dashKoloni').textContent = totalKoloni;
  document.getElementById('dashProduk').textContent = jumlahProduk;
}

// ---- EXECUTIVE DASHBOARD ----
function initExecDashboard() {
  renderKPICards();
  renderCharts();
}

function renderKPICards() {
  const totalJualan = dataJualan.reduce((s, j) => s + j.jumlah, 0);
  const totalKoloni = dataUsahawan.reduce((s, u) => s + u.jumlah_koloni, 0);
  const usahawanAktif = dataUsahawan.filter(u => u.status_inkubasi === 'Aktif').length;
  const milestoneSelesai = dataPerancangan.filter(p => p.status === 'Selesai').length;

  const cards = [
    { id:'kpiJualan', val:'RM '+totalJualan.toLocaleString(), label:'Jumlah Jualan Nov 2024', icon:'fa-dollar-sign', cls:'gold', change:'+12.4%' },
    { id:'kpiUsahawan', val:usahawanAktif, label:'Usahawan Aktif', icon:'fa-users', cls:'green', change:'10/10 peserta' },
    { id:'kpiKoloni', val:totalKoloni, label:'Total Koloni Kelulut', icon:'fa-bug', cls:'blue', change:'Target: 60' },
    { id:'kpiMilestone', val:milestoneSelesai+'/'+dataPerancangan.length, label:'Milestone Selesai', icon:'fa-tasks', cls:'honey', change:'78% sasaran tercapai' },
  ];
  cards.forEach(c => {
    const el = document.getElementById(c.id);
    if (el) el.innerHTML = `
      <div class="kpi-icon ${c.cls}"><i class="fas ${c.icon}"></i></div>
      <div>
        <div class="kpi-value">${c.val}</div>
        <div class="kpi-label">${c.label}</div>
        <div class="kpi-change up"><i class="fas fa-arrow-up"></i> ${c.change}</div>
      </div>`;
  });
}

function renderCharts() {
  // Bar chart — Jualan Bulanan
  const ctxBar = document.getElementById('chartJualan');
  if (ctxBar) new Chart(ctxBar, {
    type: 'bar',
    data: {
      labels: dataStatistikBulanan.bulan,
      datasets: [{ label: 'Jualan (RM)', data: dataStatistikBulanan.jualan_rm, backgroundColor: '#F4A820', borderRadius: 6 }]
    },
    options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
  });

  // Line chart — Pengeluaran Madu
  const ctxLine = document.getElementById('chartMadu');
  if (ctxLine) new Chart(ctxLine, {
    type: 'line',
    data: {
      labels: dataStatistikBulanan.bulan,
      datasets: [{ label: 'Pengeluaran (kg)', data: dataStatistikBulanan.pengeluaran_madu_kg, borderColor: '#C47B1A', backgroundColor: 'rgba(196,123,26,0.1)', tension: 0.4, fill: true, pointBackgroundColor: '#C47B1A' }]
    },
    options: { responsive: true, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
  });

  // Pie chart — Kategori Produk
  const ctxPie = document.getElementById('chartKategori');
  if (ctxPie) {
    const categories = {};
    dataProduk.forEach(p => categories[p.kategori] = (categories[p.kategori] || 0) + 1);
    new Chart(ctxPie, {
      type: 'pie',
      data: {
        labels: Object.keys(categories),
        datasets: [{ data: Object.values(categories), backgroundColor: ['#F4A820','#C47B1A','#1A1A2E','#2a2a45','#FDD57A','#d4890a','#6b7280'] }]
      },
      options: { responsive: true }
    });
  }

  // Doughnut — Status Usahawan
  const ctxDoughnut = document.getElementById('chartStatus');
  if (ctxDoughnut) {
    const aktif = dataUsahawan.filter(u => u.status_inkubasi === 'Aktif').length;
    const lulus = dataUsahawan.filter(u => u.status_inkubasi === 'Lulus').length;
    const baru = dataUsahawan.filter(u => u.status_inkubasi === 'Baru').length;
    new Chart(ctxDoughnut, {
      type: 'doughnut',
      data: {
        labels: ['Aktif', 'Lulus/Graduan', 'Baharu'],
        datasets: [{ data: [aktif, lulus, baru], backgroundColor: ['#F4A820','#16a34a','#2563eb'] }]
      },
      options: { responsive: true }
    });
  }
}

// ---- ADMIN PRODUK ----
let produkData = [...dataProduk];
let editProdukId = null;

function initAdminProduk() {
  renderProdukTable(produkData);
  document.getElementById('searchProduk')?.addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    renderProdukTable(produkData.filter(p => p.nama_produk.toLowerCase().includes(q) || p.kategori.toLowerCase().includes(q)));
  });
  document.getElementById('btnTambahProduk')?.addEventListener('click', () => openProdukModal());
  document.getElementById('btnSimpanProduk')?.addEventListener('click', simpanProduk);
  document.getElementById('modalCloseProduk')?.addEventListener('click', closeProdukModal);
  document.getElementById('modalCancelProduk')?.addEventListener('click', closeProdukModal);
}

function renderProdukTable(list) {
  const tbody = document.getElementById('produkTbody');
  if (!tbody) return;
  tbody.innerHTML = list.map(p => `
    <tr>
      <td><strong>${p.nama_produk}</strong></td>
      <td><span class="badge badge-gold">${p.kategori}</span></td>
      <td>RM ${p.harga.toFixed(2)}</td>
      <td><span style="color:${p.stok<20?'var(--danger)':'var(--success)'}">${p.stok} ${p.unit}</span></td>
      <td>⭐ ${p.rating}</td>
      <td><span class="badge badge-success">${p.status}</span></td>
      <td>
        <button class="btn btn-info btn-sm" onclick="editProduk(${p.id})"><i class="fas fa-edit"></i></button>
        <button class="btn btn-danger btn-sm" onclick="hapusProduk(${p.id})" style="margin-left:4px"><i class="fas fa-trash"></i></button>
      </td>
    </tr>
  `).join('');
}

function openProdukModal(produk = null) {
  editProdukId = produk ? produk.id : null;
  document.getElementById('modalTitleProduk').textContent = produk ? 'Edit Produk' : 'Tambah Produk Baharu';
  document.getElementById('formNamaProduk').value = produk?.nama_produk || '';
  document.getElementById('formKategoriProduk').value = produk?.kategori || 'Madu Tulen';
  document.getElementById('formHargaProduk').value = produk?.harga || '';
  document.getElementById('formStokProduk').value = produk?.stok || '';
  document.getElementById('formUnitProduk').value = produk?.unit || '';
  document.getElementById('formPeneranganProduk').value = produk?.penerangan || '';
  document.getElementById('modalProduk').classList.remove('hidden');
}

function closeProdukModal() {
  document.getElementById('modalProduk').classList.add('hidden');
  editProdukId = null;
}

function editProduk(id) {
  const p = produkData.find(x => x.id === id);
  if (p) openProdukModal(p);
}

function hapusProduk(id) {
  if (!confirm('Padam produk ini?')) return;
  produkData = produkData.filter(p => p.id !== id);
  renderProdukTable(produkData);
  showAlert('Produk berjaya dipadam.', 'danger');
}

function simpanProduk() {
  const nama = document.getElementById('formNamaProduk').value.trim();
  const kategori = document.getElementById('formKategoriProduk').value;
  const harga = parseFloat(document.getElementById('formHargaProduk').value);
  const stok = parseInt(document.getElementById('formStokProduk').value);
  const unit = document.getElementById('formUnitProduk').value.trim();
  const penerangan = document.getElementById('formPeneranganProduk').value.trim();
  if (!nama || !harga || !stok) { alert('Sila isi semua maklumat wajib.'); return; }
  if (editProdukId) {
    const idx = produkData.findIndex(p => p.id === editProdukId);
    if (idx > -1) produkData[idx] = { ...produkData[idx], nama_produk: nama, kategori, harga, stok, unit, penerangan };
    showAlert('Produk berjaya dikemaskini.', 'success');
  } else {
    const newId = Math.max(...produkData.map(p => p.id)) + 1;
    produkData.push({ id: newId, nama_produk: nama, kategori, harga, stok, unit, penerangan, status: 'Aktif', rating: 4.5, usahawan_id: 1 });
    showAlert('Produk baharu berjaya ditambah.', 'success');
  }
  closeProdukModal();
  renderProdukTable(produkData);
}

// ---- ADMIN JUALAN ----
function initAdminJualan() {
  renderJualanTable(dataJualan);
  updateJualanSummary(dataJualan);
  document.getElementById('searchJualan')?.addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    const filtered = dataJualan.filter(j => j.nama_pembeli.toLowerCase().includes(q) || j.saluran.toLowerCase().includes(q));
    renderJualanTable(filtered);
    updateJualanSummary(filtered);
  });
  document.getElementById('filterStatus')?.addEventListener('change', e => {
    const val = e.target.value;
    const filtered = val === 'all' ? dataJualan : dataJualan.filter(j => j.status_bayaran === val);
    renderJualanTable(filtered);
    updateJualanSummary(filtered);
  });
}

function renderJualanTable(list) {
  const tbody = document.getElementById('jualanTbody');
  if (!tbody) return;
  tbody.innerHTML = list.map(j => {
    const produk = dataProduk.find(p => p.id === j.produk_id);
    const usahawan = dataUsahawan.find(u => u.id === j.usahawan_id);
    return `
      <tr>
        <td>${j.tarikh}</td>
        <td>${produk?.nama_produk || '-'}</td>
        <td>${usahawan?.nama.split(' ').slice(0,2).join(' ') || '-'}</td>
        <td>${j.nama_pembeli}</td>
        <td>${j.kuantiti}</td>
        <td>RM ${j.jumlah.toLocaleString()}</td>
        <td>${j.saluran}</td>
        <td><span class="badge ${j.status_bayaran==='Lunas'?'badge-success':'badge-warning'}">${j.status_bayaran}</span></td>
      </tr>
    `;
  }).join('');
}

function updateJualanSummary(list) {
  const total = list.reduce((s, j) => s + j.jumlah, 0);
  const lunas = list.filter(j => j.status_bayaran === 'Lunas').reduce((s, j) => s + j.jumlah, 0);
  const belum = list.filter(j => j.status_bayaran === 'Belum Lunas').reduce((s, j) => s + j.jumlah, 0);
  document.getElementById('summaryTotal') && (document.getElementById('summaryTotal').textContent = 'RM ' + total.toLocaleString());
  document.getElementById('summaryLunas') && (document.getElementById('summaryLunas').textContent = 'RM ' + lunas.toLocaleString());
  document.getElementById('summaryBelum') && (document.getElementById('summaryBelum').textContent = 'RM ' + belum.toLocaleString());
  document.getElementById('summaryRekod') && (document.getElementById('summaryRekod').textContent = list.length + ' rekod');
}

// ---- ADMIN AKTIVITI ----
function initAdminAktiviti() {
  renderAktivitiTable(dataAktiviti);
  document.getElementById('searchAktiviti')?.addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    renderAktivitiTable(dataAktiviti.filter(a => a.tajuk.toLowerCase().includes(q) || a.jenis.toLowerCase().includes(q)));
  });
}

function renderAktivitiTable(list) {
  const tbody = document.getElementById('aktivitiTbody');
  if (!tbody) return;
  tbody.innerHTML = list.map(a => `
    <tr>
      <td><strong>${a.tajuk}</strong></td>
      <td><span class="badge badge-gold">${a.jenis}</span></td>
      <td>${a.tarikh}</td>
      <td>${a.lokasi}</td>
      <td>${a.peserta}</td>
      <td><span class="badge ${a.status==='Selesai'?'badge-success':'badge-info'}">${a.status}</span></td>
    </tr>
  `).join('');
}

// ---- ADMIN PERANCANGAN ----
function initAdminPerancangan() {
  const container = document.getElementById('perancangangGrid');
  if (!container) return;
  container.innerHTML = dataPerancangan.map(p => `
    <div class="milestone-card">
      <div class="milestone-header">
        <div>
          <div class="milestone-title">${p.program}</div>
          <div class="milestone-date">${p.tarikh_mula} → ${p.tarikh_tamat}</div>
        </div>
        <span class="badge ${p.status==='Selesai'?'badge-success':p.status==='Dalam Proses'?'badge-info':'badge-gray'}">${p.status}</span>
      </div>
      <div style="font-size:0.82rem;color:var(--gray);margin-bottom:0.5rem">${p.sasaran}</div>
      <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:0.3rem">
        <span>Kemajuan</span><span style="font-weight:600">${p.peratusan}%</span>
      </div>
      <div class="progress-bar-wrap">
        <div class="progress-bar-fill ${p.peratusan===100?'green':p.peratusan>50?'':'blue'}" style="width:${p.peratusan}%"></div>
      </div>
      <div class="milestone-note"><i class="fas fa-sticky-note" style="color:var(--gold-dark)"></i> ${p.catatan}</div>
    </div>
  `).join('');
}

// ---- ADMIN PROFIL INKUBATOR ----
function initAdminProfil() {
  document.getElementById('profilNama') && (document.getElementById('profilNama').textContent = infoProgram.nama);
  document.getElementById('profilSingkatan') && (document.getElementById('profilSingkatan').textContent = infoProgram.singkatan);
  document.getElementById('profilInstitusi') && (document.getElementById('profilInstitusi').textContent = infoProgram.institusi);
  document.getElementById('profilPengarah') && (document.getElementById('profilPengarah').textContent = infoProgram.pengarah_program);
  document.getElementById('profilKohort') && (document.getElementById('profilKohort').textContent = infoProgram.kohort_semasa);
  document.getElementById('profilTahun') && (document.getElementById('profilTahun').textContent = infoProgram.tahun_ditubuhkan);
  document.getElementById('profilLokasi') && (document.getElementById('profilLokasi').textContent = infoProgram.lokasi_ladang);
  document.getElementById('profilEmel') && (document.getElementById('profilEmel').textContent = infoProgram.emel);
  renderUsahawanTable();
}

function renderUsahawanTable() {
  const tbody = document.getElementById('usahawanTbody');
  if (!tbody) return;
  tbody.innerHTML = dataUsahawan.map(u => `
    <tr>
      <td><strong>${u.nama}</strong><br><small style="color:var(--gray)">${u.no_matrik}</small></td>
      <td>${u.program}</td>
      <td>${u.spesies_lebah}</td>
      <td>${u.jumlah_koloni}</td>
      <td><span class="badge badge-gold">${u.peringkat}</span></td>
      <td><span class="badge ${u.status_inkubasi==='Aktif'?'badge-success':u.status_inkubasi==='Lulus'?'badge-info':'badge-warning'}">${u.status_inkubasi}</span></td>
      <td>RM ${u.pendapatan_bulanan.toLocaleString()}</td>
    </tr>
  `).join('');
}

// ---- HELPERS ----
function showAlert(msg, type = 'success') {
  const existing = document.querySelector('.page-alert');
  if (existing) existing.remove();
  const el = document.createElement('div');
  el.className = `alert alert-${type} page-alert`;
  el.style.cssText = 'position:fixed;top:1rem;right:1rem;z-index:9999;min-width:280px;';
  el.innerHTML = `<i class="fas fa-${type==='success'?'check-circle':'exclamation-triangle'}"></i> ${msg}`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('ms-MY', { day:'numeric', month:'long', year:'numeric' });
}
