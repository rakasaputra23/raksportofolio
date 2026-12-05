"use client";

import { useEffect } from "react";

const SEL = ".slide-up, .slide-left, .slide-right";

// Elemen .slide-up/.slide-left/.slide-right:
// - Saat halaman dibuka/di-refresh/berpindah, yang terlihat di layar muncul bergiliran sampai layar terisi.
// - Saat menggulir ke bawah, elemen baru meluncur masuk.
// - Saat menggulir ke atas, hanya elemen di bagian bawah layar yang berbalik menghilang; yang di atas (sudah dilihat) tetap.
// Memakai MutationObserver, jadi konten yang datang terlambat (streaming / perpindahan halaman) pasti ikut terdeteksi
// dan tidak pernah tertinggal tersembunyi.
export default function Slides() {
  useEffect(() => {
    const known = new WeakSet<Element>();
    const waiting = new WeakSet<Element>(); // sedang menunggu gilirannya (jangan disentuh IntersectionObserver)
    const timers = new Set<number>();
    let debounce = 0;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (waiting.has(el)) continue;
          if (e.isIntersecting) el.classList.add("in");
          else if (e.boundingClientRect.top > 0) el.classList.remove("in"); // keluar lewat bawah: berbalik menghilang
          // keluar lewat atas: tetap tampil, sudah dilihat
        }
      },
      { rootMargin: "0px 0px -14% 0px", threshold: 0 },
    );

    const scan = () => {
      if (window.__skeleton) return; // tunggu skeleton perpindahan halaman lepas
      const fresh = Array.from(document.querySelectorAll<HTMLElement>(SEL)).filter((el) => !known.has(el));
      if (!fresh.length) return;
      const h = window.innerHeight;

      // Jeda berurutan antar saudara kandung untuk elemen yang masuk saat menggulir.
      const seen = new Map<Element, number>();
      fresh.forEach((el) => {
        known.add(el);
        const n = seen.get(el.parentElement as Element) ?? 0;
        seen.set(el.parentElement as Element, n + 1);
        el.style.setProperty("--d", `${Math.min(n, 4) * 90}ms`);
      });

      // Yang sudah terlihat di layar: muncul bergiliran dari atas ke bawah.
      const visible = fresh
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.top < h * 0.9 && r.bottom > 0;
        })
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
      visible.forEach((el, i) => {
        waiting.add(el);
        el.style.setProperty("--d", "0ms");
        const t = window.setTimeout(() => {
          el.classList.add("in");
          waiting.delete(el);
          timers.delete(t);
        }, 60 + i * 80);
        timers.add(t);
      });

      fresh.forEach((el) => io.observe(el));
    };

    const schedule = () => {
      window.clearTimeout(debounce);
      debounce = window.setTimeout(scan, 70); // kumpulkan seluruh konten halaman dulu, baru dimunculkan
    };

    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("route-ready", scan);
    scan();

    // Jaring pengaman: tidak boleh ada elemen di layar yang tertinggal tersembunyi.
    const guard = window.setInterval(() => {
      if (window.__skeleton) return;
      const h = window.innerHeight;
      document.querySelectorAll<HTMLElement>(SEL).forEach((el) => {
        if (!known.has(el)) return scan();
        if (el.classList.contains("in") || waiting.has(el)) return;
        const r = el.getBoundingClientRect();
        if (r.top < h * 0.8 && r.bottom > 0) el.classList.add("in");
      });
    }, 900);

    return () => {
      mo.disconnect();
      io.disconnect();
      window.removeEventListener("route-ready", scan);
      window.clearTimeout(debounce);
      window.clearInterval(guard);
      timers.forEach(clearTimeout);
    };
  }, []);

  return null;
}
