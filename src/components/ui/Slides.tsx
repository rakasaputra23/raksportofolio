"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Elemen .slide-up/.slide-left/.slide-right:
// - Saat halaman dibuka/di-refresh, yang terlihat di layar muncul pelan satu per satu sampai layar terisi.
// - Saat menggulir ke bawah, elemen baru meluncur masuk.
// - Saat menggulir ke atas, hanya elemen di bagian bawah layar yang berbalik menghilang; yang di atas (sudah dilihat) tetap.
export default function Slides() {
  const pathname = usePathname();

  useEffect(() => {
    let cleanup = () => {};
    // Saat skeleton perpindahan halaman masih tampil, tunggu sampai ia lepas baru mulai bermunculan.
    const run = () => {
      cleanup = begin();
    };
    if (window.__skeleton) window.addEventListener("route-ready", run, { once: true });
    else run();
    return () => {
      window.removeEventListener("route-ready", run);
      cleanup();
    };
  }, [pathname]);

  return null;
}

function begin() {
  {
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>(".slide-up, .slide-left, .slide-right"));
    const h = window.innerHeight;
    const timers: number[] = [];

    // Jeda berurutan antar saudara kandung agar masuknya bergelombang saat menggulir.
    const seen = new Map<Element, number>();
    items.forEach((el) => {
      const n = seen.get(el.parentElement as Element) ?? 0;
      seen.set(el.parentElement as Element, n + 1);
      el.style.setProperty("--d", `${Math.min(n, 4) * 90}ms`);
    });

    root.classList.add("slides-on");

    // Pembukaan halaman: yang terlihat muncul bergiliran (±80 ms per elemen), urut dari atas ke bawah.
    const visible = items
      .filter((el) => el.getBoundingClientRect().top < h * 0.9)
      .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
    visible.forEach((el, i) => {
      el.style.setProperty("--d", "0ms");
      timers.push(window.setTimeout(() => el.classList.add("in"), 60 + i * 80));
    });
    const initial = new Set(visible);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (initial.has(el) && !el.classList.contains("in")) continue; // masih menunggu giliran
          if (e.isIntersecting) {
            el.classList.add("in");
          } else if (e.boundingClientRect.top > 0) {
            // Keluar lewat bawah layar (gulir ke atas): berbalik menghilang.
            el.classList.remove("in");
          }
          // Keluar lewat atas layar: tetap tampil, sudah dilihat.
        }
      },
      { rootMargin: "0px 0px -14% 0px", threshold: 0 },
    );
    items.forEach((el) => io.observe(el));
    return () => {
      timers.forEach(clearTimeout);
      io.disconnect();
    };
  }
}
