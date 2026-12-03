import { experience } from "@/data/experience";
import { zip } from "@/i18n";
import SectionHeading from "@/components/ui/SectionHeading";
import T, { B } from "@/components/ui/T";

export default function ExperiencePreview() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <div>
        <SectionHeading
          title={<T en="Where I have worked and built" id="Tempat saya bekerja dan berkarya" />}
          action={{
            href: "/experience",
            label: <T en="Full experience" id="Pengalaman lengkap" />,
          }}
        />
      </div>

      <ol className="relative mt-10 space-y-4 border-l border-line pl-6 sm:pl-8">
        {experience.slice(0, 3).map((item) => (
          <li key={item.key} className="relative">
            <span className="absolute -left-[1.95rem] top-7 h-3 w-3 rounded-full bg-accent ring-4 ring-bg sm:-left-[2.45rem]" />
            <div className="slide-right">
              <div className="card-glow rounded-3xl border border-line bg-surface/60 p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs text-accent">
                    <B v={item.period} />
                  </p>
                  <span className="rounded-full border border-line bg-bg/60 px-3 py-1 font-mono text-xs text-muted">
                    <B v={item.type} />
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-xl font-semibold">
                  <B v={item.role} />
                </h3>
                <p className="text-muted">
                  <B v={item.org} />
                </p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                  {zip(item.points).slice(0, 2).map((point) => (
                    <li key={point.en} className="flex gap-3">
                      <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet" />
                      <B v={point} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
