import type { IconType } from "react-icons";

// Logo seragam: kotak berwarna tema (biru), dipakai di kartu agar ikon terasa satu keluarga.
export default function IconTile({ Icon, className = "h-11 w-11 text-xl" }: { Icon: IconType; className?: string }) {
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-xl border border-accent/25 bg-gradient-to-br from-accent/20 to-primary/10 text-accent ${className}`}
    >
      <Icon />
    </span>
  );
}
