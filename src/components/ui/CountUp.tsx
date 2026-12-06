"use client";
import { useEffect, useRef, useState } from "react";

// Menghitung naik dari 0 ke angka saat terlihat. Nilai non-angka ditampilkan apa adanya.
export default function CountUp({ value, duration = 1200 }: { value: string; duration?: number }) {
  const m = value.match(/^(\d+)(.*)$/);
  const isNum = !!m;
  const target = m ? parseInt(m[1], 10) : 0;
  const suffix = m ? m[2] : "";
  const [n, setN] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isNum) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - t0) / duration, 1);
          setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [isNum, target, duration]);

  if (!isNum) return <>{value}</>;
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}
