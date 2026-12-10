"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/components/ui/gsap";

// Menghitung naik dari 0 ke angka saat terlihat (GSAP + ScrollTrigger). Nilai non-angka ditampilkan apa adanya.
export default function CountUp({ value, duration = 1.2 }: { value: string; duration?: number }) {
  const m = value.match(/^(\d+)(.*)$/);
  const isNum = !!m;
  const target = m ? parseInt(m[1], 10) : 0;
  const suffix = m ? m[2] : "";
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!isNum || !el) return;
    const state = { n: 0 };
    el.textContent = `0${suffix}`;
    const tween = gsap.to(state, {
      n: target,
      duration,
      ease: "power3.out",
      paused: true,
      onUpdate: () => {
        el.textContent = `${Math.round(state.n)}${suffix}`;
      },
    });
    const st = ScrollTriggerOnce(el, () => tween.play());
    return () => {
      st.kill();
      tween.kill();
      el.textContent = `${target}${suffix}`;
    };
  }, [isNum, target, suffix, duration]);

  if (!isNum) return <>{value}</>;
  return (
    <span ref={ref}>
      {target}
      {suffix}
    </span>
  );
}

function ScrollTriggerOnce(el: Element, run: () => void) {
  return ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: run });
}
