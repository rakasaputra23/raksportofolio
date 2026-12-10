import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps extends ComponentPropsWithoutRef<"div"> {
  reverse?: boolean;
  pauseOnHover?: boolean;
  vertical?: boolean;
  repeat?: number;
}

// Marquee gaya Magic UI: konten digandakan `repeat` kali lalu digeser tanpa putus.
export function Marquee({ className, reverse = false, pauseOnHover = false, vertical = false, repeat = 4, children, ...props }: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn("group flex overflow-hidden p-2 [--duration:50s] [--gap:1rem] [gap:var(--gap)]", vertical ? "flex-col" : "flex-row", className)}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "flex shrink-0 justify-around [gap:var(--gap)]",
            vertical ? "animate-marquee-vertical flex-col" : "animate-marquee flex-row",
            pauseOnHover && "group-hover:[animation-play-state:paused] group-active:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
