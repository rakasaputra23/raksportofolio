"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import TechIcon from "@/components/ui/TechIcon";

const techs = [
  "Laravel", "PHP", "React", "Kotlin", "Jetpack Compose",
  "Android", "Firebase", "MySQL", "Linux", "Git",
];

// Bentuk cincin, dalam satuan lebar foto: jari-jari, kemiringan, dan posisi vertikal.
const RADIUS_X = 0.6;
const RADIUS_Y = 0.17;
const TILT = (-9 * Math.PI) / 180;
const CENTER_Y = "42%";
const SECONDS_PER_TURN = 22;

function place(index: number, turn: number): CSSProperties {
  const angle = (index / techs.length + turn) * Math.PI * 2;
  const x = Math.cos(angle) * RADIUS_X;
  const y = Math.sin(angle) * RADIUS_Y;
  const rx = x * Math.cos(TILT) - y * Math.sin(TILT);
  const ry = x * Math.sin(TILT) + y * Math.cos(TILT);
  // depth: 0 = paling belakang, 1 = paling depan
  const depth = (Math.sin(angle) + 1) / 2;
  return {
    transform: `translate(-50%, -50%) translate(${(rx * 100).toFixed(2)}cqw, ${(ry * 100).toFixed(2)}cqw) scale(${(0.72 + depth * 0.38).toFixed(3)})`,
    opacity: Number((0.55 + depth * 0.45).toFixed(3)),
    zIndex: Math.sin(angle) > 0 ? 30 : 1,
  };
}

// Setengah garis cincin: bagian belakang berada di balik foto, bagian depan di atasnya.
function RingLine({ front }: { front: boolean }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute left-1/2 rounded-[50%] border ${
        front
          ? "z-20 border-accent/70 drop-shadow-[0_0_6px_rgba(96,165,250,0.8)]"
          : "z-[1] border-accent/35"
      }`}
      style={{
        top: CENTER_Y,
        width: `${RADIUS_X * 200}cqw`,
        height: `${RADIUS_Y * 200}cqw`,
        transform: `translate(-50%, -50%) rotate(${TILT}rad)`,
        clipPath: front ? "inset(50% -10px -10px -10px)" : "inset(-10px -10px 50% -10px)",
      }}
    />
  );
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
      <RingLine front={false} />
      <div className="relative z-10">{children}</div>
      <RingLine front />
      <ul aria-label="Tech stack">
        {techs.map((name, i) => (
          <li
            key={name}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            title={name}
            className="absolute left-1/2 grid h-10 w-10 place-items-center rounded-full border border-accent/40 bg-bg/90 shadow-[0_0_18px_-4px_rgba(37,99,235,0.9)] sm:h-12 sm:w-12"
            style={{ top: CENTER_Y, ...place(i, 0) }}
          >
            <TechIcon name={name} className="h-5 w-5 sm:h-6 sm:w-6" />
            <span className="sr-only">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
