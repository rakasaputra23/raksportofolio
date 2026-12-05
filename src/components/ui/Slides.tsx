"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Elemen .slide-up/.slide-left/.slide-right meluncur masuk saat terlihat (dua arah: ikut bergerak lagi saat menggulir ke atas).
// Berjalan di semua browser. Tanpa JS, konten tampil biasa.
export default function Slides() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>(".slide-up, .slide-left, .slide-right"));

    // Jeda berurutan antar saudara kandung agar masuknya bergelombang, bukan serentak.
    const seen = new Map<Element, number>();
    items.forEach((el) => {
      const n = seen.get(el.parentElement as Element) ?? 0;
      seen.set(el.parentElement as Element, n + 1);
      el.style.setProperty("--d", `${Math.min(n, 4) * 90}ms`);
    });

    // Yang sudah terlihat saat halaman dibuka tidak ikut disembunyikan (tanpa kedip).
    const h = window.innerHeight;
    items.forEach((el) => {
      if (el.getBoundingClientRect().top < h * 0.92) el.classList.add("in");
    });
    root.classList.add("slides-on");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // Masuk layar: tampil. Keluar layar: disiapkan lagi supaya animasinya terulang saat digulir kembali (atas maupun bawah).
          e.target.classList.toggle("in", e.isIntersecting);
        }
      },
      { rootMargin: "-6% 0px -8% 0px", threshold: 0.08 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
