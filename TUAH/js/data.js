// ============================================================
// TUAH — Data Dummy
// Sistem Inkubator Keusahawanan Madu Kelulut
// Politeknik Seberang Perai
// ============================================================

// ----------------------------------------------------------
// 1. DATA USAHAWAN / PESERTA INKUBATOR
// ----------------------------------------------------------
const dataUsahawan = [
  {
    id: 1,
    nama: "Muhammad Hafizuddin bin Razali",
    no_matrik: "PSP/22/DPM/001",
    program: "Diploma Pemasaran",
    semester: 4,
    spesies_lebah: "Trigona itama",
    jumlah_koloni: 8,
    lokasi: "Ladang Kelulut Blok A, PSP",
    status_inkubasi: "Aktif",
    peringkat: "Maju",
    tarikh_mula: "2024-01-15",
    pendapatan_bulanan: 2400,
    gambar: "assets/images/usahawan1.jpg",
    bio: "Usahawan kelulut yang berpengalaman dalam penternakan Trigona itama. Telah berjaya menghasilkan madu berkualiti tinggi."
  },
  {
    id: 2,
    nama: "Nurul Izzati binti Kamarul",
    no_matrik: "PSP/22/DAT/015",
    program: "Diploma Teknologi Maklumat",
    semester: 5,
    spesies_lebah: "Trigona thoracica",
    jumlah_koloni: 5,
    lokasi: "Ladang Kelulut Blok B, PSP",
    status_inkubasi: "Aktif",
    peringkat: "Pertengahan",
    tarikh_mula: "2024-02-01",
    pendapatan_bulanan: 1800,
    gambar: "assets/images/usahawan2.jpg",
    bio: "Menggabungkan kemahiran IT dengan keusahawanan kelulut untuk pembangunan platform jualan online."
  },
  {
    id: 3,
    nama: "Ahmad Fariz bin Zulkifli",
    no_matrik: "PSP/23/DAK/008",
    program: "Diploma Akaun",
    semester: 3,
    spesies_lebah: "Trigona laeviceps",
    jumlah_koloni: 4,
    lokasi: "Ladang Kelulut Blok A, PSP",
    status_inkubasi: "Aktif",
    peringkat: "Asas",
    tarikh_mula: "2024-03-10",
    pendapatan_bulanan: 1200,
    gambar: "assets/images/usahawan3.jpg",
    bio: "Memanfaatkan ilmu perakaunan untuk mengurus kewangan perniagaan kelulut dengan sistematik."
  },
  {
    id: 4,
    nama: "Siti Rahmah binti Othman",
    no_matrik: "PSP/22/DKA/022",
    program: "Diploma Kejuruteraan Awam",
    semester: 4,
    spesies_lebah: "Trigona itama",
    jumlah_koloni: 10,
    lokasi: "Ladang Kelulut Blok C, PSP",
    status_inkubasi: "Aktif",
    peringkat: "Maju",
    tarikh_mula: "2024-01-20",
    pendapatan_bulanan: 3200,
    gambar: "assets/images/usahawan4.jpg",
    bio: "Pelopor dalam reka bentuk struktur kotak kelulut yang ergonomik dan mesra penternakan."
  },
  {
    id: 5,
    nama: "Mohd Azrul bin Hassan",
    no_matrik: "PSP/23/DEM/004",
    program: "Diploma Elektronik Mekatronik",
    semester: 2,
    spesies_lebah: "Trigona thoracica",
    jumlah_koloni: 3,
    lokasi: "Ladang Kelulut Blok B, PSP",
    status_inkubasi: "Aktif",
    peringkat: "Asas",
    tarikh_mula: "2024-04-05",
    pendapatan_bulanan: 950,
    gambar: "assets/images/usahawan5.jpg",
    bio: "Membangunkan sistem pemantauan automatik untuk koloni kelulut menggunakan sensor IoT."
  },
  {
    id: 6,
    nama: "Farah Nadia binti Sulaiman",
    no_matrik: "PSP/22/DPM/031",
    program: "Diploma Pemasaran",
    semester: 5,
    spesies_lebah: "Trigona itama",
    jumlah_koloni: 7,
    lokasi: "Ladang Kelulut Blok C, PSP",
    status_inkubasi: "Aktif",
    peringkat: "Maju",
    tarikh_mula: "2024-01-15",
    pendapatan_bulanan: 2750,
    gambar: "assets/images/usahawan6.jpg",
    bio: "Pakar pemasaran digital produk madu kelulut, aktif menjual melalui platform Shopee dan TikTok Shop."
  },
  {
    id: 7,
    nama: "Zulhilmi bin Ramli",
    no_matrik: "PSP/23/DST/011",
    program: "Diploma Sains",
    semester: 3,
    spesies_lebah: "Trigona laeviceps",
    jumlah_koloni: 6,
    lokasi: "Ladang Kelulut Blok A, PSP",
    status_inkubasi: "Aktif",
    peringkat: "Pertengahan",
    tarikh_mula: "2024-02-20",
    pendapatan_bulanan: 1650,
    gambar: "assets/images/usahawan7.jpg",
    bio: "Menjalankan kajian saintifik tentang kualiti madu kelulut tempatan bagi mendapatkan pensijilan."
  },
  {
    id: 8,
    nama: "Nur Hidayah binti Abdul Ghani",
    no_matrik: "PSP/22/DPM/044",
    program: "Diploma Pemasaran",
    semester: 4,
    spesies_lebah: "Trigona itama",
    jumlah_koloni: 9,
    lokasi: "Ladang Kelulut Blok B, PSP",
    status_inkubasi: "Lulus",
    peringkat: "Graduan",
    tarikh_mula: "2023-07-01",
    pendapatan_bulanan: 4100,
    gambar: "assets/images/usahawan8.jpg",
    bio: "Alumni terbaik inkubator yang kini menjalankan perniagaan madu kelulut secara sepenuh masa."
  },
  {
    id: 9,
    nama: "Irfan Haqimi bin Mohd Noor",
    no_matrik: "PSP/24/DKE/002",
    program: "Diploma Kejuruteraan Elektrik",
    semester: 1,
    spesies_lebah: "Trigona thoracica",
    jumlah_koloni: 2,
    lokasi: "Ladang Kelulut Blok C, PSP",
    status_inkubasi: "Baru",
    peringkat: "Asas",
    tarikh_mula: "2024-09-01",
    pendapatan_bulanan: 450,
    gambar: "assets/images/usahawan9.jpg",
    bio: "Peserta baharu yang bersemangat tinggi dalam mempelajari teknik penternakan kelulut moden."
  },
  {
    id: 10,
    nama: "Amirah Syazwani binti Kamarudin",
    no_matrik: "PSP/23/DBP/007",
    program: "Diploma Bahasa Pengaturcaraan",
    semester: 3,
    spesies_lebah: "Trigona itama",
    jumlah_koloni: 5,
    lokasi: "Ladang Kelulut Blok A, PSP",
    status_inkubasi: "Aktif",
    peringkat: "Pertengahan",
    tarikh_mula: "2024-03-01",
    pendapatan_bulanan: 1500,
    gambar: "assets/images/usahawan10.jpg",
    bio: "Membangunkan aplikasi pengurusan ladang kelulut sebagai projek akhir diploma sekaligus perniagaan."
  }
];

// ----------------------------------------------------------
// 2. DATA PRODUK
// ----------------------------------------------------------
const dataProduk = [
  { id: 1, nama_produk: "Madu Kelulut Trigona Itama Tulen", kategori: "Madu Tulen", harga: 85, stok: 48, unit: "botol 250g", penerangan: "Madu kelulut asli spesies Trigona itama, diperam secara semula jadi. Kaya antioksidan dan bersifat anti-radang.", usahawan_id: 1, status: "Aktif", rating: 4.9 },
  { id: 2, nama_produk: "Madu Kelulut Trigona Thoracica Premium", kategori: "Madu Tulen", harga: 75, stok: 32, unit: "botol 250g", penerangan: "Madu kelulut spesies Trigona thoracica dengan rasa masam manis yang menyegarkan. Sesuai untuk diminum terus.", usahawan_id: 2, status: "Aktif", rating: 4.7 },
  { id: 3, nama_produk: "Madu Kelulut Campuran Poliflora", kategori: "Madu Tulen", harga: 65, stok: 60, unit: "botol 250g", penerangan: "Madu kelulut campuran pelbagai spesies dengan kandungan polifenol yang tinggi.", usahawan_id: 3, status: "Aktif", rating: 4.5 },
  { id: 4, nama_produk: "Propolis Kelulut Cecair", kategori: "Propolis", harga: 120, stok: 25, unit: "botol 30ml", penerangan: "Ekstrak propolis tulen dari sarang kelulut Trigona itama. Berkhasiat sebagai antibakteria semula jadi.", usahawan_id: 4, status: "Aktif", rating: 4.8 },
  { id: 5, nama_produk: "Propolis Kelulut Kapsul", kategori: "Propolis", harga: 95, stok: 40, unit: "botol 60 kapsul", penerangan: "Propolis kelulut dalam bentuk kapsul mudah dimakan. Sesuai untuk meningkatkan sistem imun.", usahawan_id: 4, status: "Aktif", rating: 4.6 },
  { id: 6, nama_produk: "Bee Pollen Kelulut Kering", kategori: "Bee Pollen", harga: 55, stok: 35, unit: "pek 100g", penerangan: "Debunga lebah kelulut kering semula jadi. Tinggi protein dan vitamin B kompleks.", usahawan_id: 7, status: "Aktif", rating: 4.4 },
  { id: 7, nama_produk: "Bee Pollen Kelulut Campuran Madu", kategori: "Bee Pollen", harga: 70, stok: 28, unit: "botol 150g", penerangan: "Bee pollen kelulut dicampur madu untuk rasa yang lebih enak dan khasiat berganda.", usahawan_id: 7, status: "Aktif", rating: 4.5 },
  { id: 8, nama_produk: "Lilin Kelulut Asli (Beewax)", kategori: "Beewax", harga: 30, stok: 50, unit: "blok 100g", penerangan: "Lilin semula jadi dari sarang kelulut. Sesuai untuk membuat lilin aromaterapi dan produk kecantikan.", usahawan_id: 5, status: "Aktif", rating: 4.3 },
  { id: 9, nama_produk: "Krim Muka Madu Kelulut", kategori: "Produk Kecantikan", harga: 45, stok: 55, unit: "botol 50g", penerangan: "Krim wajah berasaskan madu kelulut dan beeswax. Melembapkan dan mencerahkan kulit secara semula jadi.", usahawan_id: 6, status: "Aktif", rating: 4.7 },
  { id: 10, nama_produk: "Sabun Madu Kelulut Handmade", kategori: "Produk Kecantikan", harga: 18, stok: 80, unit: "batang 100g", penerangan: "Sabun buatan tangan dengan ekstrak madu kelulut dan minyak pati. Lembut untuk semua jenis kulit.", usahawan_id: 6, status: "Aktif", rating: 4.6 },
  { id: 11, nama_produk: "Madu Kelulut + Halia Hutan", kategori: "Madu Campuran", harga: 90, stok: 20, unit: "botol 250g", penerangan: "Formula khas madu kelulut dicampur halia hutan pilihan. Baik untuk sistem penghadaman dan tenaga.", usahawan_id: 8, status: "Aktif", rating: 4.8 },
  { id: 12, nama_produk: "Madu Kelulut + Kunyit Hitam", kategori: "Madu Campuran", harga: 95, stok: 18, unit: "botol 250g", penerangan: "Gabungan unik madu kelulut dan kunyit hitam organik. Berkhasiat anti-radang dan antioksidan tinggi.", usahawan_id: 8, status: "Aktif", rating: 4.9 },
  { id: 13, nama_produk: "Set Hadiah Madu Kelulut Premium", kategori: "Set Hadiah", harga: 185, stok: 15, unit: "set (3 botol)", penerangan: "Set hadiah eksklusif mengandungi 3 jenis madu kelulut pilihan dalam kotak hadiah cantik. Sesuai untuk hadiah.", usahawan_id: 1, status: "Aktif", rating: 4.9 },
  { id: 14, nama_produk: "Toner Madu Kelulut", kategori: "Produk Kecantikan", harga: 38, stok: 42, unit: "botol 100ml", penerangan: "Toner wajah berasaskan air madu kelulut yang telah ditapis. Menyeimbangkan pH kulit.", usahawan_id: 6, status: "Aktif", rating: 4.5 },
  { id: 15, nama_produk: "Madu Kelulut Bayi (Infant Grade)", kategori: "Madu Tulen", harga: 110, stok: 22, unit: "botol 100g", penerangan: "Madu kelulut gred khas untuk bayi dan kanak-kanak. Telah melalui ujian kualiti ketat dan selamat.", usahawan_id: 10, status: "Aktif", rating: 4.8 }
];

// ----------------------------------------------------------
// 3. DATA JUALAN (30 REKOD)
// ----------------------------------------------------------
const dataJualan = [
  { id: 1, tarikh: "2024-11-01", produk_id: 1, usahawan_id: 1, kuantiti: 3, harga_unit: 85, jumlah: 255, status_bayaran: "Lunas", nama_pembeli: "Dr. Rashidah Mohd Ali", saluran: "Terus" },
  { id: 2, tarikh: "2024-11-02", produk_id: 4, usahawan_id: 4, kuantiti: 2, harga_unit: 120, jumlah: 240, status_bayaran: "Lunas", nama_pembeli: "Hafiz Enterprises Sdn Bhd", saluran: "Online" },
  { id: 3, tarikh: "2024-11-03", produk_id: 10, usahawan_id: 6, kuantiti: 10, harga_unit: 18, jumlah: 180, status_bayaran: "Lunas", nama_pembeli: "Puan Zalina Hassan", saluran: "Online" },
  { id: 4, tarikh: "2024-11-05", produk_id: 13, usahawan_id: 1, kuantiti: 2, harga_unit: 185, jumlah: 370, status_bayaran: "Lunas", nama_pembeli: "Encik Ramli Bakar", saluran: "Pameran" },
  { id: 5, tarikh: "2024-11-06", produk_id: 2, usahawan_id: 2, kuantiti: 4, harga_unit: 75, jumlah: 300, status_bayaran: "Lunas", nama_pembeli: "Klinik Kesihatan Prai", saluran: "Terus" },
  { id: 6, tarikh: "2024-11-07", produk_id: 11, usahawan_id: 8, kuantiti: 3, harga_unit: 90, jumlah: 270, status_bayaran: "Lunas", nama_pembeli: "Puan Norashikin Daud", saluran: "Online" },
  { id: 7, tarikh: "2024-11-08", produk_id: 9, usahawan_id: 6, kuantiti: 5, harga_unit: 45, jumlah: 225, status_bayaran: "Lunas", nama_pembeli: "Butik Cantika Perai", saluran: "Terus" },
  { id: 8, tarikh: "2024-11-10", produk_id: 6, usahawan_id: 7, kuantiti: 6, harga_unit: 55, jumlah: 330, status_bayaran: "Lunas", nama_pembeli: "Kedai Organik Sihat", saluran: "Terus" },
  { id: 9, tarikh: "2024-11-11", produk_id: 12, usahawan_id: 8, kuantiti: 2, harga_unit: 95, jumlah: 190, status_bayaran: "Belum Lunas", nama_pembeli: "Encik Kamarul Zaman", saluran: "Online" },
  { id: 10, tarikh: "2024-11-12", produk_id: 5, usahawan_id: 4, kuantiti: 4, harga_unit: 95, jumlah: 380, status_bayaran: "Lunas", nama_pembeli: "Farmasi Al-Shifa", saluran: "Terus" },
  { id: 11, tarikh: "2024-11-13", produk_id: 3, usahawan_id: 3, kuantiti: 5, harga_unit: 65, jumlah: 325, status_bayaran: "Lunas", nama_pembeli: "Puan Maimunah Ibrahim", saluran: "Pameran" },
  { id: 12, tarikh: "2024-11-14", produk_id: 15, usahawan_id: 10, kuantiti: 2, harga_unit: 110, jumlah: 220, status_bayaran: "Lunas", nama_pembeli: "Encik Faizal Mohd Yusof", saluran: "Online" },
  { id: 13, tarikh: "2024-11-15", produk_id: 1, usahawan_id: 1, kuantiti: 5, harga_unit: 85, jumlah: 425, status_bayaran: "Lunas", nama_pembeli: "Hotel Bayview Butterworth", saluran: "Terus" },
  { id: 14, tarikh: "2024-11-16", produk_id: 8, usahawan_id: 5, kuantiti: 10, harga_unit: 30, jumlah: 300, status_bayaran: "Lunas", nama_pembeli: "Craft Studio Penang", saluran: "Online" },
  { id: 15, tarikh: "2024-11-17", produk_id: 14, usahawan_id: 6, kuantiti: 8, harga_unit: 38, jumlah: 304, status_bayaran: "Lunas", nama_pembeli: "Puan Hidayah Anuar", saluran: "Online" },
  { id: 16, tarikh: "2024-11-18", produk_id: 7, usahawan_id: 7, kuantiti: 4, harga_unit: 70, jumlah: 280, status_bayaran: "Lunas", nama_pembeli: "Pusat Kesihatan Komuniti", saluran: "Terus" },
  { id: 17, tarikh: "2024-11-19", produk_id: 11, usahawan_id: 8, kuantiti: 4, harga_unit: 90, jumlah: 360, status_bayaran: "Lunas", nama_pembeli: "Puan Norlizan Said", saluran: "Online" },
  { id: 18, tarikh: "2024-11-20", produk_id: 4, usahawan_id: 4, kuantiti: 3, harga_unit: 120, jumlah: 360, status_bayaran: "Belum Lunas", nama_pembeli: "Klinik Dr. Siti Fatimah", saluran: "Terus" },
  { id: 19, tarikh: "2024-11-21", produk_id: 2, usahawan_id: 2, kuantiti: 6, harga_unit: 75, jumlah: 450, status_bayaran: "Lunas", nama_pembeli: "Supermarket NSK Perai", saluran: "Terus" },
  { id: 20, tarikh: "2024-11-22", produk_id: 9, usahawan_id: 6, kuantiti: 3, harga_unit: 45, jumlah: 135, status_bayaran: "Lunas", nama_pembeli: "Encik Zulkifli Ahmad", saluran: "Pameran" },
  { id: 21, tarikh: "2024-11-23", produk_id: 13, usahawan_id: 1, kuantiti: 3, harga_unit: 185, jumlah: 555, status_bayaran: "Lunas", nama_pembeli: "Majlis Perbandaran SP", saluran: "Terus" },
  { id: 22, tarikh: "2024-11-24", produk_id: 3, usahawan_id: 3, kuantiti: 4, harga_unit: 65, jumlah: 260, status_bayaran: "Lunas", nama_pembeli: "Puan Rohani Kassim", saluran: "Online" },
  { id: 23, tarikh: "2024-11-25", produk_id: 12, usahawan_id: 8, kuantiti: 3, harga_unit: 95, jumlah: 285, status_bayaran: "Lunas", nama_pembeli: "Pusat Rawatan Tradisional", saluran: "Terus" },
  { id: 24, tarikh: "2024-11-26", produk_id: 15, usahawan_id: 10, kuantiti: 2, harga_unit: 110, jumlah: 220, status_bayaran: "Lunas", nama_pembeli: "Puan Azizah Baharuddin", saluran: "Online" },
  { id: 25, tarikh: "2024-11-27", produk_id: 6, usahawan_id: 7, kuantiti: 5, harga_unit: 55, jumlah: 275, status_bayaran: "Belum Lunas", nama_pembeli: "Restoran Sihat Wellness", saluran: "Terus" },
  { id: 26, tarikh: "2024-11-28", produk_id: 10, usahawan_id: 6, kuantiti: 15, harga_unit: 18, jumlah: 270, status_bayaran: "Lunas", nama_pembeli: "Hamper Ekslusif Sdn Bhd", saluran: "Terus" },
  { id: 27, tarikh: "2024-11-29", produk_id: 1, usahawan_id: 1, kuantiti: 4, harga_unit: 85, jumlah: 340, status_bayaran: "Lunas", nama_pembeli: "Encik Suhaimi Ghazali", saluran: "Online" },
  { id: 28, tarikh: "2024-11-30", produk_id: 5, usahawan_id: 4, kuantiti: 2, harga_unit: 95, jumlah: 190, status_bayaran: "Lunas", nama_pembeli: "Puan Kalsom Osman", saluran: "Terus" },
  { id: 29, tarikh: "2024-11-30", produk_id: 8, usahawan_id: 5, kuantiti: 8, harga_unit: 30, jumlah: 240, status_bayaran: "Lunas", nama_pembeli: "Artisan Market Penang", saluran: "Pameran" },
  { id: 30, tarikh: "2024-11-30", produk_id: 7, usahawan_id: 7, kuantiti: 3, harga_unit: 70, jumlah: 210, status_bayaran: "Belum Lunas", nama_pembeli: "Puan Hamidah Jusoh", saluran: "Online" }
];

// ----------------------------------------------------------
// 4. DATA AKTIVITI & EVENTS (12 AKTIVITI)
// ----------------------------------------------------------
const dataAktiviti = [
  { id: 1, tajuk: "Bengkel Asas Penternakan Kelulut", jenis: "Bengkel", tarikh: "2024-10-05", masa: "9:00 AM - 5:00 PM", lokasi: "Dewan Kuliah A, PSP", penerangan: "Bengkel intensif pengenalan teknik penternakan lebah kelulut untuk peserta baharu. Merangkumi teori dan amali di ladang.", peserta: 25, status: "Selesai", gambar: "assets/images/aktiviti1.jpg" },
  { id: 2, tajuk: "Seminar Pemasaran Digital Produk Madu", jenis: "Seminar", tarikh: "2024-10-18", masa: "2:00 PM - 5:00 PM", lokasi: "Bilik Seminar 1, PSP", penerangan: "Seminar teknik pemasaran digital khusus untuk produk madu kelulut meliputi Shopee, TikTok Shop, dan Instagram.", peserta: 30, status: "Selesai", gambar: "assets/images/aktiviti2.jpg" },
  { id: 3, tajuk: "Lawatan Ladang Kelulut Komersial", jenis: "Lawatan", tarikh: "2024-11-02", masa: "8:00 AM - 4:00 PM", lokasi: "Ladang Kelulut Hutan Wartawan, Kepala Batas", penerangan: "Lawatan sambil belajar ke ladang kelulut komersial bagi mendedahkan peserta kepada amalan industri sebenar.", peserta: 20, status: "Selesai", gambar: "assets/images/aktiviti3.jpg" },
  { id: 4, tajuk: "Ekspo Produk Inkubator PSP 2024", jenis: "Pameran", tarikh: "2024-11-15", masa: "9:00 AM - 6:00 PM", lokasi: "Dewan Utama PSP", penerangan: "Pameran tahunan produk inkubator madu kelulut PSP. Platform untuk peserta mempamerkan dan menjual produk kepada orang ramai.", peserta: 500, status: "Selesai", gambar: "assets/images/aktiviti4.jpg" },
  { id: 5, tajuk: "Kursus Pemprosesan & Pembotolan Madu", jenis: "Kursus", tarikh: "2024-11-22", masa: "9:00 AM - 4:00 PM", lokasi: "Makmal Teknologi Pangan, PSP", penerangan: "Kursus teknik pemprosesan madu yang betul, ujian kualiti asas, dan prosedur pembotolan mengikut piawaian halal.", peserta: 15, status: "Selesai", gambar: "assets/images/aktiviti5.jpg" },
  { id: 6, tajuk: "Bengkel Penghasilan Produk Kecantikan Madu", jenis: "Bengkel", tarikh: "2024-12-05", masa: "9:00 AM - 1:00 PM", lokasi: "Makmal Kimia, PSP", penerangan: "Bengkel membuat produk kecantikan seperti krim muka, sabun dan toner berasaskan madu kelulut.", peserta: 20, status: "Akan Datang", gambar: "assets/images/aktiviti6.jpg" },
  { id: 7, tajuk: "Majlis Graduasi Usahawan Inkubator 2024", jenis: "Majlis", tarikh: "2024-12-12", masa: "10:00 AM - 1:00 PM", lokasi: "Dewan Utama PSP", penerangan: "Majlis perasmian graduasi usahawan yang telah berjaya menamatkan program inkubasi kohort 2024.", peserta: 200, status: "Akan Datang", gambar: "assets/images/aktiviti7.jpg" },
  { id: 8, tajuk: "Forum Usahawan Madu Kelulut Negeri Pulau Pinang", jenis: "Forum", tarikh: "2024-12-19", masa: "9:00 AM - 5:00 PM", lokasi: "Kompleks KOMTAR, Pulau Pinang", penerangan: "Forum peringkat negeri membincangkan cabaran dan peluang industri madu kelulut Malaysia.", peserta: 150, status: "Akan Datang", gambar: "assets/images/aktiviti8.jpg" },
  { id: 9, tajuk: "Latihan Pengurusan Kewangan Usahawan", jenis: "Kursus", tarikh: "2025-01-10", masa: "9:00 AM - 5:00 PM", lokasi: "Bilik Kuliah B, PSP", penerangan: "Latihan asas pengurusan kewangan, perakaunan ringkas, dan perancangan kewangan untuk usahawan kecil.", peserta: 25, status: "Akan Datang", gambar: "assets/images/aktiviti9.jpg" },
  { id: 10, tajuk: "Pameran Antarabangsa Produk Madu Malaysia", jenis: "Pameran", tarikh: "2025-01-25", masa: "9:00 AM - 6:00 PM", lokasi: "MATRADE Exhibition Centre, KL", penerangan: "Penyertaan dalam pameran antarabangsa madu Malaysia bagi mendedahkan produk inkubator PSP kepada pasaran global.", peserta: 1000, status: "Akan Datang", gambar: "assets/images/aktiviti10.jpg" },
  { id: 11, tajuk: "Bengkel Pensijilan Halal & GMP", jenis: "Bengkel", tarikh: "2025-02-07", masa: "9:00 AM - 4:00 PM", lokasi: "Dewan Kuliah A, PSP", penerangan: "Bengkel pemahaman keperluan pensijilan halal JAKIM dan amalan GMP untuk produk madu kelulut.", peserta: 20, status: "Akan Datang", gambar: "assets/images/aktiviti11.jpg" },
  { id: 12, tajuk: "Hackathon Inovasi Produk Kelulut 2025", jenis: "Pertandingan", tarikh: "2025-02-22", masa: "8:00 AM - 6:00 PM", lokasi: "Innovation Hub, PSP", penerangan: "Pertandingan inovasi mencipta produk baharu atau proses pengeluaran inovatif berasaskan kelulut dalam masa 24 jam.", peserta: 60, status: "Akan Datang", gambar: "assets/images/aktiviti12.jpg" }
];

// ----------------------------------------------------------
// 5. DATA PENCAPAIAN & ANUGERAH
// ----------------------------------------------------------
const dataPencapaian = [
  { id: 1, tajuk: "Anugerah Inkubator Terbaik TVET Peringkat Kebangsaan", tahun: 2024, peringkat: "Kebangsaan", penerima: "Program Inkubator Madu Kelulut PSP", penerangan: "Memenangi anugerah inkubator TVET terbaik kategori pertanian/akuakultur peringkat kebangsaan anjuran Kementerian Pendidikan.", ikon: "🏆" },
  { id: 2, tajuk: "Emas — Pertandingan Inovasi Produk Halal 2024", tahun: 2024, peringkat: "Antarabangsa", penerima: "Hafizuddin Razali & Siti Rahmah Othman", penerangan: "Memenangi pingat emas dalam pertandingan inovasi produk halal antarabangsa dengan produk madu kelulut + kunyit hitam.", ikon: "🥇" },
  { id: 3, tajuk: "Usahawan Muda Terbaik MITI 2024", tahun: 2024, peringkat: "Kebangsaan", penerima: "Nur Hidayah binti Abdul Ghani", penerangan: "Diiktiraf sebagai usahawan muda terbaik oleh Kementerian Pelaburan, Perdagangan dan Industri bagi kategori agroteknologi.", ikon: "⭐" },
  { id: 4, tajuk: "Perak — APICTA Awards 2024", tahun: 2024, peringkat: "Antarabangsa", penerima: "Amirah Syazwani & Mohd Azrul Hassan", penerangan: "Meraih pingat perak dalam APICTA Awards kategori pertanian pintar dengan projek sistem pemantauan koloni kelulut IoT.", ikon: "🥈" },
  { id: 5, tajuk: "Anugerah Graduan Kebolehpasaran PSP 2024", tahun: 2024, peringkat: "Politeknik", penerima: "5 Graduan Inkubator Madu Kelulut", penerangan: "Lima orang graduan inkubator madu kelulut menerima anugerah graduan paling boleh pasaran kerana memulakan perniagaan sebelum tamat pengajian.", ikon: "🎓" },
  { id: 6, tajuk: "Sijil Pengesahan Halal JAKIM", tahun: 2024, peringkat: "Kebangsaan", penerima: "4 Produk Inkubator Madu Kelulut PSP", penerangan: "Empat produk utama inkubator madu kelulut PSP berjaya mendapat pensijilan halal JAKIM sebagai jaminan kualiti.", ikon: "✅" },
  { id: 7, tajuk: "Top 10 Inkubator Politeknik Malaysia", tahun: 2023, peringkat: "Kebangsaan", penerima: "Program Inkubator Madu Kelulut PSP", penerangan: "Tersenarai dalam 10 inkubator politeknik terbaik Malaysia oleh Jabatan Pengajian Politeknik dan Kolej Komuniti.", ikon: "🏅" },
  { id: 8, tajuk: "Geran TEKUN Keusahawanan Muda", tahun: 2024, peringkat: "Kebangsaan", penerima: "7 Usahawan Inkubator PSP", penerangan: "Tujuh usahawan inkubator madu kelulut PSP berjaya mendapatkan geran TEKUN Nasional untuk mengembangkan perniagaan.", ikon: "💰" }
];

// ----------------------------------------------------------
// 6. DATA RAKAN STRATEGIK
// ----------------------------------------------------------
const dataRakanStrategik = [
  { id: 1, nama: "MARA (Majlis Amanah Rakyat)", jenis_rakan: "Agensi Kerajaan", logo: "assets/images/logo-mara.png", penerangan: "Kerjasama dalam pembiayaan dan latihan keusahawanan untuk peserta inkubator. Penyediaan geran dan latihan keusahawanan.", tarikh_mou: "2023-03-15", status: "Aktif" },
  { id: 2, nama: "TEKUN Nasional", jenis_rakan: "Lembaga Kewangan", logo: "assets/images/logo-tekun.png", penerangan: "Menyediakan skim pembiayaan mikro khas untuk usahawan muda inkubator madu kelulut PSP.", tarikh_mou: "2023-05-20", status: "Aktif" },
  { id: 3, nama: "Jabatan Pertanian Pulau Pinang", jenis_rakan: "Agensi Kerajaan", logo: "assets/images/logo-jabper.png", penerangan: "Sokongan teknikal dalam teknik penternakan kelulut, ujian kualiti madu, dan latihan pensijilan pertanian.", tarikh_mou: "2023-07-01", status: "Aktif" },
  { id: 4, nama: "Shopee Malaysia", jenis_rakan: "Platform E-Dagang", logo: "assets/images/logo-shopee.png", penerangan: "Menyediakan platform e-dagang percuma dan latihan pemasaran digital untuk peserta inkubator menjual produk online.", tarikh_mou: "2024-01-10", status: "Aktif" },
  { id: 5, nama: "Universiti Sains Malaysia (USM)", jenis_rakan: "Institusi Akademik", logo: "assets/images/logo-usm.png", penerangan: "Kerjasama penyelidikan kualiti madu kelulut dan bimbingan akademik kepada peserta inkubator untuk projek akhir.", tarikh_mou: "2023-09-15", status: "Aktif" },
  { id: 6, nama: "JAKIM (Halal Hub Division)", jenis_rakan: "Agensi Kerajaan", logo: "assets/images/logo-jakim.png", penerangan: "Bimbingan dan fasilitasi permohonan pensijilan halal untuk produk-produk madu kelulut inkubator PSP.", tarikh_mou: "2024-02-28", status: "Aktif" },
  { id: 7, nama: "Majlis Perbandaran Seberang Perai (MPSP)", jenis_rakan: "Pihak Berkuasa Tempatan", logo: "assets/images/logo-mpsp.png", penerangan: "Sokongan dalam penganjuran pameran tempatan, lesen perniagaan, dan promosi produk usahawan PSP kepada komuniti.", tarikh_mou: "2023-11-01", status: "Aktif" },
  { id: 8, nama: "Persatuan Penternak Lebah Malaysia (MAPIA)", jenis_rakan: "Persatuan Industri", logo: "assets/images/logo-mapia.png", penerangan: "Kerjasama dalam jaringan industri, maklum balas pasaran, dan program mentor-mentee dengan penternak berpengalaman.", tarikh_mou: "2024-03-20", status: "Aktif" }
];

// ----------------------------------------------------------
// 7. DATA PERANCANGAN / MILESTONE
// ----------------------------------------------------------
const dataPerancangan = [
  { id: 1, program: "Pengambilan Kohort 2024", sasaran: "Daftar 10 peserta baharu", tarikh_mula: "2024-01-01", tarikh_tamat: "2024-01-31", status: "Selesai", peratusan: 100, catatan: "10/10 peserta berjaya didaftarkan" },
  { id: 2, program: "Latihan Asas Penternakan Kelulut", sasaran: "Semua peserta lulus modul asas", tarikh_mula: "2024-02-01", tarikh_tamat: "2024-03-31", status: "Selesai", peratusan: 100, catatan: "10/10 peserta lulus dengan cemerlang" },
  { id: 3, program: "Penubuhan Koloni Ladang", sasaran: "Minimum 50 koloni aktif di ladang PSP", tarikh_mula: "2024-03-01", tarikh_tamat: "2024-04-30", status: "Selesai", peratusan: 100, catatan: "59 koloni aktif ditubuhkan melebihi sasaran" },
  { id: 4, program: "Pembangunan Produk Pertama", sasaran: "Setiap peserta hasilkan sekurang-kurangnya 1 produk", tarikh_mula: "2024-04-01", tarikh_tamat: "2024-06-30", status: "Selesai", peratusan: 100, catatan: "15 produk unik dibangunkan oleh 10 peserta" },
  { id: 5, program: "Latihan Pemasaran Digital", sasaran: "Semua peserta ada akaun jualan online aktif", tarikh_mula: "2024-06-01", tarikh_tamat: "2024-07-31", status: "Selesai", peratusan: 100, catatan: "10/10 peserta aktif di Shopee dan/atau Instagram" },
  { id: 6, program: "Permohonan Pensijilan Halal", sasaran: "Minimum 4 produk dapat sijil halal", tarikh_mula: "2024-07-01", tarikh_tamat: "2024-09-30", status: "Selesai", peratusan: 100, catatan: "4 produk berjaya mendapat pensijilan halal JAKIM" },
  { id: 7, program: "Sasaran Jualan Kumulatif RM50,000", sasaran: "Jumlah jualan kumulatif cecah RM50,000", tarikh_mula: "2024-01-01", tarikh_tamat: "2024-12-31", status: "Dalam Proses", peratusan: 78, catatan: "Setakat Nov 2024: RM38,900 (78% daripada sasaran)" },
  { id: 8, program: "Ekspo & Pameran (min 3 acara)", sasaran: "Sertai minimum 3 pameran/ekspo", tarikh_mula: "2024-01-01", tarikh_tamat: "2024-12-31", status: "Dalam Proses", peratusan: 67, catatan: "2/3 pameran selesai, 1 lagi pada Disember 2024" },
  { id: 9, program: "Graduasi Usahawan Kohort 2024", sasaran: "Minimum 8 peserta graduasi berjaya", tarikh_mula: "2024-11-01", tarikh_tamat: "2024-12-12", status: "Dalam Proses", peratusan: 60, catatan: "Dijangka 9 daripada 10 peserta memenuhi syarat graduasi" },
  { id: 10, program: "Pengambilan Kohort 2025", sasaran: "Daftar 12 peserta baharu kohort 2025", tarikh_mula: "2024-12-01", tarikh_tamat: "2025-01-31", status: "Belum Mula", peratusan: 0, catatan: "Iklan pengambilan akan dibuka Disember 2024" }
];

// ----------------------------------------------------------
// 8. DATA STATISTIK BULANAN (untuk graf)
// ----------------------------------------------------------
const dataStatistikBulanan = {
  bulan: ["Jan", "Feb", "Mac", "Apr", "Mei", "Jun", "Jul", "Ogos", "Sep", "Okt", "Nov", "Dis"],
  pengeluaran_madu_kg: [12.5, 15.2, 18.0, 22.3, 20.1, 24.5, 28.0, 25.6, 30.2, 33.5, 35.8, 38.0],
  jualan_rm: [1850, 2400, 3200, 4100, 3750, 5200, 6300, 5800, 7100, 8200, 9450, 11200],
  koloni_aktif: [42, 45, 50, 53, 55, 56, 57, 58, 58, 59, 59, 60],
  usahawan_aktif: [8, 8, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10]
};

// ----------------------------------------------------------
// 9. INFO PROGRAM INKUBATOR
// ----------------------------------------------------------
const infoProgram = {
  nama: "Inkubator Keusahawanan Madu Kelulut",
  singkatan: "TUAH",
  institusi: "Politeknik Seberang Perai (PSP)",
  jabatan: "Jabatan Perdagangan & Politeknik",
  pengarah_program: "Dr. Halimah binti Mohd Salleh",
  ketua_mentor: "Encik Shahril bin Mohd Fadzil",
  mentor: ["Encik Shahril bin Mohd Fadzil", "Puan Norhafiza binti Bahar", "Dr. Faizal bin Ahmad Ruslan"],
  tahun_ditubuhkan: 2022,
  kohort_semasa: "Kohort 3 (2024)",
  visi: "Melahirkan usahawan agro-teknologi muda yang berdaya saing dan berinovatif dalam industri madu kelulut Malaysia.",
  misi: [
    "Menyediakan platform inkubasi komprehensif untuk pelajar politeknik dalam bidang keusahawanan madu kelulut.",
    "Membangunkan kemahiran teknikal, keusahawanan, dan pemasaran secara holistik.",
    "Menjalinkan kerjasama strategik dengan industri untuk memperluaskan pasaran produk peserta.",
    "Menghasilkan graduan keusahawanan yang mampu berdiri sendiri selepas tamat pengajian."
  ],
  objektif: [
    "Mendidik peserta dalam teknik penternakan lebah kelulut yang moden dan lestari.",
    "Membangunkan sekurang-kurangnya satu produk bernilai komersial bagi setiap peserta.",
    "Memastikan setiap peserta mencapai jualan minimum RM1,000 sebulan sebelum tamat inkubasi.",
    "Membantu peserta mendapat pensijilan halal dan lesen perniagaan yang sah.",
    "Menghubungkan peserta dengan rakan industri dan pembekal untuk jaringan perniagaan."
  ],
  lokasi_ladang: "Blok A, B & C — Kawasan Ladang PSP, Jalan Permatang Pauh, 13500 Permatang Pauh, Pulau Pinang",
  telefon: "04-575 2000",
  emel: "inkubator.tuah@psp.edu.my",
  laman_web: "www.psp.edu.my/tuah"
};

// ----------------------------------------------------------
// 10. DATA ADMIN (untuk login)
// ----------------------------------------------------------
const dataAdmin = [
  { username: "admin", password: "tuah2024", nama: "Dr. Halimah binti Mohd Salleh", jawatan: "Pengarah Program", gambar: "" },
  { username: "mentor1", password: "mentor123", nama: "Encik Shahril bin Mohd Fadzil", jawatan: "Ketua Mentor", gambar: "" }
];
