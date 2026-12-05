import { FaLanguage, FaShieldHalved } from "react-icons/fa6";
import IconTile from "@/components/ui/IconTile";
import type { Certification } from "@/data/experience";
import { B } from "@/components/ui/T";

export default function CertCard({ c }: { c: Certification }) {
  return (
    <div className="card-glow h-full rounded-3xl border border-line bg-surface/60 p-6">
      <div className="flex items-start justify-between gap-3">
        <IconTile Icon={/cyber|security|siber/i.test(c.title.en) ? FaShieldHalved : FaLanguage} className="h-12 w-12 text-2xl" />
        {c.badge && (
          <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] text-accent">
            <B v={c.badge} />
          </span>
        )}
      </div>
      <h3 className="mt-4 font-heading text-lg font-semibold">
        <B v={c.title} />
      </h3>
      <p className="mt-1 text-sm text-accent">
        <B v={c.issuer} />
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        <B v={c.summary} />
      </p>
      <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-xs">
        {c.facts.map((f) => (
          <div key={f.label.en} className="flex justify-between gap-4">
            <dt className="text-muted">
              <B v={f.label} />
            </dt>
            <dd className="text-right font-mono text-fg">
              <B v={f.value} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
