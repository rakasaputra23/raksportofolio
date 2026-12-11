import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import SmoothScroll from "@/components/ui/SmoothScroll";
import SplitHeadings from "@/components/ui/SplitHeadings";
import Slides from "@/components/ui/Slides";
import RouteSkeleton from "@/components/ui/RouteSkeleton";
import Spotlight from "@/components/ui/Spotlight";
import Footer from "@/components/layout/Footer";
import { site } from "@/data/site";

// Self-hosted variable fonts (no network call at build time)
const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Mohammad Raka Saputra",
    "Full-Stack Developer",
    "Android Developer",
    "Laravel",
    "React",
    "Kotlin",
    "Jetpack Compose",
    "Freelance Developer",
    "Information Technology Graduate",
    "IT Support",
    "Computer Networking",
    "Software Development",
    "IT Infrastructure",
    "System Administration",
    "Sidoarjo",
    "Portfolio",
  ],
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.headline,
    siteName: site.name,
    locale: "en_US",
    alternateLocale: ["id_ID"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.headline,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080d19",
};

// Menentukan tema awal sebelum halaman tampil (tanpa kedip): pilihan tersimpan, atau pengaturan perangkat.
const themeScript = `(function(){try{var s=localStorage.getItem("theme");var t=(s==="light"||s==="dark")?s:(window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.setAttribute("data-theme",t);if(t==="light"){var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#f5f8fd");}}catch(e){}})();`;

// Menentukan bahasa awal sebelum halaman tampil (tanpa kedip): pilihan tersimpan,
// atau bahasa browser (Indonesia -> ID, lainnya -> EN).
const langScript = `(function(){try{var s=localStorage.getItem("lang");var l=(s==="id"||s==="en")?s:((navigator.language||"").toLowerCase().indexOf("id")===0?"id":"en");var d=document.documentElement;d.setAttribute("data-lang",l);d.setAttribute("lang",l);}catch(e){}})();`;

// Structured data untuk mesin pencari
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.role,
  description: site.description,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Politeknik Negeri Madiun" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sidoarjo",
    addressRegion: "East Java",
    addressCountry: "ID",
  },
  sameAs: [site.github, site.linkedin, site.instagram],
  knowsAbout: [
    "Laravel",
    "PHP",
    "React",
    "Kotlin",
    "Jetpack Compose",
    "Firebase",
    "MySQL",
    "IT Support",
    "Computer Networking",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-bg text-fg">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>
        <Script id="lang-init" strategy="beforeInteractive">
          {langScript}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        {/* Background layers: grid + blue glow */}
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="bg-grid absolute inset-0" />
          <div className="bg-glow absolute inset-0" />
          <div className="aurora aurora-a" />
          <div className="aurora aurora-b" />
        </div>

        {/* Sembunyikan elemen animasi sebelum cat pertama agar muncul bertahap tanpa berkedip; tanpa JS tetap tampil. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('slides-on')" }} />
        <noscript>
          <style>{".slides-on .slide-up,.slides-on .slide-left,.slides-on .slide-right{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <svg width="0" height="0" aria-hidden className="absolute">
          <defs>
            <linearGradient id="ic-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" style={{ stopColor: "var(--accent)" }} />
              <stop offset="100%" style={{ stopColor: "var(--cyan)" }} />
            </linearGradient>
          </defs>
        </svg>
        <RouteSkeleton />
        <Spotlight />
        <SmoothScroll />
        <Slides />
        <SplitHeadings />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
