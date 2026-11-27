# TUAH — Rancangan Pembangunan Dashboard
## Sistem Inkubator Keusahawanan Madu Kelulut, Politeknik Seberang Perai

---

## Gambaran Keseluruhan

**TUAH** adalah sistem dashboard web berasaskan HTML + CSS + JavaScript tulen (tanpa framework) untuk program Inkubator Keusahawanan Madu Kelulut, Politeknik Seberang Perai. Sistem ini terdiri daripada dua bahagian utama:

1. **Laman Awam** — boleh diakses oleh orang ramai
2. **Panel Pengurusan Admin** — untuk pentadbir program

Semua data akan menggunakan **data dummy JavaScript** (array/objek dalam fail `data.js`) yang boleh digantikan dengan API sebenar pada masa hadapan. Tema warna: **Kuning Emas (#F4A820), Hitam (#1A1A2E), Krim (#FFFDF5)**. Logo akan dimuatkan oleh pengguna kemudian (placeholder digunakan buat masa ini).

---

## Struktur Fail Projek

```
tuah/
├── index.html                    # Laman Awam — Home
├── about.html                    # Laman Awam — About Us
├── incubators.html               # Laman Awam — Our Incubators
├── products.html                 # Laman Awam — Our Products
├── activities.html               # Laman Awam — Activities & Events
├── achievement.html              # Laman Awam — Achievement & Impact
├── partners.html                 # Laman Awam — Strategic Partners
│
├── admin/
│   ├── login.html                # Log masuk admin
│   ├── dashboard.html            # Laman Utama Admin
│   ├── profil-inkubator.html     # Profil Inkubator
│   ├── executive-dashboard.html  # Executive Dashboard
│   ├── produk.html               # Pengurusan Produk
│   ├── jualan.html               # Pengurusan Jualan
│   ├── aktiviti.html             # Pengurusan Aktiviti
│   └── perancangan.html          # Perancangan Inkubator
│
├── css/
│   ├── style.css                 # Styling laman awam
│   └── admin.css                 # Styling panel admin
│
├── js/
│   ├── data.js                   # SEMUA data dummy (satu sumber)
│   ├── main.js                   # Logik laman awam
│   └── admin.js                  # Logik panel admin
│
└── assets/
    ├── logo-placeholder.png      # Placeholder logo TUAH
    └── images/                   # Gambar produk & aktiviti
```

---

## Sub-Tugas

---

### Sub-Tugas 1 — Data Dummy (data.js)
**Status:** [ ] pending

**Intent:**
Cipta satu fail `js/data.js` yang mengandungi semua data dummy untuk keseluruhan sistem. Ini memastikan data konsisten merentas semua halaman.

**Expected Outcomes:**
- Fail `js/data.js` wujud dengan data lengkap untuk semua modul
- Semua halaman lain boleh import dan guna data ini

**Todo List:**
- [ ] Cipta data usahawan (10 orang) dengan medan: id, nama, no_matrik, program, semester, spesies_lebah, jumlah_koloni, lokasi, status_inkubasi, tarikh_mula, gambar
- [ ] Cipta data produk (15 produk) dengan medan: id, nama_produk, kategori, harga, stok, unit, penerangan, usahawan_id, status, gambar
- [ ] Cipta data jualan (30 rekod) dengan medan: id, tarikh, produk_id, usahawan_id, kuantiti, harga_unit, jumlah, status_bayaran, nama_pembeli
- [ ] Cipta data aktiviti (12 aktiviti) dengan medan: id, tajuk, jenis, tarikh, masa, lokasi, penerangan, peserta, status, gambar
- [ ] Cipta data pencapaian/anugerah dengan medan: id, tajuk, tahun, peringkat, penerima, penerangan
- [ ] Cipta data rakan strategik (8 rakan) dengan medan: id, nama, jenis_rakan, logo, penerangan, tarikh_mou
- [ ] Cipta data perancangan/milestone dengan medan: id, program, sasaran, tarikh_mula, tarikh_tamat, status, peratusan
- [ ] Cipta data statistik bulanan (12 bulan) untuk graf pengeluaran madu dan jualan

**Relevant Context:**
- Fail: `js/data.js`
- Data hendaklah realistik untuk konteks madu kelulut Malaysia
- Spesies kelulut: Trigona itama, Trigona thoracica, Trigona laeviceps
- Produk: madu kelulut, propolis, bee pollen, beewax, produk kecantikan berasaskan madu

---

### Sub-Tugas 2 — CSS & Tema (style.css + admin.css)
**Status:** [ ] pending

**Intent:**
Cipta fail CSS untuk laman awam dan panel admin dengan tema warna TUAH yang konsisten.

**Expected Outcomes:**
- `css/style.css` siap dengan styling laman awam (navbar, hero, cards, footer)
- `css/admin.css` siap dengan styling panel admin (sidebar, dashboard cards, jadual)
- Responsive untuk desktop dan tablet
- Tema warna kuning emas dan hitam diterapkan

**Todo List:**
- [ ] Cipta CSS variables untuk warna tema (kuning emas, hitam, krim, perang madu)
- [ ] Styling navbar laman awam (logo, menu, responsive hamburger)
- [ ] Styling hero section, cards, section layouts
- [ ] Styling footer
- [ ] Cipta `css/admin.css` dengan sidebar navigation
- [ ] Styling KPI cards, jadual data, butang CRUD admin
- [ ] Responsive breakpoints (min tablet 768px)

**Relevant Context:**
- Fail: `css/style.css`, `css/admin.css`
- Tiada framework CSS — pure CSS dengan CSS variables
- Chart.js digunakan via CDN untuk graf

---

### Sub-Tugas 3 — Laman Awam (7 halaman)
**Status:** [ ] pending

**Intent:**
Bina 7 halaman laman awam yang boleh diakses orang ramai, menggunakan data dari `data.js`.

**Expected Outcomes:**
- `index.html` — Hero banner, statistik ringkas, produk featured, events terkini
- `about.html` — Latar belakang, visi misi, objektif, pasukan pengurusan
- `incubators.html` — Kad profil usahawan, status inkubasi, jumlah koloni
- `products.html` — Katalog produk dengan kategori, harga, stok
- `activities.html` — Jadual aktiviti, galeri foto, upcoming events
- `achievement.html` — Anugerah, statistik impak, testimoni
- `partners.html` — Logo & profil rakan strategik

**Todo List:**
- [ ] Bina `index.html` dengan hero, stats counter, produk featured, events
- [ ] Bina `about.html` dengan info program dan pasukan
- [ ] Bina `incubators.html` dengan kad usahawan (render dari data.js)
- [ ] Bina `products.html` dengan grid produk dan filter kategori
- [ ] Bina `activities.html` dengan timeline/senarai aktiviti
- [ ] Bina `achievement.html` dengan anugerah dan stats impak
- [ ] Bina `partners.html` dengan logo rakan strategik

**Relevant Context:**
- Navbar dan footer sama untuk semua halaman
- Data diambil dari `js/data.js`
- Fail: semua .html di root folder

---

### Sub-Tugas 4 — Panel Admin (8 halaman)
**Status:** [ ] pending

**Intent:**
Bina panel pengurusan admin dengan sidebar navigasi, semua modul pengurusan, dan executive dashboard dengan graf.

**Expected Outcomes:**
- `admin/login.html` — Borang log masuk (username: admin, password: tuah2024)
- `admin/dashboard.html` — Laman utama dengan shortcut semua modul
- `admin/profil-inkubator.html` — Maklumat program, senarai usahawan, tambah/edit
- `admin/executive-dashboard.html` — KPI cards + 4 graf Chart.js
- `admin/produk.html` — CRUD produk dengan jadual dan modal borang
- `admin/jualan.html` — Rekod jualan, laporan, filter tarikh
- `admin/aktiviti.html` — Jadual aktiviti, tambah/edit aktiviti, galeri
- `admin/perancangan.html` — Milestone program, progress bar, gantt ringkas

**Todo List:**
- [ ] Bina `admin/login.html` dengan validasi JS mudah
- [ ] Bina `admin/dashboard.html` dengan sidebar dan shortcut kad
- [ ] Bina `admin/profil-inkubator.html` dengan jadual usahawan
- [ ] Bina `admin/executive-dashboard.html` dengan 4 KPI cards dan graf Chart.js
- [ ] Bina `admin/produk.html` dengan jadual CRUD dan modal borang
- [ ] Bina `admin/jualan.html` dengan jadual rekod jualan dan ringkasan
- [ ] Bina `admin/aktiviti.html` dengan senarai aktiviti dan status
- [ ] Bina `admin/perancangan.html` dengan milestone dan progress tracker

**Relevant Context:**
- Chart.js via CDN untuk graf dalam executive-dashboard
- Sidebar sama untuk semua halaman admin
- Session simulasi menggunakan localStorage (login state)
- Fail: semua .html dalam folder `admin/`

---

### Sub-Tugas 5 — JavaScript Logik (main.js + admin.js)
**Status:** [ ] pending

**Intent:**
Bina fail JavaScript untuk render data ke halaman, interaksi UI, dan fungsi CRUD dummy.

**Expected Outcomes:**
- `js/main.js` — render data ke laman awam (usahawan, produk, aktiviti)
- `js/admin.js` — fungsi CRUD dummy, chart rendering, login/logout

**Todo List:**
- [ ] Fungsi render kad usahawan di `incubators.html`
- [ ] Fungsi render katalog produk dengan filter di `products.html`
- [ ] Fungsi render aktiviti di `activities.html`
- [ ] Fungsi login/logout dengan localStorage di admin
- [ ] Fungsi render jadual dengan data.js di semua halaman admin
- [ ] Fungsi tambah/edit/padam (CRUD dummy — update array data sahaja)
- [ ] Render 4 Chart.js graf di executive-dashboard (bar, line, pie, doughnut)
- [ ] Fungsi animasi counter untuk statistik di laman home

**Relevant Context:**
- Tiada backend — semua operasi CRUD hanya update data dalam memory
- Chart.js digunakan via CDN
- Fail: `js/main.js`, `js/admin.js`

---

## Susunan Implementasi

```
Sub-Tugas 1 → Sub-Tugas 2 → Sub-Tugas 3 → Sub-Tugas 4 → Sub-Tugas 5
  data.js    →    CSS     →  Laman Awam  →  Panel Admin  →  JS Logik
```

---

## Data Dummy — Ringkasan

| Kategori | Bilangan Rekod |
|---|---|
| Usahawan / Peserta Inkubator | 10 orang |
| Produk Madu Kelulut | 15 produk |
| Rekod Jualan | 30 transaksi |
| Aktiviti & Events | 12 aktiviti |
| Pencapaian & Anugerah | 8 pencapaian |
| Rakan Strategik | 8 rakan |
| Milestone Perancangan | 10 milestone |
| Data Bulanan (graf) | 12 bulan |

---

## Nota Teknikal

- **Logo**: Placeholder digunakan buat masa ini. Pengguna akan gantikan dengan logo TUAH sebenar kemudian.
- **Responsive**: Desktop-first, responsive minimum tablet (768px).
- **Browser Support**: Chrome, Firefox, Edge moden.
- **Chart.js**: Digunakan via CDN `https://cdn.jsdelivr.net/npm/chart.js`
- **Fon**: Google Fonts — Poppins (via CDN)
- **Ikon**: Font Awesome 6 (via CDN)
