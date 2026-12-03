"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import TechIcon, { techColor } from "@/components/ui/TechIcon";

const techs = [
  "Laravel", "PHP", "React", "Kotlin", "Jetpack Compose",
  "Python", "Android", "Firebase", "Arduino", "MySQL",
  "Telegram Bot", "Linux", "Git",
];

// Cincin tegak yang mengitari foto, dalam satuan lebar foto. Cukup lebar dan tinggi
// agar ikon hanya melintas di tepi foto dan tidak menutupi orang di tengahnya.
const RADIUS_X = 0.62;
const RADIUS_Y = 0.76;
const SECONDS_PER_TURN = 28;

function place(index: number, turn: number): CSSProperties {
  const angle = (index / techs.length + turn) * Math.PI * 2;
  const x = Math.cos(angle) * RADIUS_X * 100;
  const y = Math.sin(angle) * RADIUS_Y * 100;
  return {
    transform: `translate(-50%, -50%) translate(${x.toFixed(2)}cqw, ${y.toFixed(2)}cqw)`,
  };
}

// Cincin ikon teknologi yang berputar mengelilingi foto (children).
export default function TechOrbit({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last = 0;
    let turn = 0;
    const tick = (now: number) => {
      if (last) turn = (turn + (now - last) / (SECONDS_PER_TURN * 1000)) % 1;
      last = now;
      itemRefs.current.forEach((item, i) => item && Object.assign(item.style, place(i, turn)));
      frame = requestAnimationFrame(tick);
    };

    // Animasi hanya berjalan saat foto terlihat di layar.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative isolate [container-type:inline-size]">
      {/* Garis cincin berada di balik foto */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-violet/40"
        style={{ width: `${RADIUS_X * 200}cqw`, height: `${RADIUS_Y * 200}cqw` }}
      />
      <div className="relative z-10">{children}</div>
      <ul aria-label="Tech stack">
        {techs.map((name, i) => (
          <li
            key={name}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            title={name}
            className="absolute left-1/2 top-1/2 z-20 grid h-9 w-9 place-items-center rounded-full border bg-bg/90 shadow-md sm:h-11 sm:w-11"
            style={{ ...place(i, 0), borderColor: `color-mix(in srgb, ${techColor(name)} 55%, transparent)` }}
          >
            <TechIcon name={name} className="h-5 w-5 sm:h-6 sm:w-6" />
            <span className="sr-only">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
