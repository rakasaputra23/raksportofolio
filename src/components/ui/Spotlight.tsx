"use client";

import { useEffect } from "react";
import { motion, useScroll } from "framer-motion";

// Cahaya pada kartu mengikuti kursor, plus garis progres membaca di atas halaman.
export default function Spotlight() {
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    // Layar sentuh tidak butuh efek kursor, jadi listener tidak dipasang.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    const apply = (e: PointerEvent) => {
      const root = document.documentElement.style;
      root.setProperty("--px", `${(e.clientX / window.innerWidth - 0.5) * 14}px`);
      root.setProperty("--py", `${(e.clientY / window.innerHeight - 0.5) * 14}px`);
      const card = (e.target as Element).closest<HTMLElement>(".card-glow");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
      card.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 4}deg`);
      card.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 4}deg`);
    };
    // Maksimal satu pembaruan per frame.
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => apply(e));
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <motion.div
      aria-hidden
      style={{ scaleX: scrollYProgress }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-primary via-violet to-cyan"
    />
  );
}
