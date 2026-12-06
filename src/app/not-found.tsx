import type { Metadata } from "next";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import NotFoundPath from "@/components/ui/NotFoundPath";
import T from "@/components/ui/T";
import LottieIcon from "@/components/ui/LottieIcon";
import notfound from "@/lottie/notfound.json";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const links = [
  { href: "/", en: "Home", id: "Beranda", dEn: "Start from the beginning", dId: "Mulai dari awal" },
  { href: "/projects", en: "Projects", id: "Proyek", dEn: "What I have built", dId: "Yang sudah saya bangun" },
  { href: "/experience", en: "Experience", id: "Pengalaman", dEn: "Where I have worked", dId: "Tempat saya bekerja" },
  { href: "/contact", en: "Contact", id: "Kontak", dEn: "Let's talk", dId: "Mari ngobrol" },
];

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8">
      <LottieIcon data={notfound} className="h-32 w-32 sm:h-40 sm:w-40" />
      <p className="font-mono text-sm text-accent">{"// error 404"}</p>
      <h1 className="mt-3 font-heading text-8xl font-bold tracking-tight sm:text-[10rem] sm:leading-none">
        <span className="text-gradient">404</span>
      </h1>
      <h2 className="mt-3 font-heading text-2xl font-semibold sm:text-3xl">
        <T en="This page could not be found" id="Halaman ini tidak ditemukan" />
      </h2>
      <p className="mx-auto mt-4 max-w-md text-muted">
        <T
          en="The link may be broken, or the page may have been moved. Pick a page below to get back on track."
          id="Tautannya mungkin rusak, atau halamannya sudah dipindahkan. Pilih halaman di bawah untuk kembali."
        />
      </p>

      <div className="mt-8 w-full max-w-md overflow-hidden rounded-2xl border border-line bg-surface/70 text-left">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 font-mono text-[11px] text-muted">request.log</span>
        </div>
        <p className="px-4 py-3.5 font-mono text-xs leading-relaxed text-muted">
          <span className="text-accent">GET</span> <NotFoundPath />
          <br />
          <span className="text-[#f87171]">404</span> Not Found
        </p>
      </div>

      <ul className="mt-8 grid w-full gap-3 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="card-glow group flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface/60 p-4 text-left"
            >
              <span>
                <span className="block font-heading font-semibold">
                  <T en={l.en} id={l.id} />
                </span>
                <span className="block text-sm text-muted">
                  <T en={l.dEn} id={l.dId} />
                </span>
              </span>
              <FaArrowRight aria-hidden className="shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-accent" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
