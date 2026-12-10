"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/components/ui/gsap";

const SEL = ".slide-up, .slide-left, .slide-right";

// Elemen .slide-up/.slide-left/.slide-right dianimasikan dengan GSAP + ScrollTrigger:
// - Saat halaman dibuka/berpindah, yang terlihat di layar muncul bergiliran sampai layar terisi.
// - Saat menggulir ke bawah, elemen baru meluncur masuk.
// - Saat menggulir ke atas, elemen yang kembali ke bawah layar berbalik menghilang (reverse).
// MutationObserver memastikan konten yang datang terlambat (streaming / perpindahan halaman) ikut terdeteksi.
export default function Slides() {
  useEffect(() => {
    const known = new WeakSet<Element>();
    const triggers: ScrollTrigger[] = [];
    const tweens: gsap.core.Tween[] = [];
    let debounce = 0;

    const offsets = (el: HTMLElement) => {
      const wide = window.matchMedia("(min-width: 1024px)").matches;
      const side = el.classList.contains("slide-left") ? -80 : el.classList.contains("slide-right") ? 80 : 0;
      return wide && side ? { x: side, y: 0 } : { x: 0, y: 56 };
    };

    const scan = () => {
      if (window.__skeleton) return; // tunggu skeleton perpindahan halaman lepas
      const fresh = Array.from(document.querySelectorAll<HTMLElement>(SEL)).filter((el) => !known.has(el));
      if (!fresh.length) return;
      const h = window.innerHeight;

      const siblings = new Map<Element, number>();
      const onScreen = fresh
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.top < h * 0.9 && r.bottom > 0;
        })
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);

      fresh.forEach((el) => {
        known.add(el);
        el.dataset.gs = "1";
        const from = offsets(el);
        gsap.set(el, { autoAlpha: 0, ...from });
        const tween = gsap.to(el, { autoAlpha: 1, x: 0, y: 0, duration: 0.9, ease: "expo.out", paused: true });
        tweens.push(tween);

        const n = siblings.get(el.parentElement as Element) ?? 0;
        siblings.set(el.parentElement as Element, n + 1);
        const loadIndex = onScreen.indexOf(el);
        // Tampil di layar saat dibuka: berurutan dari atas. Selain itu: jeda kecil antar saudara kandung.
        let delay = loadIndex >= 0 ? 0.06 + loadIndex * 0.08 : Math.min(n, 4) * 0.09;

        triggers.push(
          ScrollTrigger.create({
            trigger: el,
            start: "top 86%",
            onEnter: () => {
              tween.timeScale(1);
              gsap.delayedCall(delay, () => tween.play());
              delay = 0;
            },
            onLeaveBack: () => {
              tween.timeScale(1.6).reverse();
            },
          }),
        );
      });
      ScrollTrigger.refresh();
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
        const r = el.getBoundingClientRect();
        if (r.top < h * 0.8 && r.bottom > 0 && Number(gsap.getProperty(el, "opacity")) < 0.05 && !gsap.isTweening(el)) {
          gsap.to(el, { autoAlpha: 1, x: 0, y: 0, duration: 0.6, ease: "expo.out", overwrite: true });
        }
      });
    }, 900);

    return () => {
      mo.disconnect();
      window.removeEventListener("route-ready", scan);
      window.clearTimeout(debounce);
      window.clearInterval(guard);
      triggers.forEach((t) => t.kill());
      tweens.forEach((t) => t.kill());
    };
  }, []);

  return null;
}
