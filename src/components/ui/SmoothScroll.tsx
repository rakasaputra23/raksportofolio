"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Scroll meluncur halus untuk mouse/trackpad. Layar sentuh memakai scroll bawaan
// (sudah halus), dan semuanya mati jika pengguna memilih "reduce motion".
export default function SmoothScroll() {
  useEffect(() => {
    const ok = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;
    if (!ok) return;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, anchors: true });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
  return null;
}
