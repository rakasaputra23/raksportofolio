import type { ReactNode } from "react";
import Link from "next/link";

type Props = {
  title: ReactNode;
  description?: ReactNode;
  action?: { href: string; label: ReactNode };
};

export default function SectionHeading({ title, description, action }: Props) {
  return (
    <div className="slide-up flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <h2 className="text-balance font-heading text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 text-muted">{description}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex items-center gap-2 text-sm font-medium text-strong transition hover:text-accent"
        >
          {action.label}
          <span aria-hidden className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      )}
    </div>
  );
}
