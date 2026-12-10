"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/components/ui/gsap";

// Scroll meluncur halus untuk mouse/trackpad (Lenis), disinkronkan dengan GSAP ScrollTrigger
// lewat satu ticker. Layar sentuh memakai scroll bawaan (sudah halus).
export default function SmoothScroll() {
  useEffect(() => {
    const ok = window.matchMedia("(pointer: fine)").matches;
    if (!ok) return;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}
