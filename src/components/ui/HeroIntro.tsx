"use client";

import { useEffect } from "react";
import { gsap } from "@/components/ui/gsap";

// Pembuka hero dengan GSAP timeline: kolom kiri muncul berurutan, foto menyusul.
export default function HeroIntro() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    if (!hero) return;
    const left = Array.from(hero.querySelectorAll<HTMLElement>(":scope > div:first-child > *"));
    const right = hero.querySelector<HTMLElement>(":scope > div:last-child");
    const all = [...left, ...(right ? [right] : [])];
    all.forEach((el) => (el.dataset.gs = "1"));
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.fromTo(left, { autoAlpha: 0, y: 44 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 });
    if (right) tl.fromTo(right, { autoAlpha: 0, y: 44, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 1.2 }, 0.25);
    return () => {
      tl.kill();
      gsap.set(all, { clearProps: "all" });
    };
  }, []);
  return null;
}
