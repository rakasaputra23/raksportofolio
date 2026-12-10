"use client";

import { useEffect } from "react";
import { motion, useScroll } from "motion/react";
import { gsap } from "@/components/ui/gsap";

// Cahaya pada kartu mengikuti kursor (satu pembaruan per tick GSAP), plus garis progres membaca di atas halaman (Motion).
export default function Spotlight() {
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    // Layar sentuh tidak butuh efek kursor, jadi listener tidak dipasang.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let last: PointerEvent | null = null;
    const apply = () => {
      const e = last;
      if (!e) return;
      last = null;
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
    const onMove = (e: PointerEvent) => {
      last = e;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    gsap.ticker.add(apply);
    return () => {
      gsap.ticker.remove(apply);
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
