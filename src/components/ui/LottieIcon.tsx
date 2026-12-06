"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

// lottie-web (versi ringan) dimuat belakangan agar halaman awal tetap cepat.
export default function LottieIcon({
  data,
  loop = true,
  className = "",
  style,
}: {
  data: object;
  loop?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let anim: { destroy: () => void } | undefined;
    let cancelled = false;
    import("lottie-web/build/player/lottie_light").then((m) => {
      if (cancelled || !ref.current) return;
      anim = m.default.loadAnimation({
        container: ref.current,
        renderer: "svg",
        loop,
        autoplay: true,
        animationData: JSON.parse(JSON.stringify(data)),
      });
    });
    return () => {
      cancelled = true;
      anim?.destroy();
    };
  }, [data, loop]);

  return <span ref={ref} aria-hidden className={`inline-block ${className}`} style={style} />;
}
