import {
  siAndroid, siFilament, siFirebase, siGit, siGithub, siGooglemaps, siInertia,
  siJetpackcompose, siKotlin, siLaravel, siLinux, siMysql, siNextdotjs, siNginx,
  siAlpinedotjs, siArduino, siCplusplus, siEspressif, siFlutter, siJavascript, siKalilinux,
  siNumpy, siOpenjdk, siPandas, siPython, siScikitlearn, siStreamlit, siTelegram,
  siLaragon, siCloudflare, siGooglecloud, siNodedotjs, siProxmox, siVirtualbox, siCentos, siXampp, siMikrotik, siPhpmyadmin,
  siPhp, siReact, siShadcnui, siTailwindcss, siTypescript, siVercel, siVite,
} from "simple-icons";

type Brand = { path: string; hex: string };

const brands: Record<string, Brand> = {
  React: siReact,
  "Next.js": siNextdotjs,
  "Inertia.js": siInertia,
  TypeScript: siTypescript,
  "Tailwind CSS": siTailwindcss,
  "shadcn/ui": siShadcnui,
  Laravel: siLaravel,
  "Laravel 13": siLaravel,
  PHP: siPhp,
  MySQL: siMysql,
  Filament: siFilament,
  Kotlin: siKotlin,
  "Jetpack Compose": siJetpackcompose,
  "Android Development": siAndroid,
  Android: siAndroid,
  Firebase: siFirebase,
  "Google Maps": siGooglemaps,
  "Google Maps API": siGooglemaps,
  Git: siGit,
  GitHub: siGithub,
  Vercel: siVercel,
  Vite: siVite,
  Nginx: siNginx,
  "Linux & VPS Deployment": siLinux,
  Linux: siLinux,
  JavaScript: siJavascript,
  "Alpine.js": siAlpinedotjs,
  "Laravel Sanctum": siLaravel,
  Java: siOpenjdk,
  Flutter: siFlutter,
  Python: siPython,
  "scikit-learn": siScikitlearn,
  pandas: siPandas,
  NumPy: siNumpy,
  Streamlit: siStreamlit,
  ESP32: siEspressif,
  Arduino: siArduino,
  "C++": siCplusplus,
  "Telegram Bot": siTelegram,
  Telegram: siTelegram,
  "Kali Linux": siKalilinux,
  "Node.js": siNodedotjs,
  Laragon: siLaragon,
  Cloudflare: siCloudflare,
  "Google Cloud Console": siGooglecloud,
  "Proxmox VE": siProxmox,
  VirtualBox: siVirtualbox,
  CentOS: siCentos,
  "CentOS 7": siCentos,
  XAMPP: siXampp,
  MikroTik: siMikrotik,
  phpMyAdmin: siPhpmyadmin,
};

// Warna merek yang terlalu gelap untuk latar gelap diganti agar tetap terbaca.
const readable: Record<string, string> = {
  "000000": "#ffffff",
  "181717": "#ffffff",
  "4479A1": "#6fb3dd",
  "150458": "#a99cf0",
  "013243": "#6fa8dc",
  "02569B": "#47c5fb",
  "293239": "#9fb3c8",
  "262577": "#8a93f0",
  "2F61B4": "#5b8def",
};

// Ikon garis untuk keahlian yang tidak punya logo merek.
const glyphs: [RegExp, string, string][] = [
  [/sensor/i, "M12 12h.01M8.5 8.5a5 5 0 000 7M15.5 8.5a5 5 0 010 7M5.5 5.5a9 9 0 000 13M18.5 5.5a9 9 0 010 13", "#34d399"],
  [/matplotlib|seaborn|altair|recharts/i, "M4 4v16h16M8 16v-5M13 16V7M18 16v-8", "#60a5fa"],
  [/qr/i, "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2z", "#f472b6"],
  [/dvwa/i, "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM12 8v5M12 16h.01", "#f87171"],
  [/proxmox|virtualbox|virtualization|clustering|^nfs$/i, "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01", "#fb923c"],
  [/mikrotik|winbox|dhcp|^nat$|hotspot|phpnuxbill/i, "M12 3v6M5 21v-4h14v4M12 9v8M9 3h6v6H9z", "#38bdf8"],
  [/network/i, "M12 3v6M5 21v-4h14v4M12 9v8M9 3h6v6H9z", "#38bdf8"],
  [/security|verification/i, "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4", "#34d399"],
  [/support/i, "M4 14v-2a8 8 0 0116 0v2M4 14h4v6H5a1 1 0 01-1-1zM20 14h-4v6h3a1 1 0 001-1z", "#fbbf24"],
  [/system admin/i, "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01", "#fb923c"],
  [/database|datatables/i, "M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0", "#60a5fa"],
  [/pdf/i, "M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6", "#f87171"],
  [/team/i, "M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-8 14-8 14 0M17 4a4 4 0 010 7M18 15c3 1 4 3 4 6", "#60a5fa"],
  [/project|workflow/i, "M3 3h6v6H3zM15 15h6v6h-6zM9 6h9v9", "#f472b6"],
  [/api/i, "M8 4C4 4 7 12 3 12c4 0 1 8 5 8M16 4c4 0 1 8 5 8-4 0-1 8-5 8", "#2dd4bf"],
];
const fallback = "M8 7l-5 5 5 5M16 7l5 5-5 5";
const fallbackColor = "#60a5fa";

export default function TechIcon({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  const brand = brands[name];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`} fill={readable[brand.hex] ?? `#${brand.hex}`}>
        <path d={brand.path} />
      </svg>
    );
  }
  const g = glyphs.find(([re]) => re.test(name));
  const d = g?.[1] ?? fallback;
  const color = g?.[2] ?? fallbackColor;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`} style={{ color }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

// Warna khas tiap teknologi, dipakai untuk tint chip dan cincin orbit.
export function techColor(name: string): string {
  const brand = brands[name];
  if (brand) return readable[brand.hex] ?? `#${brand.hex}`;
  return glyphs.find(([re]) => re.test(name))?.[2] ?? fallbackColor;
}
