export const site = {
  name: "Mohammad Raka Saputra",
  shortName: "Raka",
  role: "Information Technology Graduate",
  roleId: "Lulusan Teknologi Informasi",
  headline:
    "Information Technology Graduate | Software Development | Web & Mobile Applications | IT Support & Infrastructure | Networking & System Administration",
  focusAreas: [
    { en: "Software Development", id: "Pengembangan Perangkat Lunak" },
    { en: "Web & Mobile Applications", id: "Aplikasi Web & Mobile" },
    { en: "IT Support & Infrastructure", id: "Dukungan & Infrastruktur TI" },
    { en: "Networking & System Administration", id: "Jaringan & Administrasi Sistem" },
  ],
  focus: "Software Development, IT Infrastructure & Networking",
  tagline: "Software, web and mobile applications, IT infrastructure, and networking.",
  taglineId: "Perangkat lunak, aplikasi web dan mobile, infrastruktur TI, dan jaringan.",
  description:
    "D3 Information Technology graduate working across software development, web and mobile applications, IT support and infrastructure, and networking and system administration. I build with PHP, Laravel, Kotlin, and Jetpack Compose, and work with Linux VPS deployment and database management.",
  descriptionId:
    "Lulusan D3 Teknologi Informasi yang bergerak di pengembangan perangkat lunak, aplikasi web dan mobile, dukungan dan infrastruktur TI, serta jaringan dan administrasi sistem. Saya membangun dengan PHP, Laravel, Kotlin, dan Jetpack Compose, serta menangani deployment VPS Linux dan manajemen database.",
  // URL situs. Atur NEXT_PUBLIC_SITE_URL di environment (mis. domain sendiri) agar sitemap,
  // canonical, dan gambar share preview memakai alamat yang benar. Di Vercel, otomatis memakai
  // domain produksi proyek jika variabel itu tidak diisi.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://rakasaputra.vercel.app"),
  email: "mhrakaas@gmail.com",
  phone: "+62 813-5916-1718",
  phoneHref: "+6281359161718",
  location: "Sidoarjo, Jawa Timur, Indonesia",
  github: "https://github.com/rakasaputra23",
  linkedin: "https://www.linkedin.com/in/mohammad-raka-saputra-965652327",
  instagram: "https://www.instagram.com/raksvne",
  // Tombol WhatsApp (nomor tidak ditampilkan di halaman, hanya dipakai di link)
  whatsapp: {
    en: "https://wa.me/6281359161718?text=Hi%20Raka%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20talk.",
    id: "https://wa.me/6281359161718?text=Halo%20Raka%2C%20saya%20melihat%20portofolio%20Anda%20dan%20ingin%20berdiskusi.",
  },
  cv: "/cv.pdf", // file CV (download & embed)
  cvPage: "/cv", // halaman untuk melihat CV langsung di web
};

export const navLinks = [
  { href: "/", label: "Home", labelId: "Beranda" },
  { href: "/about", label: "About", labelId: "Tentang" },
  { href: "/projects", label: "Projects", labelId: "Proyek" },
  { href: "/experience", label: "Experience", labelId: "Pengalaman" },
  { href: "/cv", label: "CV", labelId: "CV" },
  { href: "/contact", label: "Contact", labelId: "Kontak" },
] as const;
