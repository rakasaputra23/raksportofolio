import type { Bi } from "@/i18n";

export type TechGroup = {
  label: string;
  hint: Bi;
  items: string[];
};

export const techStack: TechGroup[] = [
  {
    label: "Languages",
    hint: { en: "Languages I write in", id: "Bahasa pemrograman yang saya pakai" },
    items: ["PHP", "JavaScript", "TypeScript", "Kotlin", "Java", "Python", "C++"],
  },
  {
    label: "Frontend",
    hint: { en: "Interfaces that feel fast and clear", id: "Antarmuka yang terasa cepat dan jelas" },
    items: ["React", "Next.js", "Inertia.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "JavaScript", "Alpine.js", "Recharts"],
  },
  {
    label: "Backend",
    hint: { en: "APIs and admin systems", id: "API dan sistem admin" },
    items: ["Laravel", "PHP", "Node.js", "MySQL", "REST API", "Filament", "PDF Generation", "Workflow Design", "Database Management", "Laravel Sanctum", "DOMPDF", "Laravel Excel", "QR Code"],
  },
  {
    label: "IT Support & Networking",
    hint: { en: "Keeping systems running and secure", id: "Menjaga sistem tetap berjalan dan aman" },
    items: [
      "IT Technical Support",
      "Computer Networking",
      "System Administration",
      "Linux & VPS Deployment",
      "Nginx",
      "Cloudflare",
      "Cyber Security Basics",
      "Kali Linux",
      "DVWA",
      "MikroTik",
      "Winbox",
      "DHCP",
      "NAT",
      "phpNuxBill",
    ],
  },
  {
    label: "Cloud & Virtualization",
    hint: { en: "Private cloud, clusters, and shared storage", id: "Private cloud, cluster, dan penyimpanan bersama" },
    items: ["Proxmox VE", "VirtualBox", "CentOS", "NFS", "Virtualization", "Clustering"],
  },
  {
    label: "Mobile",
    hint: { en: "Native Android applications", id: "Aplikasi Android native" },
    items: ["Kotlin", "Jetpack Compose", "Android Development", "Firebase", "Google Maps API", "Java", "Retrofit", "Room", "Flutter"],
  },
  {
    label: "Machine Learning & Data",
    hint: { en: "From datasets to interactive models", id: "Dari dataset sampai model interaktif" },
    items: ["Python", "scikit-learn", "pandas", "NumPy", "Matplotlib", "Seaborn", "Streamlit", "Altair"],
  },
  {
    label: "Internet of Things",
    hint: { en: "Sensors, microcontrollers, and live alerts", id: "Sensor, mikrokontroler, dan notifikasi langsung" },
    items: ["ESP32", "Arduino", "C++", "DHT22 Sensor", "MQ-9 Gas Sensor", "PIR Motion Sensor", "Telegram Bot"],
  },
  {
    label: "Tools",
    hint: { en: "Workflow and deployment", id: "Alur kerja dan deployment" },
    items: ["Git", "GitHub", "Vercel", "Laragon", "Google Cloud Console", "XAMPP", "phpMyAdmin", "IT Project Management", "Team Coordination"],
  },
];

// Keahlian (bukan teknologi) tidak ikut dihitung pada angka "Teknologi".
const nonTech = new Set([
  "PDF Generation", "Workflow Design", "Database Management", "IT Technical Support", "Computer Networking",
  "System Administration", "Cyber Security Basics", "Virtualization", "Clustering", "Android Development", "IT Project Management", "Team Coordination",
]);
export const techCount = new Set(techStack.flatMap((g) => g.items).filter((item) => !nonTech.has(item))).size;
