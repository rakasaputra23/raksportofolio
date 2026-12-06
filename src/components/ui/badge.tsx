import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-fg/15 bg-fg/5 px-3 py-1 text-xs font-medium text-fg/80 transition-colors hover:border-[var(--primary)] hover:bg-[var(--primary)]/10",
        className
      )}
      {...props}
    />
  );
}
