import type { Bi } from "@/i18n";

export type ExperienceItem = {
  key: string;
  period: Bi;
  role: Bi;
  org: Bi;
  type: Bi;
  points: Bi<string[]>;
  tags?: string[];
};

export const experience: ExperienceItem[] = [
  {
    key: "freelance",
    period: { en: "Aug 2026 — Present", id: "Agu 2026 — Sekarang" },
    role: { en: "Freelance Full-Stack Developer", id: "Freelance Full-Stack Developer" },
    org: { en: "Independent — Sidoarjo", id: "Mandiri — Sidoarjo" },
    type: { en: "Freelance", id: "Freelance" },
    points: {
      en: [
        "Independent developer providing web and mobile application development services, along with IT support, for individuals, small businesses, and organizations.",
        "Develop web applications and administrative systems using Laravel, PHP, React, and MySQL, and build Android and cross-platform mobile apps with Kotlin, Jetpack Compose, and Flutter.",
        "Implement features involving database management, API integration, and real-time data processing; assist with server deployment, system configuration, and basic IT support and networking.",
        "Communicate with clients to understand requirements and deliver practical technical solutions.",
        "First project: designed and developed the Customer Complaint System, a web application that replaces informal complaint tracking with a structured, fully documented workflow. Every complaint must pass investigation, corrective action, and multi-department approval before it can be closed.",
        "Built complaint submission with mandatory field validation and supporting attachments, so no complaint can be filed incomplete.",
        "Implemented an admin investigation workflow (warranty period, project reference, investigator, findings) where each step requires its own notes and attachments before moving forward.",
        "Created corrective action tracking that records the root cause, action taken, responsible person, and evidence, giving a clear before/after trail.",
        "Added multi-department sign-off (quality control, engineering, commercial) before a resolution is sent back to the customer for final confirmation.",
        "Designed a customer approve/reject flow: a rejection automatically opens a linked revision case that carries over the relevant data, with a bounded closure path instead of an endless loop.",
        "Generated formal PDF reports for closed complaints, each with a QR code for verifying the document's authenticity.",
      ],
      id: [
        "Developer mandiri yang menyediakan jasa pengembangan aplikasi web dan mobile, serta dukungan TI, untuk individu, usaha kecil, dan organisasi.",
        "Mengembangkan aplikasi web dan sistem administrasi dengan Laravel, PHP, React, dan MySQL, serta membangun aplikasi Android dan lintas platform dengan Kotlin, Jetpack Compose, dan Flutter.",
        "Mengimplementasikan fitur terkait manajemen database, integrasi API, dan pemrosesan data real-time; membantu deployment server, konfigurasi sistem, serta dukungan TI dan jaringan dasar.",
        "Berkomunikasi dengan klien untuk memahami kebutuhan dan memberikan solusi teknis yang praktis.",
        "Proyek pertama: merancang dan membangun Customer Complaint System, aplikasi web yang menggantikan pencatatan komplain informal dengan alur kerja terstruktur dan terdokumentasi penuh. Setiap komplain wajib melewati investigasi, tindakan korektif, dan persetujuan multi-departemen sebelum bisa ditutup.",
        "Membuat pengajuan komplain pelanggan dengan validasi kolom wajib dan lampiran pendukung, sehingga tidak ada komplain yang bisa diajukan dalam keadaan tidak lengkap.",
        "Mengimplementasikan alur investigasi admin (masa garansi, referensi proyek, penyelidik, temuan) di mana setiap langkah membutuhkan catatan dan lampiran sendiri sebelum bisa lanjut.",
        "Membuat pelacakan tindakan korektif yang mencatat akar masalah, tindakan yang dilakukan, penanggung jawab, dan bukti, sehingga ada jejak sebelum/sesudah yang jelas.",
        "Menambahkan persetujuan multi-departemen (quality control, engineering, commercial) sebelum solusi dikirim kembali ke pelanggan untuk konfirmasi akhir.",
        "Merancang alur setuju/tolak dari pelanggan: penolakan otomatis membuka kasus revisi yang terhubung dan membawa data terkait, dengan jalur penutupan yang terbatas, bukan siklus tanpa akhir.",
        "Menghasilkan laporan PDF resmi untuk komplain yang sudah ditutup, masing-masing dengan kode QR untuk memverifikasi keaslian dokumen.",
      ],
    },
    tags: ["Laravel", "PHP", "React", "MySQL", "Kotlin", "Flutter", "Filament"],
  },
  {
    key: "final-project",
    period: { en: "Jan 2026 — Jul 2026", id: "Jan 2026 — Jul 2026" },
    role: { en: "Software Developer (Final Project)", id: "Software Developer (Tugas Akhir)" },
    org: { en: "Politeknik Negeri Madiun — Kota Madiun", id: "Politeknik Negeri Madiun — Kota Madiun" },
    type: { en: "Final Project", id: "Tugas Akhir" },
    points: {
      en: [
        "Designed and developed STJ Tracker, a bus monitoring system for PO Sudiro Tungga Jaya, as my final project. It consists of a web-based admin dashboard and two Android applications (one for bus crew, one for passengers).",
        "Built the admin dashboard with Laravel, Inertia.js, and React for managing fleets, routes, and trip history.",
        "Developed the crew app with Kotlin and Jetpack Compose to send real-time GPS location during trips.",
        "Implemented live tracking using Firebase Realtime Database and the Google Maps API.",
        "Designed and optimized the database schema, then deployed the system to a VPS (PHP-FPM and Nginx).",
        "Worked independently on the whole development cycle: requirements, design, implementation, testing, and deployment.",
      ],
      id: [
        "Merancang dan membangun STJ Tracker, sistem pemantauan bus untuk PO Sudiro Tungga Jaya, sebagai tugas akhir saya. Sistem ini terdiri dari dashboard admin berbasis web dan dua aplikasi Android (untuk kru bus dan penumpang).",
        "Membangun dashboard admin dengan Laravel, Inertia.js, dan React untuk mengelola armada, rute, dan riwayat perjalanan.",
        "Mengembangkan aplikasi kru dengan Kotlin dan Jetpack Compose untuk mengirim lokasi GPS secara real-time selama perjalanan.",
        "Mengimplementasikan pelacakan langsung dengan Firebase Realtime Database dan Google Maps API.",
        "Merancang dan mengoptimalkan skema database, lalu men-deploy sistem ke VPS (PHP-FPM dan Nginx).",
        "Mengerjakan seluruh siklus pengembangan secara mandiri: kebutuhan, desain, implementasi, pengujian, dan deployment.",
      ],
    },
    tags: ["Laravel", "Inertia.js", "React", "Kotlin", "Jetpack Compose", "Firebase", "Google Maps"],
  },
  {
    key: "inka-intern",
    period: { en: "Jul 2025 — Dec 2025", id: "Jul 2025 — Des 2025" },
    role: { en: "Software Development Intern", id: "Software Development Intern" },
    org: { en: "PT INKA Multi Solusi — Madiun", id: "PT INKA Multi Solusi — Madiun" },
    type: { en: "Internship", id: "Magang" },
    points: {
      en: [
        "Completed a six-month internship in the Information Technology (IT) department, under the Human Resources and Risk Management division.",
        "Developed Kasbon Online, a web-based application built with Laravel to support and streamline the company's employee cash advance management.",
        "Participated in web development activities, IT technical support, and data management to support the company's operational needs.",
      ],
      id: [
        "Menyelesaikan magang enam bulan di departemen Teknologi Informasi (TI), di bawah divisi Human Resources dan Risk Management.",
        "Mengembangkan Kasbon Online, aplikasi berbasis web dengan Laravel untuk mendukung dan menyederhanakan pengelolaan uang muka (kasbon) karyawan perusahaan.",
        "Ikut serta dalam kegiatan pengembangan web, dukungan teknis TI, dan pengelolaan data untuk mendukung kebutuhan operasional perusahaan.",
      ],
    },
    tags: ["Laravel", "PHP", "MySQL"],
  },
  {
    key: "himatif",
    period: { en: "Jan 2024 — Dec 2025", id: "Jan 2024 — Des 2025" },
    role: {
      en: "Coordinator, Human Resources Division (PSDM)",
      id: "Koordinator Divisi Sumber Daya Manusia (PSDM)",
    },
    org: { en: "HIMATIF", id: "HIMATIF" },
    type: { en: "Organization", id: "Organisasi" },
    points: {
      en: [
        "Led the PSDM division after serving as a division member in the previous term, across two terms in the Information Technology student association.",
        "Led the organizing committee for the new-student orientation program, coordinating the team and activities.",
      ],
      id: [
        "Memimpin divisi PSDM setelah sebelumnya menjadi anggota divisi di periode sebelumnya, selama dua periode di himpunan mahasiswa Teknologi Informasi.",
        "Memimpin kepanitiaan masa pengenalan program studi, mengoordinasi tim dan kegiatan.",
      ],
    },
    tags: ["Leadership", "Event Management", "Teamwork"],
  },
];

export const education = {
  school: "Politeknik Negeri Madiun",
  program: { en: "D3 Information Technology", id: "D3 Teknologi Informasi" } as Bi,
  period: "Sep 2023 — Aug 2026",
  gpa: "3.28 / 4.00",
  note: {
    en: "Associate degree (Diploma III) in Information Technology, graduated with a GPA of 3.28 out of 4.00.",
    id: "Diploma III (Associate Degree) Teknologi Informasi, lulus dengan IPK 3,28 dari 4,00.",
  } as Bi,
};

export const highSchool = {
  school: "Hang Tuah 5 Senior High School",
  program: {
    en: "Mathematics and Natural Sciences (MIPA)",
    id: "Matematika dan Ilmu Pengetahuan Alam (MIPA)",
  } as Bi,
  period: "2020 — 2023",
};

export const training: Bi<string[]> = {
  en: [
    "Web Development (PHP)",
    "Laravel",
    "Android Development",
    "Kotlin",
    "Flutter",
    "Database Management",
    "Computer Networking",
    "IT Support",
    "Team Coordination",
    "IT Project Management",
  ],
  id: [
    "Pengembangan Web (PHP)",
    "Laravel",
    "Pengembangan Android",
    "Kotlin",
    "Flutter",
    "Manajemen Basis Data",
    "Jaringan Komputer",
    "Dukungan TI (IT Support)",
    "Koordinasi Tim",
    "Manajemen Proyek TI",
  ],
};

export const languages: { name: Bi; level: Bi }[] = [
  {
    name: { en: "Indonesian", id: "Bahasa Indonesia" },
    level: { en: "Native", id: "Bahasa ibu" },
  },
  {
    name: { en: "English", id: "Bahasa Inggris" },
    level: { en: "EPT score 483", id: "Skor EPT 483" },
  },
];

export type Certification = {
  title: Bi;
  issuer: Bi;
  /** Short badge shown on the card (e.g. score) */
  badge?: Bi;
  summary: Bi;
  facts: { label: Bi; value: Bi }[];
};

export const certifications: Certification[] = [
  {
    title: { en: "Junior Cyber Security", id: "Keamanan Siber Muda (Junior Cyber Security)" },
    issuer: {
      en: "BNSP · LSP Teknologi Digital",
      id: "BNSP · LSP Teknologi Digital",
    },
    badge: { en: "Certificate of Competence", id: "Sertifikat Kompetensi" },
    summary: {
      en: "Professional competency certification from Indonesia's National Professional Certification Agency (BNSP) in the Cyber Security field.",
      id: "Sertifikasi kompetensi profesi dari Badan Nasional Sertifikasi Profesi (BNSP) pada bidang Keamanan Siber.",
    },
    facts: [
      { label: { en: "Certificate No.", id: "No. Sertifikat" }, value: { en: "62021 2529 2 0146464 2025", id: "62021 2529 2 0146464 2025" } },
      { label: { en: "Reg. No.", id: "No. Reg." }, value: { en: "TIK 1565 31153 2025", id: "TIK 1565 31153 2025" } },
      { label: { en: "Issued", id: "Diterbitkan" }, value: { en: "18 Jul 2025", id: "18 Jul 2025" } },
      { label: { en: "Valid", id: "Berlaku" }, value: { en: "3 years (until Jul 2028)", id: "3 tahun (hingga Jul 2028)" } },
    ],
  },
  {
    title: { en: "English Proficiency Test (EPT)", id: "English Proficiency Test (EPT)" },
    issuer: {
      en: "Politeknik Negeri Madiun · Language Center",
      id: "Politeknik Negeri Madiun · Language Center",
    },
    badge: { en: "Score 483", id: "Skor 483" },
    summary: {
      en: "PNM English Proficiency Test, Certificate of Achievement with a total converted score of 483.",
      id: "PNM English Proficiency Test, Certificate of Achievement dengan total skor konversi 483.",
    },
    facts: [
      { label: { en: "Certificate No.", id: "No. Sertifikat" }, value: { en: "692/PL33.430/BS/2026", id: "692/PL33.430/BS/2026" } },
      { label: { en: "Listening / Structure / Reading", id: "Listening / Structure / Reading" }, value: { en: "52 / 36 / 57", id: "52 / 36 / 57" } },
      { label: { en: "Tested", id: "Tanggal tes" }, value: { en: "24 Jun 2026", id: "24 Jun 2026" } },
      { label: { en: "Valid until", id: "Berlaku hingga" }, value: { en: "10 Jul 2028", id: "10 Jul 2028" } },
    ],
  },
];

// Peran yang masih berjalan (periodenya berakhir dengan "Present").
export const isCurrent = (item: ExperienceItem) => item.period.en.includes("Present");
