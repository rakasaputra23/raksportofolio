"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/components/ui/gsap";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") gsap.registerPlugin(SplitText);

// Judul section (h2[data-split]) muncul kata demi kata dengan GSAP SplitText + ScrollTrigger.
// Tiap bahasa (EN/ID) dipecah sendiri, jadi pergantian bahasa tetap benar.
export default function SplitHeadings() {
  useEffect(() => {
    const done = new WeakSet<Element>();
    const cleanups: Array<() => void> = [];
    let timer = 0;

    const scan = () => {
      if (window.__skeleton) return;
      document.querySelectorAll<HTMLElement>("h2[data-split]").forEach((h) => {
        if (done.has(h)) return;
        done.add(h);
        const targets = h.querySelectorAll<HTMLElement>("[data-l]");
        (targets.length ? Array.from(targets) : [h]).forEach((t) => {
          const split = SplitText.create(t, { type: "words", mask: "words", wordsClass: "split-word" });
          gsap.set(split.words, { yPercent: 115 });
          const tween = gsap.to(split.words, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.07, paused: true });
          const st = ScrollTrigger.create({
            trigger: h,
            start: "top 88%",
            onEnter: () => tween.timeScale(1).play(),
            onLeaveBack: () => tween.timeScale(1.8).reverse(),
          });
          cleanups.push(() => {
            st.kill();
            tween.kill();
            split.revert();
          });
        });
      });
    };
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(scan, 120); // setelah Slides.tsx selesai memasang animasi blok
    };
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("route-ready", schedule);
    schedule();
    return () => {
      mo.disconnect();
      window.removeEventListener("route-ready", schedule);
      window.clearTimeout(timer);
      cleanups.forEach((c) => c());
    };
  }, []);
  return null;
}
