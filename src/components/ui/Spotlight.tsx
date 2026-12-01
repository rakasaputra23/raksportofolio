"use client";

import { useEffect } from "react";
import { motion, useScroll } from "framer-motion";

// Cahaya pada kartu mengikuti kursor, plus garis progres membaca di atas halaman.
export default function Spotlight() {
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>(".card-glow");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <motion.div
      aria-hidden
      style={{ scaleX: scrollYProgress }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent"
    />
  );
}
