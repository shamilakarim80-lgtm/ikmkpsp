// ============================================================
// TUAH — main.js (Laman Awam)
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  // Set logo on all pages
  setLogos();
  // Mobile nav toggle
  initHamburger();
  // Set active nav link
  setActiveNav();
  // Page-specific init
  const page = document.body.dataset.page;
  if (page === 'home') initHome();
  if (page === 'incubators') initIncubators();
  if (page === 'products') initProducts();
  if (page === 'activities') initActivities();
  if (page === 'achievement') initAchievement();
  if (page === 'partners') initPartners();
  if (page === 'about') initAbout();
});

function setLogos() {
  if (typeof LOGO_TUAH !== 'undefined') {
    document.querySelectorAll('.logo-img').forEach(img => {
      img.src = LOGO_TUAH;
      img.alt = 'Logo TUAH Madu Kelulut';
    });
  }
}

function initHamburger() {
  const btn = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (btn && navLinks) {
    btn.addEventListener('click', () => navLinks.classList.toggle('open'));
    document.addEventListener('click', (e) => {
      if (!btn.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });
  }
}

function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
}

// ---- HOME PAGE ----
function initHome() {
  renderFeaturedProducts();
  renderUpcomingEvents();
  animateCounters();
}

function animateCounters() {
  document.querySelectorAll('[data-counter]').forEach(el => {
    const target = parseInt(el.dataset.counter);
    let count = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      count = Math.min(count + step, target);
      el.textContent = el.dataset.prefix
        ? el.dataset.prefix + count.toLocaleString()
        : count.toLocaleString() + (el.dataset.suffix || '');
      if (count >= target) clearInterval(timer);
    }, 25);
  });
}

function renderFeaturedProducts() {
  const container = document.getElementById('featuredProducts');
  if (!container) return;
  const featured = dataProduk.slice(0, 4);
  container.innerHTML = featured.map(p => `
    <div class="card">
      <div class="card-img-placeholder">${getCategoryEmoji(p.kategori)}</div>
      <div class="card-body">
        <div class="badge badge-gold" style="margin-bottom:0.5rem">${p.kategori}</div>
        <div class="card-title">${p.nama_produk}</div>
        <div class="card-meta">Stok: ${p.stok} ${p.unit} &nbsp;|&nbsp; ⭐ ${p.rating}</div>
        <div class="card-price">RM ${p.harga.toFixed(2)}</div>
      </div>
    </div>
  `).join('');
}

function renderUpcomingEvents() {
  const container = document.getElementById('upcomingEvents');
  if (!container) return;
  const upcoming = dataAktiviti.filter(a => a.status === 'Akan Datang').slice(0, 3);
  container.innerHTML = upcoming.map(a => `
    <div class="achieve-card">
      <div class="achieve-icon">${getEventEmoji(a.jenis)}</div>
      <div class="achieve-body">
        <span class="badge badge-blue" style="margin-bottom:0.3rem">${a.jenis}</span>
        <h4>${a.tajuk}</h4>
        <p><i class="fas fa-calendar"></i> ${formatDate(a.tarikh)} &nbsp;|&nbsp; <i class="fas fa-map-marker-alt"></i> ${a.lokasi}</p>
        <p>${a.penerangan.substring(0, 100)}...</p>
      </div>
    </div>
  `).join('');
}

// ---- INCUBATORS PAGE ----
function initIncubators() {
  renderUsahawan(dataUsahawan);
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      const filtered = filter === 'all' ? dataUsahawan : dataUsahawan.filter(u => u.peringkat === filter);
      renderUsahawan(filtered);
    });
  });
}

function renderUsahawan(list) {
  const container = document.getElementById('usahawanGrid');
  if (!container) return;
  if (list.length === 0) { container.innerHTML = '<p style="color:var(--gray);text-align:center">Tiada rekod ditemui.</p>'; return; }
  container.innerHTML = list.map(u => `
    <div class="profile-card">
      <div class="profile-avatar">${u.nama.charAt(0)}</div>
      <div class="profile-name">${u.nama}</div>
      <div class="profile-program">${u.program} | Sem ${u.semester}</div>
      <span class="badge ${getBadgeClass(u.peringkat)}">${u.peringkat}</span>
      <div style="margin:0.6rem 0;font-size:0.8rem;color:var(--gray)">
        <i class="fas fa-bug"></i> ${u.spesies_lebah}
      </div>
      <div class="profile-stats">
        <div class="profile-stat-item"><strong>${u.jumlah_koloni}</strong><small>Koloni</small></div>
        <div class="profile-stat-item"><strong>RM${u.pendapatan_bulanan.toLocaleString()}</strong><small>/ bulan</small></div>
      </div>
      <div style="margin-top:0.75rem">
        <span class="badge ${u.status_inkubasi==='Aktif'?'badge-green':u.status_inkubasi==='Lulus'?'badge-blue':'badge-gold'}">${u.status_inkubasi}</span>
      </div>
    </div>
  `).join('');
}

// ---- PRODUCTS PAGE ----
function initProducts() {
  renderProduk(dataProduk);
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      const filtered = filter === 'all' ? dataProduk : dataProduk.filter(p => p.kategori === filter);
      renderProduk(filtered);
    });
  });
}

function renderProduk(list) {
  const container = document.getElementById('produkGrid');
  if (!container) return;
  if (list.length === 0) { container.innerHTML = '<p style="color:var(--gray);text-align:center">Tiada produk ditemui.</p>'; return; }
  container.innerHTML = list.map(p => `
    <div class="card">
      <div class="card-img-placeholder">${getCategoryEmoji(p.kategori)}</div>
      <div class="card-body">
        <span class="badge badge-gold" style="margin-bottom:0.5rem">${p.kategori}</span>
        <div class="card-title">${p.nama_produk}</div>
        <div class="card-meta">${p.penerangan.substring(0, 80)}...</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:0.5rem">
          <div class="card-price">RM ${p.harga.toFixed(2)} <small style="font-size:0.72rem;color:var(--gray);font-weight:400">/ ${p.unit}</small></div>
          <small style="color:${p.stok<20?'var(--danger)':'var(--success)'}">Stok: ${p.stok}</small>
        </div>
        <div style="margin-top:0.4rem;font-size:0.8rem">⭐ ${p.rating} / 5.0</div>
      </div>
    </div>
  `).join('');
}

// ---- ACTIVITIES PAGE ----
function initActivities() {
  renderAktiviti(dataAktiviti);
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      let filtered = dataAktiviti;
      if (filter === 'selesai') filtered = dataAktiviti.filter(a => a.status === 'Selesai');
      else if (filter === 'akan') filtered = dataAktiviti.filter(a => a.status === 'Akan Datang');
      renderAktiviti(filtered);
    });
  });
}

function renderAktiviti(list) {
  const container = document.getElementById('aktivitiList');
  if (!container) return;
  container.innerHTML = list.map(a => `
    <div class="achieve-card" style="margin-bottom:1rem">
      <div class="achieve-icon">${getEventEmoji(a.jenis)}</div>
      <div class="achieve-body" style="flex:1">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:0.5rem">
          <div>
            <span class="badge ${a.status==='Selesai'?'badge-success':'badge-info'}" style="margin-bottom:0.3rem">${a.status}</span>
            <span class="badge badge-gold" style="margin-bottom:0.3rem;margin-left:0.3rem">${a.jenis}</span>
            <h4 style="margin-bottom:0.3rem">${a.tajuk}</h4>
          </div>
        </div>
        <p style="margin-bottom:0.3rem"><i class="fas fa-calendar" style="color:var(--gold-dark)"></i> ${formatDate(a.tarikh)} &nbsp; <i class="fas fa-clock" style="color:var(--gold-dark)"></i> ${a.masa}</p>
        <p style="margin-bottom:0.3rem"><i class="fas fa-map-marker-alt" style="color:var(--gold-dark)"></i> ${a.lokasi} &nbsp; <i class="fas fa-users" style="color:var(--gold-dark)"></i> ${a.peserta} peserta</p>
        <p style="margin:0">${a.penerangan}</p>
      </div>
    </div>
  `).join('');
}

// ---- ACHIEVEMENT PAGE ----
function initAchievement() {
  const container = document.getElementById('achievementList');
  if (!container) return;
  container.innerHTML = dataPencapaian.map(a => `
    <div class="achieve-card">
      <div class="achieve-icon">${a.ikon}</div>
      <div class="achieve-body">
        <span class="badge ${a.peringkat==='Antarabangsa'?'badge-info':a.peringkat==='Kebangsaan'?'badge-gold':'badge-success'}" style="margin-bottom:0.4rem">${a.peringkat}</span>
        <h4>${a.tajuk}</h4>
        <p style="margin-bottom:0.3rem;font-size:0.78rem;color:var(--gold-dark);font-weight:600">${a.penerima} &nbsp;|&nbsp; ${a.tahun}</p>
        <p style="margin:0">${a.penerangan}</p>
      </div>
    </div>
  `).join('');
}

// ---- PARTNERS PAGE ----
function initPartners() {
  const container = document.getElementById('partnersGrid');
  if (!container) return;
  const emojiMap = { 'Agensi Kerajaan':'🏛️', 'Lembaga Kewangan':'💳', 'Platform E-Dagang':'🛒', 'Institusi Akademik':'🎓', 'Pihak Berkuasa Tempatan':'🏢', 'Persatuan Industri':'🤝' };
  container.innerHTML = dataRakanStrategik.map(r => `
    <div class="partner-card">
      <div class="partner-logo-box">${emojiMap[r.jenis_rakan] || '🏢'}</div>
      <div class="partner-name">${r.nama}</div>
      <div class="partner-type">${r.jenis_rakan}</div>
      <p style="font-size:0.78rem;color:var(--gray);margin-top:0.5rem">${r.penerangan.substring(0,100)}...</p>
      <div style="font-size:0.72rem;color:var(--gray);margin-top:0.4rem"><i class="fas fa-handshake" style="color:var(--gold-dark)"></i> MOU: ${formatDate(r.tarikh_mou)}</div>
    </div>
  `).join('');
}

// ---- ABOUT PAGE ----
function initAbout() {
  const mentorContainer = document.getElementById('mentorGrid');
  if (mentorContainer) {
    mentorContainer.innerHTML = infoProgram.mentor.map((m, i) => `
      <div class="mentor-card">
        <div class="mentor-avatar"><i class="fas fa-user-tie"></i></div>
        <div class="mentor-name">${m}</div>
        <div class="mentor-role">${i===0?'Ketua Mentor':'Mentor Program'}</div>
      </div>
    `).join('');
  }
  const objContainer = document.getElementById('objektifList');
  if (objContainer) {
    objContainer.innerHTML = infoProgram.objektif.map((o, i) => `
      <div class="mission-item">
        <div class="mission-num">${i+1}</div>
        <div>${o}</div>
      </div>
    `).join('');
  }
}

// ---- HELPERS ----
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('ms-MY', { day:'numeric', month:'long', year:'numeric' });
}

function getCategoryEmoji(kat) {
  const map = { 'Madu Tulen':'🍯', 'Propolis':'💊', 'Bee Pollen':'🌸', 'Beewax':'🕯️', 'Produk Kecantikan':'✨', 'Madu Campuran':'🌿', 'Set Hadiah':'🎁' };
  return map[kat] || '🍯';
}

function getEventEmoji(jenis) {
  const map = { 'Bengkel':'🛠️', 'Seminar':'🎤', 'Lawatan':'🚌', 'Pameran':'🏪', 'Kursus':'📚', 'Majlis':'🎓', 'Forum':'💬', 'Pertandingan':'🏆' };
  return map[jenis] || '📅';
}

function getBadgeClass(peringkat) {
  const map = { 'Maju':'badge-green', 'Pertengahan':'badge-blue', 'Asas':'badge-gold', 'Graduan':'badge-info' };
  return map[peringkat] || 'badge-gray';
}
