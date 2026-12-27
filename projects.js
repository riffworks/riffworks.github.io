window.PORTFOLIO_PROJECTS = [
  {
    id: "siprakom",
    featured: true,
    access: "public",
    accessLabel: "Bisa Diakses",
    name: "SIPRAKOM",
    fullName: "Sistem Informasi Pelayanan Pranata Komputer",
    org: "BDK Bandung",
    category: "IT Ticketing & Layanan Internal",
    summary:
      "Aplikasi web pelaporan kendala IT dan manajemen pekerjaan Tim Pranata Komputer di BDK Bandung. Pegawai dapat melapor dan memantau status tiket, sementara Kasubbag TU mendelegasikan tugas dan tim Prakom mencetak bukti SKP.",
    modules: [
      "Form pelaporan kendala IT (+ Lapor IT)",
      "Pelacakan status tiket secara mandiri",
      "Portal Kasubbag TU & Tim Prakom berproteksi PIN",
      "Delegasi beban kerja, rekap IT Support & cetak bukti SKP"
    ],
    stack: ["Google Apps Script", "Google Sites", "Tema Terang/Gelap"],
    url: "https://sites.google.com/view/siprakom",
    tint: "rgba(250, 214, 230, 0.35)"
  },
  {
    id: "repositori-perpus",
    featured: false,
    access: "public",
    accessLabel: "Bisa Diakses",
    name: "Repositori Perpustakaan",
    fullName: "Repositori Perpustakaan BDK Bandung",
    org: "BDK Bandung",
    category: "Katalog & Arsip Digital",
    summary:
      "Repositori digital untuk laporan aktualisasi, aksi perubahan, dan karya tulis pegawai serta peserta pelatihan. Katalog dan abstrak terbuka untuk publik, sedangkan anggota login Google dapat membaca PDF penuh dan mengunggah karya.",
    modules: [
      "Beranda, Jelajah katalog, pencarian abstrak & Panduan publik",
      "Login Google Anggota untuk baca PDF penuh & daftar bacaan",
      "Unggah karya mandiri dan portal Pengelola perpustakaan",
      "Statistik dokumen terbit, kunjungan, buka dokumen & unduhan"
    ],
    stack: ["GitHub Pages (SPA)", "Google Apps Script", "Google Sign-In"],
    url: "https://bdkbandung.github.io/repo-perpustakaan/",
    tint: "rgba(199, 163, 255, 0.3)"
  },
  {
    id: "santun",
    featured: false,
    access: "public",
    accessLabel: "Bisa Diakses",
    name: "SANTUN",
    fullName: "Sistem Administrasi Tamu Unggul dan Nyaman",
    org: "BDK Bandung",
    category: "Buku Tamu & Analitik",
    summary:
      "Dashboard statistik dan administrasi buku tamu digital BDK Bandung yang terhubung dengan Google Form Buku Tamu. Menyajikan ringkasan kunjungan, grafik klasifikasi tamu, penghitung hemat kertas, ekspor CSV, dan cetak laporan.",
    modules: [
      "Ringkasan KPI kunjungan total, bulanan & rata-rata",
      "Grafik kunjungan bulanan, perbandingan tahunan & bidang tujuan",
      "Penghitung penghematan kertas (Ekoteologi)",
      "Pencarian/filter tamu, Export CSV & Cetak Laporan"
    ],
    stack: ["Google Apps Script", "Google Form", "Google Sheets"],
    url: "https://script.google.com/macros/s/AKfycby3OcS4S-gURj2XMix0SfaOS0pgIoiY6EURMCQsl7hVirMSEmh5klEh4Woij6E1RyjgUw/exec",
    tint: "rgba(255, 209, 168, 0.4)"
  },
  {
    id: "simpel",
    featured: false,
    access: "internal",
    accessLabel: "Internal Instansi",
    name: "SIMPEL",
    fullName: "Sistem Informasi Manajemen Persediaan dan Logistik",
    org: "BDK Bandung",
    category: "Persediaan & Logistik",
    summary:
      "Aplikasi web pengelolaan persediaan, logistik, dan permintaan barang dengan pemisahan Portal Pegawai dan Panel Admin. Mendukung pencatatan barang masuk/keluar, stok opname, kartu stok, hingga manajemen peran Super Admin.",
    modules: [
      "Portal Pegawai untuk pengajuan permintaan barang",
      "Panel Admin: Dashboard, Daftar Barang, Barang Masuk & Keluar",
      "Modul Stok Opname, Laporan Opname & Kartu Stok",
      "Manajemen akun Pegawai & Admin berbasis peran"
    ],
    stack: ["Google Apps Script", "Google Sheets", "Role-Based Access"],
    url: null,
    tint: "rgba(250, 214, 230, 0.35)"
  }
];
