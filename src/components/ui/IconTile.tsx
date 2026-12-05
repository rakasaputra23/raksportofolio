import type { IconType } from "react-icons";

// Logo modern: kotak gelap bergradasi (gaya ikon GitHub) dengan ikon putih; semua logo memakai nada "ink" agar seragam.
export const tones = {
  brand: "linear-gradient(135deg,#2563eb,#38bdf8)",
  sky: "linear-gradient(135deg,#0ea5e9,#2dd4bf)",
  deep: "linear-gradient(135deg,#1d4ed8,#3b82f6)",
  cyan: "linear-gradient(135deg,#3b82f6,#22d3ee)",
  ink: "linear-gradient(135deg,#0f172a,#334155)",
  warm: "linear-gradient(135deg,#f59e0b,#f97316)",
  ocean: "linear-gradient(135deg,#0369a1,#38bdf8)",
} as const;

export default function IconTile({
  Icon,
  tone = "ink",
  className = "h-11 w-11 text-xl",
}: {
  Icon: IconType;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      style={{ background: tones[tone], boxShadow: "0 8px 20px -10px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.14), inset 0 0 0 1px rgba(148,163,184,.22)" }}
      className={`grid shrink-0 place-items-center rounded-xl text-white ${className}`}
    >
      <Icon />
    </span>
  );
}
