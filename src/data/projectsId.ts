import type { Project } from "@/data/projects";

// Terjemahan Bahasa Indonesia untuk tiap proyek (kunci = slug).
// Field yang tidak diisi di sini otomatis memakai teks Inggris dari data/projects.ts.
export const projectsId: Record<string, Partial<Project>> = {
  "stj-tracker": {
    category: "Mobile · Web · Real-time · Tugas Akhir",
    summary:
      "Sistem pemantauan perjalanan bus dengan pelacakan GPS langsung, estimasi waktu tiba (ETA), dan ketersediaan kursi, terdiri dari aplikasi penumpang, aplikasi kru, dan dashboard admin.",
    role: "Full-stack & Android Developer (proyek mandiri)",
    timeline: "2026 · Tugas akhir Diploma III",
    linkLabel: "Lihat proyek",
    overview:
      "STJ Tracker adalah sistem pemantauan perjalanan terintegrasi untuk PO Sudiro Tungga Jaya, operator bus antarkota, sekaligus topik tugas akhir Diploma III saya. Sistem ini punya tiga modul: aplikasi Android untuk penumpang, aplikasi Android untuk kru bus, dan dashboard web untuk administrator. Sistem memakai database hibrida: Firebase Realtime Database membawa data lokasi dan okupansi secara langsung, sedangkan MySQL, yang dilayani lewat REST API Laravel, menyimpan data master. GPS ponsel kru dikirim ke Firebase sekitar setiap 5 detik dan digambar di Google Maps, sehingga penumpang dan operator bisa melihat posisi bus, kapan bus tiba, dan berapa kursi yang tersisa.",
    problem:
      "GPS tracker perangkat keras milik operator hanya menunjukkan posisi bus kepada manajemen dan tidak terhubung dengan data kabin seperti jumlah penumpang. Penumpang tidak bisa melihat di mana busnya, kapan tiba, atau berapa kursi tersisa, dan manajemen tidak punya satu tampilan yang menggabungkan posisi dan okupansi selama bus masih di jalan.",
    features: [
      {
        title: "Pelacakan GPS langsung",
        description:
          "Aplikasi kru mengirim koordinat GPS dan kecepatan ke Firebase Realtime Database kira-kira setiap 5 detik. Dashboard dan aplikasi penumpang menampilkan bus di Google Maps secara real-time.",
      },
      {
        title: "ETA dan ketersediaan kursi",
        description:
          "Penumpang melihat estimasi waktu tiba, sisa kursi, dan kecepatan bus yang dipilih. ETA memakai sisa jarak jalan dari Google Directions API dan kecepatan bus saat ini (t = s / v). Okupansi diperbarui oleh kru.",
      },
      {
        title: "Aplikasi kru (STJ Kru Tracker)",
        description:
          "Kru masuk dengan ID pengemudi, memilih bus dan rute, memulai dan mengakhiri perjalanan, mengatur status lalu lintas (lancar, macet, mogok), dan menyesuaikan jumlah penumpang dengan tombol + dan −. Ringkasan perjalanan ditampilkan saat perjalanan selesai.",
      },
      {
        title: "Aplikasi penumpang",
        description:
          "Peta tanpa login tempat penumpang mencari bus berdasarkan nama, plat nomor, rute, atau kelas, lalu mengetuk penanda untuk melihat ETA, ketersediaan kursi, dan kecepatan.",
      },
      {
        title: "Dashboard admin",
        description:
          "Dashboard web Laravel untuk mengelola bus, rute, tarif, akun kru, dan pengguna, memantau bus aktif di peta langsung, serta meninjau riwayat perjalanan dan laporan pendapatan.",
      },
    ],
    contributions: [
      "Membangun seluruh sistem sendirian: desain database, REST API, dashboard web, dan kedua aplikasi Android.",
      "Merancang database hibrida: Firebase Realtime Database untuk lokasi dan okupansi, MySQL untuk data master dan arsip perjalanan yang sudah selesai (termasuk jejak GPS tiap perjalanan).",
      "Membangun dashboard admin Laravel dan REST API berpengaman token yang dipakai aplikasi kru untuk login dan persiapan perjalanan, dengan kata sandi yang di-hash Bcrypt.",
      "Mengembangkan aplikasi Android kru dan penumpang dengan Kotlin, lengkap dengan pengiriman GPS, rendering peta langsung, dan fitur ETA.",
      "Menguji seluruh 15 kebutuhan fungsional dengan Black Box Testing (semua lulus) dan mengukur interval pembaruan, latensi sinkronisasi, dan akurasi ETA.",
      "Men-deploy dashboard ke VPS dengan domain sendiri dan HTTPS, serta menyiapkan Android App Bundle bertanda tangan untuk aplikasi penumpang guna pengujian internal Google Play.",
    ],
    challenges: [
      "Pembaruan lokasi bergantung pada sinyal seluler ponsel kru: 94% pembaruan tiba dalam 5–10 detik, dengan satu jeda 13 detik pada koneksi yang tidak stabil.",
      "ETA berdasarkan kecepatan sesaat terganggu ketika bus berhenti sebentar. Satu titik uji meleset +6 menit, meski rata-rata galatnya 1,57 menit (batas: 5 menit).",
      "Okupansi diinput manual oleh kru, karena sistem tidak memakai sensor penghitung penumpang.",
    ],
    learnings: [
      "Database hibrida bekerja dengan baik: Firebase untuk data real-time yang cepat (rata-rata latensi sinkronisasi 1,58 detik terhadap target 3 detik) dan MySQL sebagai sumber kebenaran tunggal.",
      "Sistem real-time hanya seandal jaringan di perangkat yang mengirim datanya, jadi kasus tepi perlu diuji di lapangan, bukan hanya di laboratorium.",
      "Kecepatan sesaat adalah masukan yang lemah untuk ETA. Rata-rata bergerak akan lebih stabil.",
    ],
    screenshotCaptions: ["Login Admin", "Pemantauan rute", "Aplikasi kru", "Aplikasi penumpang"],
  },

  "kasbon-online": {
    category: "Aplikasi Web · Magang",
    summary:
      "Sistem kasbon (uang muka) berbasis web dengan modul surat perintah perjalanan dinas (SPPD), persetujuan multi-level, dan dokumen PDF otomatis, dibangun saat magang.",
    role: "Developer (Magang)",
    timeline: "Jul — Des 2025",
    overview:
      "Kasbon Online adalah aplikasi web internal di PT INKA Multi Solusi, dibangun di divisi HR dan Risk Management (TI). Saya mengerjakan modul SPPD (Surat Perintah Perjalanan Dinas), yang mendigitalkan seluruh prosesnya: karyawan mengajukan perjalanan dengan kasbon opsional, pengajuan melewati 5 atau 6 level persetujuan sesuai hierarki jabatan perusahaan, dan sistem menghasilkan dokumen PDF resmi dengan tanda tangan kode QR. Notifikasi dikirim lewat email dan pop-up WhatsApp (wa.me). Sistem menjalani user acceptance test selama sebulan di akhir magang, menjelang rilis resmi yang direncanakan awal 2026.",
    problem:
      "Surat perintah perjalanan dinas masih diisi di atas kertas dan membutuhkan tanda tangan basah dari pejabat yang sering tidak berada di kantor, sehingga dokumen tersangkut dan karyawan berisiko berangkat tanpa surat perintah yang sah. Biaya perjalanan dihitung manual berdasarkan tarif lumpsum yang berbeda menurut golongan jabatan dan tujuan, sehingga rawan salah hitung.",
    features: [
      {
        title: "SPPD dengan kasbon opsional",
        description:
          "Satu formulir untuk detail perjalanan, peserta, dan biaya uang harian, dengan opsi \"Include Kasbon\". Biaya dihitung otomatis dari golongan jabatan dan tujuan, mendukung multi-mata uang (Rupiah, Dolar, Yen, Euro, Ringgit) dan lampiran file.",
      },
      {
        title: "Persetujuan multi-level",
        description:
          "Persetujuan mengikuti hierarki jabatan organisasi di 5 atau 6 level. Kepala Divisi Keuangan menentukan apakah pengajuan ke Direktur atau langsung ke Kasir. Level staf anggaran mencatat disposisi anggaran (dana tersedia, terpakai, dan sisa).",
      },
      {
        title: "Notifikasi email dan WhatsApp",
        description:
          "Email berbasis event dikirim lewat antrean di setiap langkah (diajukan, diteruskan, disetujui, ditolak, disetujui penuh), ditambah pop-up yang membuka pesan WhatsApp siap kirim ke approver yang tepat.",
      },
      {
        title: "Dokumen PDF dengan tanda tangan QR",
        description:
          "Menghasilkan formulir SPPD, rincian biaya uang harian, dan formulir kasbon sebagai PDF A4. Kode QR untuk setiap approver dan peserta mengarah ke halaman verifikasi, dan nomor dokumen berurutan seperti 001/SPPD/X/2025 diberikan otomatis.",
      },
      {
        title: "Integrasi data karyawan",
        description:
          "Mencari karyawan berdasarkan NIP atau nama dari database e-office perusahaan yang terpisah, sehingga setiap pengajuan terhubung dengan data karyawan yang valid.",
      },
      {
        title: "Dashboard, laporan, dan penerimaan dana",
        description:
          "DataTables sisi server dengan filter status, periode, dan kasbon, dashboard statistik persetujuan, serta laporan dengan unduhan lampiran. Setelah persetujuan akhir, pemohon mengonfirmasi bahwa dana sudah diterima.",
      },
    ],
    contributions: [
      "Merancang database relasional untuk SPPD, peserta, rincian uang harian dan kasbon, log persetujuan, serta data master tarif dan mata uang.",
      "Membangun mesin persetujuan di Laravel, dengan routing dinamis antara 5 dan 6 level, level persetujuan berperan ganda (Direktur atau Kasir), dan kontrol akses berbasis izin.",
      "Mengimplementasikan notifikasi email dengan event dan queue Laravel, serta pop-up WhatsApp (wa.me) dengan pemilihan penerima.",
      "Membangun pembuatan PDF dengan DOMPDF dan tanda tangan digital kode QR, penomoran dokumen otomatis yang aman untuk permintaan bersamaan, serta dashboard DataTables di AdminLTE 3.",
      "Menguji alur persetujuan penuh, izin akses, dan hasil PDF, memperbaiki bug seperti log persetujuan yang usang sebelum routing, dan menjalankan UAT selama sebulan bersama pembimbing lapangan, tim TI, dan pengguna dari beberapa divisi.",
    ],
    challenges: [
      "Proses persetujuan yang sebenarnya jauh lebih kompleks daripada penjelasan lisan pembimbing lapangan, dan routing dinamis 5–6 level memaksa perubahan mendasar pada logika program.",
      "Banyak revisi dari pengguna dan klien, seperti memindahkan kolom antar level persetujuan, menghapus kolom tanggal, dan menambah rincian kasbon yang bisa diedit.",
      "Pengguna belum terbiasa dengan sistem digital yang kompleks, sehingga saya harus menjaga antarmuka tetap sederhana sementara logika di baliknya rumit.",
    ],
    learnings: [
      "Pengerjaan iteratif yang digerakkan oleh umpan balik dan demo rutin menjaga sistem tetap sejalan dengan alur bisnis dan hierarki jabatan yang sebenarnya.",
      "User acceptance testing yang nyata memunculkan kebutuhan yang tidak pernah tertangkap dalam spesifikasi.",
      "Aturan bisnis yang kompleks menuntut perancangan data dan izin akses yang cermat sejak awal.",
    ],
    screenshotCaptions: ["Halaman login", "Dashboard", "Formulir SPPD", "Persetujuan dan PDF"],
  },

  "customer-complaint": {
    category: "Aplikasi Web · Freelance",
    summary:
      "Platform Laravel + Filament tempat pelanggan mengajukan, melacak, dan menyelesaikan komplain produk dengan alur investigasi, tindakan korektif, dan persetujuan multi-level.",
    role: "Freelance Full-Stack Developer",
    timeline: "Agu 2026",
    overview:
      "Customer Complaint System adalah proyek freelance yang saya terima melalui karyawan PT INKA Multi Solusi, dibangun dengan Laravel 13 dan Filament, terbagi menjadi panel Customer dan panel Admin. Pelanggan mengajukan komplain dengan detail produk dan lampiran pendukung; tim admin kemudian menyelidiki, mencatat tindakan korektif, dan mengarahkan kasus melalui proses persetujuan terstruktur sebelum pelanggan mengonfirmasi penyelesaian. Setiap komplain yang ditutup menghasilkan laporan PDF dengan tanda tangan verifikasi berkode QR.",
    problem:
      "Komplain pelanggan atas produk yang sudah dikirim dicatat secara informal, tanpa satu catatan pun tentang investigasi komplain, tindakan korektif yang diambil, atau siapa yang menyetujui penutupannya. Tidak ada cara terstruktur untuk memastikan setiap tahap — investigasi, perbaikan, dan persetujuan multi-departemen — benar-benar selesai dan terdokumentasi sebelum komplain dinyatakan selesai, dan pelanggan tidak punya cara resmi untuk mengonfirmasi hasilnya.",
    features: [
      {
        title: "Pengajuan komplain pelanggan",
        description:
          "Pelanggan mengisi detail produk, nomor kontrak, dan satu atau lebih item komplain (nomor produk, komponen/unit, dan deskripsi), dengan setiap kolom wajib divalidasi agar komplain tidak bisa diajukan tidak lengkap, ditambah lampiran pendukung yang wajib.",
      },
      {
        title: "Alur investigasi admin",
        description:
          "Admin mencatat detail investigasi (masa garansi, referensi proyek, penyelidik) dan temuan, dengan setiap langkah membutuhkan catatan dan lampiran sendiri sebelum bisa lanjut.",
      },
      {
        title: "Pelacakan tindakan korektif",
        description:
          "Satu langkah khusus mencatat akar masalah dan tindakan korektif yang diambil, siapa yang melakukannya, dan bukti pendukung, sehingga tercipta jejak sebelum/sesudah yang jelas untuk setiap komplain.",
      },
      {
        title: "Persetujuan multi-departemen & penutupan",
        description:
          "Menutup komplain membutuhkan persetujuan lintas departemen (quality control, engineering, commercial) sebelum dikirim kembali ke pelanggan untuk konfirmasi akhir.",
      },
      {
        title: "Setuju/tolak pelanggan dengan siklus revisi",
        description:
          "Pelanggan dapat menyetujui solusi untuk menutup kasus, atau menolaknya dengan catatan dan lampiran yang menjelaskan alasannya. Penolakan otomatis membuka kasus revisi baru yang terhubung dan membawa data terkait, sehingga admin melanjutkan tepat dari titik kasus awal alih-alih memulai dari nol — sementara kasus revisi ditutup lewat sistem begitu tindakan diulang, alih-alih masuk lagi ke siklus setuju/tolak tanpa batas.",
      },
      {
        title: "Laporan PDF dengan verifikasi QR",
        description:
          "Setiap komplain yang ditutup menghasilkan laporan PDF resmi, dengan kode QR untuk memverifikasi keaslian dokumen.",
      },
    ],
    contributions: [
      "Merancang skema database yang menghubungkan komplain, catatan investigasi, tindakan korektif, persetujuan, lampiran, dan relasi komplain asli ke revisi.",
      "Membangun kedua panel Filament (Customer dan Admin) yang mencakup pengajuan, investigasi, tindakan korektif, persetujuan multi-departemen, dan penutupan.",
      "Mengimplementasikan alur tolak-dan-revisi: pembuatan otomatis komplain revisi yang terhubung saat pelanggan menolak, membawa data sebelumnya yang relevan dan menampilkan alasan penolakan sebelumnya kepada admin.",
      "Menegakkan kolom wajib dan lampiran wajib di setiap tahap alur, dari pengajuan awal sampai persetujuan akhir.",
      "Membangun pembuatan laporan PDF dengan verifikasi kode QR untuk komplain yang ditutup.",
    ],
    challenges: [
      "Alur awal memungkinkan komplain ditolak, direvisi, dan dikirim ulang untuk persetujuan tanpa batas, tanpa kondisi berhenti — saya harus mendesain ulang jalur revisi agar komplain yang direvisi ditutup otomatis alih-alih kembali melewati persetujuan pelanggan.",
      "Menjaga admin tetap paham konteks saat mengambil kasus revisi, karena konteks penolakan (siapa yang menolak, alasannya, dan buktinya) awalnya hanya ada di catatan komplain lama yang sudah ditutup.",
      "Membuat hampir setiap kolom di dua panel dan beberapa formulir multi-langkah menjadi wajib tanpa membuat formulir rawan salah atau membingungkan saat diisi berurutan.",
    ],
    learnings: [
      "Alur kerja dengan siklus tolak-dan-ulang butuh kondisi keluar yang eksplisit sejak awal, kalau tidak, akhirnya akan muncul sebagai siklus tak terbatas begitu bertemu pemakaian nyata.",
      "Membawa konteks ke depan (seperti alasan penolakan sebelumnya) lewat record yang terhubung sama pentingnya dengan logika alurnya — tanpa itu, orang berikutnya dalam alur bekerja dengan mata tertutup.",
      "Perubahan bertahap dengan tinjau-sebelum-eksekusi cocok untuk alur bisnis yang sedang berjalan: menganalisis perubahan perilaku secara tepat sebelum menyentuh kode menghindarkan rusaknya bagian alur yang sudah sesuai dengan cara kerja perusahaan.",
    ],
    screenshotCaptions: ["Login User", "Dashboard User", "Login Admin", "Dashboard Admin"],
  },

  "food-ordering-ims": {
    category: "Aplikasi Web · Kolaborasi",
    summary:
      "Sistem manajemen pemesanan makanan dengan izin multi-peran, dibangun sebagai kolaborasi bersama sesama peserta magang.",
    role: "Full-Stack Developer (Kolaborasi)",
    timeline: "Jan — Feb 2026",
    overview:
      "Sistem manajemen pemesanan makanan yang dibangun bersama sesama peserta magang: backend Laravel yang terpisah dipasangkan dengan frontend Vite + React tersendiri berbasis shadcn/ui. Sistem ini menangani banyak peran — termasuk vendor — masing-masing dengan akses dan izin yang terbatas pada lingkupnya.",
    problem:
      "Pencatatan pemesanan makanan masih dikelola manual di spreadsheet, tanpa sistem di baliknya — input data, pelacakan, dan pelaporan semuanya bergantung pada seseorang yang memperbarui spreadsheet secara manual.",
    features: [
      {
        title: "Akses multi-peran dengan akun vendor",
        description:
          "Berbagai peran pengguna, termasuk vendor, masing-masing dibatasi pada izinnya sendiri di dalam sistem.",
      },
      {
        title: "Ekspor spreadsheet otomatis",
        description:
          "Menghasilkan laporan spreadsheet otomatis dari data sistem, diformat sesuai template perusahaan yang sudah ada, menggantikan pemeliharaan spreadsheet manual.",
      },
    ],
    contributions: [
      "Mengerjakan sistem izin multi-peran yang mencakup berbagai tipe pengguna, termasuk vendor.",
      "Mendiagnosis dan memperbaiki masalah izin ekspor vendor yang membuat peran yang salah bisa mengakses fungsi ekspor.",
    ],
    challenges: [
      "Membuat ekspor spreadsheet otomatis sesuai persis dengan template perusahaan yang ada, agar hasilnya dapat menggantikan spreadsheet manual tanpa mengganggu cara data tersebut dibaca dan dipakai.",
    ],
    learnings: [
      "Bekerja dengan arsitektur terpisah — backend Laravel yang terpisah dari frontend Vite + React berbasis shadcn/ui — alih-alih setup Inertia yang menyatu.",
    ],
    screenshotCaptions: ["Login", "Dashboard Admin", "Verifikasi Pesanan", "Export Excel"],
  },
  "monitoring-gudang": {
    title: "Sistem Monitoring Gudang",
    category: "IoT · Tugas Kuliah",
    role: "Mahasiswa (UAS Internet of Things)",
    timeline: "2025",
    summary:
      "Sistem monitoring gudang berbasis ESP32 yang membaca suhu, kelembapan, level gas, dan gerakan, menyimpan data ke Firebase, dan memberi peringatan lewat Telegram.",
    overview:
      "Proyek UAS mata kuliah Internet of Things. ESP32 membaca sensor DHT22, MQ-9, dan PIR setiap beberapa detik, lalu mengirim data dan status gudang ke Firebase Realtime Database lewat WiFi. Pesan peringatan dikirim ke bot Telegram.",
    features: [
      { title: "Dashboard web real-time", description: "Kartu sensor, status gudang, grafik suhu dan kelembapan, serta log aktivitas yang dibaca langsung dari Firebase." },
      { title: "Suhu dan kelembapan", description: "Sensor DHT22 memantau kondisi dan menandai suhu atau kelembapan tinggi." },
      { title: "Level gas", description: "Sensor MQ-9 membaca level gas di area penyimpanan." },
      { title: "Deteksi gerakan", description: "Sensor PIR melaporkan aktivitas di dalam gudang." },
      { title: "Peringatan Telegram", description: "Pesan peringatan memuat data sensor dan status terkini." },
    ],
    screenshotCaptions: ["Dashboard web", "Gambaran sistem"],
  },
  "executive-dashboard": {
    category: "Aplikasi Web · Proyek",
    summary:
      "Pembuat dashboard yang mengubah data Excel menjadi widget grafik yang bisa diatur, dengan ekspor XLSX dan CSV.",
    role: "Full-Stack Developer",
    overview:
      "Executive Dashboard adalah aplikasi web yang saya bangun sendiri untuk mengubah data spreadsheet menjadi dashboard. Pengguna mengimpor file Excel, memilih kolom yang dipakai, lalu menyusun dashboard dari widget grafik tanpa menulis kode. Backend memakai Laravel 13 dan antarmukanya aplikasi React dengan shadcn/ui.",
    features: [
      { title: "Impor Excel", description: "Unggah file Excel dan simpan riwayat impor, dengan setiap baris tersimpan untuk dibaca dashboard." },
      { title: "Widget grafik yang bisa diatur", description: "Widget scorecard, grafik batang, dan grafik lingkaran, masing-masing diatur dari kolom hasil impor." },
      { title: "Builder berbasis jenis grafik", description: "Builder dimulai dengan memilih jenis grafik, lalu memandu pengguna mengisi kolom yang dibutuhkan, dengan pemilih kolom ala Excel." },
      { title: "Ekspor", description: "Ekspor data dan hasilnya ke XLSX atau CSV." },
      { title: "Format angka Indonesia", description: "Angka dan mata uang mengikuti format Indonesia, sehingga mudah dibaca pengguna lokal." },
    ],
    contributions: [
      "Membangun backend Laravel untuk autentikasi, impor Excel, dan riwayat impor.",
      "Menulis ulang dashboard builder menjadi antarmuka React modular dengan alur berbasis jenis grafik dan pemilih kolom kustom.",
      "Mengimplementasikan widget grafik serta ekspor XLSX dan CSV.",
    ],
    screenshotCaptions: ["Dashboard dengan grafik langsung", "Impor Excel", "Pembuat grafik"],
  },
  "dapur-malika": {
    category: "Aplikasi Web · Tugas Kuliah",
    summary:
      "Website company profile usaha katering dengan menu, galeri, formulir kontak, panel admin, dan pemesanan langsung lewat WhatsApp.",
    role: "Full-Stack Developer",
    timeline: "Mar — Apr 2025",
    overview:
      "Dapur Malika adalah proyek mata kuliah Proyek TI, di mana setiap mahasiswa harus mencari klien nyata sendiri. Saya menemukan sebuah usaha katering dan membangun website company profile-nya sebagai full-stack developer. Pengunjung melihat menu dan galeri lalu memesan langsung lewat WhatsApp, sedangkan pemilik mengelola semuanya dari panel admin.",
    problem:
      "Usaha katering ini belum punya website sendiri, sehingga pelanggan tidak bisa melihat menu dan foto dalam satu tempat, dan pesanan masuk lewat pesan yang tersebar.",
    features: [
      { title: "Halaman publik", description: "Halaman beranda, menu, galeri, tentang, dan kontak yang memperkenalkan usaha." },
      { title: "Pemesanan langsung lewat WhatsApp", description: "Pelanggan memilih item dari menu dan situs membuka pesan WhatsApp berisi pesanan yang sudah tersusun." },
      { title: "Menu dengan kategori", description: "Item menu dikelompokkan per kategori, dengan penanda untuk menu populer." },
      { title: "Panel admin", description: "Login aman dengan reset kata sandi, dashboard, pengelolaan profil, serta tambah, ubah, dan hapus untuk menu dan galeri." },
      { title: "Formulir kontak", description: "Pengunjung bisa mengirim pesan ke pemilik dari halaman kontak." },
    ],
    contributions: [
      "Mencari klien sendiri dan mengumpulkan kebutuhan.",
      "Merancang database serta membangun backend Laravel dan panel admin.",
      "Membangun halaman publik dan alur pemesanan lewat WhatsApp.",
    ],
    screenshotCaptions: ["Halaman beranda", "Halaman tentang", "Tampilan ponsel"],
  },
  "bom-online": {
    category: "Aplikasi Web · Magang",
    summary:
      "Sistem pengelolaan Bill of Material dengan master data, persetujuan dua level, dan laporan PDF, dibangun pada dua bulan pertama magang saya.",
    role: "Developer (Magang)",
    timeline: "Jul — Agu 2025",
    overview:
      "BOM Online adalah proyek pertama saya di PT INKA Multi Solusi, dibangun pada dua bulan pertama magang. Aplikasi web ini dipakai untuk membuat dan mengelola Bill of Material (BOM): daftar material yang dibutuhkan sebuah proyek. Proyek ini belum sempat dipakai sampai magang selesai, dan pengalamannya saya bawa ke Kasbon Online.",
    features: [
      { title: "Pengelolaan Bill of Material", description: "Membuat BOM dengan nomor dokumen otomatis, proyek, revisi, jenis dokumen, dan daftar material." },
      { title: "Master data", description: "Mengelola kode material, satuan, proyek, revisi, dan jenis dokumen." },
      { title: "Persetujuan dua level", description: "BOM diajukan, lalu disetujui atau ditolak di dua level, masing-masing dengan catatan." },
      { title: "Laporan PDF dan kode QR", description: "Membuat laporan BOM dalam PDF, dengan kode QR untuk tiap pengguna." },
      { title: "Kontrol akses", description: "Grup pengguna dan izin menentukan halaman dan aksi yang boleh dipakai, serta reset kata sandi lewat email." },
    ],
    contributions: [
      "Membangun aplikasi Laravel: master data, pembuatan BOM, dan alur persetujuan.",
      "Mengimplementasikan sistem grup pengguna dan izin, dengan DataTables untuk daftar data.",
      "Membuat laporan PDF dengan DOMPDF.",
    ],
    screenshotCaptions: ["Daftar BOM dan status", "Membuat BOM", "Detail BOM dan riwayat persetujuan"],
  },
  "mawmaw-donut": {
    category: "Aplikasi Web · Project",
    summary:
      "Website toko donat dengan katalog produk dan panel admin Filament. Proyek Laravel pertama saya, dibuat untuk mencoba Filament.",
    role: "Developer (Proyek Pribadi)",
    timeline: "Apr 2026",
    linkLabel: "Lihat di GitHub",
    overview:
      "MawMaw Donut adalah proyek pribadi: website satu halaman untuk toko donat, dengan katalog yang bisa dikelola pemilik tanpa menyentuh kode. Ini aplikasi web Laravel pertama saya sekaligus pertama kali memakai Filament, jadi saya memakainya untuk belajar bagaimana panel admin melengkapi situs publik. Toko ini punya bagian Beranda, Tentang Kami, Katalog Produk, dan Kontak, dan setiap tombol pesan mengarah ke WhatsApp.",
    features: [
      { title: "Situs publik satu halaman", description: "Bagian hero, Tentang Kami, Katalog Produk, dan Kontak dalam satu halaman, dengan tombol WhatsApp di navbar dan hero." },
      { title: "Katalog per kategori", description: "Produk aktif dikelompokkan di bawah kategorinya, masing-masing dengan foto, harga, dan deskripsi singkat." },
      { title: "Panel admin Filament", description: "Panel berlogin di /admin untuk mengelola kategori, produk, dan akun admin, lengkap dengan pencarian, filter, dan unggah gambar." },
      { title: "Profil usaha yang mudah diubah", description: "Nama toko, tagline, teks Tentang Kami, dan kontak ada di satu berkas konfigurasi, jadi mudah diperbarui." },
    ],
    contributions: [
      "Merancang database kategori, produk, dan admin, serta membangun model dan relasi Laravel.",
      "Membangun resource Filament untuk kategori, produk, dan akun admin, beserta widget dashboard.",
      "Membangun situs publik satu halaman dengan Blade dan menghubungkan katalog ke database.",
    ],
    screenshotCaptions: ["Halaman beranda", "Katalog produk per kategori", "Pengelolaan produk di Filament"],
  },
  "sunday-date": {
    category: "Aplikasi Web · Project",
    summary:
      "Undangan web mobile-first untuk mengajak orang tercinta jalan, lengkap dengan jadwal hari itu, langkah demi langkah.",
    role: "Developer (Proyek Pribadi)",
    timeline: "Jun 2026",
    linkLabel: "Lihat di GitHub",
    overview:
      "Sunday Date adalah proyek pribadi: website undangan untuk orang tercinta, dengan rencana hari itu disusun sebagai jadwal. Bukan sekadar pesan biasa, undangan ini dibuka seperti cerita singkat yang diketuk satu per satu, dari pembuka, pertanyaan, rencana pagi dan malam, sampai catatan penutup. Semua teks, tanggal, dan jadwal diambil dari satu berkas konfigurasi, jadi situs yang sama bisa dipakai ulang untuk undangan lain.",
    features: [
      { title: "Undangan langkah demi langkah", description: "Enam langkah beranimasi, dari pembuka dan pertanyaan, dua bagian jadwal, catatan pribadi, sampai penutup, dengan indikator progres." },
      { title: "Jadwal hari itu", description: "Hari dibagi menjadi bagian pagi dan malam, masing-masing berupa linimasa dengan jam, judul, dan deskripsi singkat." },
      { title: "Pertanyaan jenaka", description: "Undangan mengajukan pertanyaan ya atau tidak, dan tombol 'tidak' terus menghindar dari jari atau kursor." },
      { title: "Hitung mundur dan kode QR", description: "Hitung mundur menuju hari-H dan kode QR yang mengarah ke undangan, dengan animasi hati yang melayang." },
      { title: "Satu berkas konfigurasi", description: "Nama, tanggal, jadwal, dan pesan ada di satu berkas, jadi mengubah isi tidak perlu mengubah kode lain." },
    ],
    contributions: [
      "Merancang alur undangan dan antarmuka mobile-first.",
      "Membangun komponen langkah, transisi, dan animasi dengan React dan Tailwind CSS.",
      "Memindahkan seluruh konten ke berkas konfigurasi bertipe agar mudah diubah di satu tempat.",
    ],
    screenshotCaptions: ["Pembuka dan jadwal pagi", "Jadwal pagi dan malam"],
  },
  iphoneauvers: {
    category: "Aplikasi Web · Project",
    summary:
      "Halaman web yang tampil dan bekerja seperti iPhone, dibuat untuk membaca cerita AU (alternate universe) seolah-olah pesan sungguhan.",
    role: "Developer (Proyek Pribadi)",
    timeline: "Okt 2026",
    linkLabel: "Lihat di GitHub",
    overview:
      "Saya suka membaca cerita AU, yang biasanya berbentuk percakapan chat. Proyek ini upaya saya membuatnya terasa nyata: halamannya adalah iPhone yang berfungsi, dengan layar kunci, kode sandi, layar utama, dan chat ala WhatsApp tempat ceritanya berjalan. Seluruh cerita ada di satu blok yang bisa diedit, jadi cerita lain cukup dengan mengganti teksnya.",
    features: [
      { title: "Layar kunci dan kode sandi", description: "Layar kunci dengan tanggal, jam, cuaca, dan notifikasi. Geser ke atas, masukkan kode sandi, dan layar utama terbuka." },
      { title: "Layar utama", description: "Widget kalender dan cuaca, ikon aplikasi dengan lencana, dan dock, digambar bergaya iOS." },
      { title: "Chat ala WhatsApp", description: "Daftar chat dan percakapan tempat pesan muncul satu per satu, lengkap dengan indikator mengetik, centang baca, jam, dan keyboard." },
      { title: "Cerita di satu tempat", description: "Tanggal, cuaca, kontak, riwayat chat, dan naskah cerita ada di satu blok yang bisa diedit, jadi cerita baru tidak perlu mengubah kode lain." },
    ],
    contributions: [
      "Merancang dan membangun antarmuka iPhone, dari layar kunci sampai chat, dengan Next.js, JavaScript biasa, dan CSS.",
      "Menulis logika kode sandi, notifikasi, dan pemutaran pesan berjadwal.",
      "Memisahkan data cerita dari antarmuka agar cerita mudah diganti.",
    ],
    screenshotCaptions: ["Layar kunci dan layar utama", "Daftar chat dan percakapan"],
  },
  "hotspot-server": {
    category: "Jaringan · Tugas Kuliah",
    summary:
      "Hotspot WiFi berbasis voucher di router MikroTik yang dikelola lewat phpNuxBill, dari konfigurasi jaringan sampai paket pelanggan yang diuji kecepatannya.",
    role: "Mahasiswa (UAS Jaringan Komputer 2)",
    timeline: "Des 2024",
    overview:
      "Proyek UAS mata kuliah Jaringan Komputer 2. Saya mengatur router MikroTik sebagai hotspot yang meminta username dan password, dan memakai phpNuxBill, sistem billing open-source, untuk mengelola pelanggan, paket bandwidth, dan voucher. phpNuxBill dan template databasenya bukan buatan saya; proyek ini adalah cara saya mengonfigurasi dan menghubungkan seluruh sistem.",
    features: [
      { title: "Hotspot MikroTik", description: "Internet masuk lewat ether1 dengan DHCP client, laptop terhubung di ether2, dan wlan1 berjalan sebagai access point dengan SSID sendiri dan halaman login hotspot." },
      { title: "Pengaturan jaringan", description: "Alamat IP terpisah untuk tiap interface, NAT dengan masquerade agar perangkat lokal bisa ke internet, address pool DHCP, dan server DNS untuk klien." },
      { title: "Server billing", description: "phpNuxBill berjalan di XAMPP (Apache dan MySQL) dengan databasenya sendiri, dan router MikroTik didaftarkan di dalamnya agar keduanya bekerja sama." },
      { title: "Paket dan pelanggan", description: "Akun pelanggan, paket bandwidth, dan paket hotspot dengan harga, masa berlaku, dan jumlah pengguna bersama, lalu recharge untuk mengaktifkan voucher." },
      { title: "Uji kecepatan", description: "WiFi diuji setelah login untuk memastikan kecepatan unduh dan unggah sesuai paket yang dipilih." },
    ],
    contributions: [
      "Mengonfigurasi router MikroTik dengan Winbox: DHCP client, access point nirkabel, alamat IP, NAT, dan pengaturan hotspot.",
      "Memasang phpNuxBill di XAMPP, membuat database MySQL, dan menghubungkan router ke dalamnya.",
      "Membuat pelanggan, paket bandwidth, dan paket hotspot, melakukan recharge akun, lalu menguji login dan kecepatan.",
    ],
    learnings: [
      "Bagaimana login hotspot, NAT, DHCP, dan DNS bekerja bersama di satu router.",
      "Bagaimana sistem billing mengatur akses di router MikroTik lewat API router.",
    ],
    screenshotCaptions: ["Dashboard phpNuxBill", "Pengaturan paket hotspot", "Halaman login hotspot MikroTik", "Hasil uji kecepatan"],
  },
  "proxmox-cloud": {
    category: "Cloud Computing · Tugas Kuliah",
    summary:
      "Cluster Proxmox VE dua node dengan penyimpanan bersama NFS di CentOS 7, dibangun bertahap di VirtualBox.",
    role: "Mahasiswa (Praktikum Cloud Computing)",
    timeline: "2026",
    overview:
      "Tiga praktikum mata kuliah Cloud Computing yang saya gabungkan menjadi satu private cloud kecil. Saya memasang Proxmox VE, mengkloningnya menjadi node kedua lalu menggabungkan keduanya dalam satu cluster, kemudian membangun server CentOS 7 yang membagikan penyimpanan lewat NFS agar semua node di cluster bisa memakainya. Semuanya berjalan sebagai mesin virtual di VirtualBox.",
    features: [
      { title: "Instalasi Proxmox VE", description: "Proxmox VE 8.0 dipasang di mesin virtual VirtualBox dengan IP manajemen, gateway, dan DNS tetap, lalu diakses lewat antarmuka web." },
      { title: "Node kedua lewat kloning", description: "Full clone dari node pertama, dengan hostname, alamat IP, dan antarmuka jaringan baru, serta entri host lama dihapus agar node kedua punya identitas sendiri." },
      { title: "Cluster", description: "Cluster dibuat di node pertama, lalu node kedua bergabung memakai join information, sehingga keduanya dikelola dari satu tempat." },
      { title: "Server penyimpanan NFS", description: "CentOS 7 dengan IP statis, layanan NFS dan RPC, port firewall dibuka, dan direktori bersama yang diekspor ke jaringan cluster." },
      { title: "Storage bersama di Proxmox", description: "Share NFS ditambahkan di tingkat Datacenter agar setiap node bisa menyimpan disk image, ISO, backup, dan container di sana." },
    ],
    contributions: [
      "Memasang Proxmox VE dan mengatur sumber daya mesin virtual serta jaringannya.",
      "Mengkloning node dan mengonfigurasi ulang hostname, IP, dan entri host lewat command line.",
      "Membuat cluster dan menggabungkan node kedua ke dalamnya.",
      "Membangun server NFS CentOS 7 dan menghubungkannya ke cluster sebagai penyimpanan bersama.",
    ],
    learnings: [
      "Bagaimana virtualisasi, clustering, dan penyimpanan bersama bekerja bersama dalam private cloud.",
      "Mengapa setiap node butuh hostname dan IP sendiri sebelum bergabung ke cluster.",
    ],
    screenshotCaptions: ["Instalasi Proxmox VE", "Mesin virtual di VirtualBox", "Konsol web Proxmox", "Cluster dua node"],
  },
  "house-price-prediction": {
    category: "Machine Learning · Tugas Kuliah",
    summary:
      "Aplikasi web Streamlit yang memprediksi harga rumah di Tebet, Jakarta Selatan dari luas bangunan, luas tanah, kamar, dan garasi, memakai regresi linear pada sekitar seribu data.",
    role: "Mahasiswa (UAS Sistem Cerdas)",
    timeline: "Des 2024",
    overview:
      "Proyek UAS mata kuliah Sistem Cerdas. Saya memakai dataset 1.010 data rumah di Tebet, Jakarta Selatan, membersihkan dan mempelajarinya, melatih model regresi linear, lalu menyatukan semuanya dalam aplikasi Streamlit multi-halaman tempat siapa saja bisa memasukkan fitur rumah dan mendapat perkiraan harga.",
    features: [
      { title: "Prediksi harga", description: "Slider untuk luas bangunan, luas tanah, kamar tidur, kamar mandi, dan garasi, serta tombol yang menampilkan perkiraan harga dalam jutaan rupiah." },
      { title: "Analisis data", description: "Tampilan dataset setelah dibersihkan, dengan harga diubah ke jutaan dan tiap rumah diberi label murah, menengah, atau mahal berdasarkan kuartil." },
      { title: "Evaluasi model", description: "MAE, MSE, dan skor R2 pada data latih dan data uji, sehingga kualitas model terlihat langsung di aplikasi." },
      { title: "Insight", description: "Grafik distribusi harga dan heatmap korelasi yang menunjukkan hubungan tiap fitur dengan harga." },
      { title: "Halaman penjelasan", description: "Halaman utama yang menjelaskan tujuan, dataset, praproses, dan metode dengan bahasa yang mudah dipahami." },
    ],
    contributions: [
      "Menyiapkan dataset: mengganti nama kolom, menghapus kolom yang tidak dipakai, dan mengubah harga ke jutaan.",
      "Melatih dan menyimpan model regresi linear dengan pembagian data latih dan uji 80/20.",
      "Membangun aplikasi Streamlit dengan navigasi, slider prediksi, grafik, dan halaman evaluasi.",
    ],
    challenges: [
      "Harga rumah sangat condong ke kanan dengan beberapa rumah yang sangat mahal, jadi model linear sederhana lebih cocok untuk rumah biasa daripada rumah mewah.",
    ],
    learnings: [
      "Alur machine learning lengkap, dari data mentah sampai model yang bisa dipakai di browser.",
      "Cara membaca metrik evaluasi dan apa yang dikatakannya tentang batas kemampuan model.",
    ],
    screenshotCaptions: ["Prediksi harga", "Distribusi harga", "Tampilan dataset", "Evaluasi model"],
  },
};
