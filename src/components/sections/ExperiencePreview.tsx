import { experience, isCurrent } from "@/data/experience";
import { zip } from "@/i18n";
import SectionHeading from "@/components/ui/SectionHeading";
import T, { B } from "@/components/ui/T";
import { FaBuilding, FaLaptopCode, FaPeopleGroup, FaBusSimple } from "react-icons/fa6";
import type { IconType } from "react-icons";
import IconTile from "@/components/ui/IconTile";

const roleIcon: Record<string, IconType> = {
  freelance: FaLaptopCode,
  "final-project": FaBusSimple,
  "inka-intern": FaBuilding,
  himatif: FaPeopleGroup,
};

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

      <ol className="relative mt-10 space-y-4 pl-6 sm:pl-8">
        <span aria-hidden className="absolute -left-px top-0 bottom-0 w-px" style={{ background: "linear-gradient(to bottom, var(--accent) 0, var(--accent) 6rem, var(--line) 16rem)" }} />
        {experience.slice(0, 3).map((item) => {
          const cur = isCurrent(item);
          return (
          <li key={item.key} className="relative">
            <span className={`absolute -left-[2.05rem] top-7 sm:-left-[2.55rem] rounded-full ${cur ? "h-3.5 w-3.5 bg-accent ring-4 ring-bg" : "h-3 w-3 border-2 border-muted/50 bg-bg"}`}>
              {cur && <span className="absolute inset-0 animate-ping rounded-full bg-accent/60" />}
            </span>
            <div className="slide-right">
              <div className="card-glow rounded-3xl border border-line bg-surface/60 p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className={`font-mono text-xs ${cur ? "font-semibold text-accent" : "text-muted"}`}>
                    {cur && <span aria-hidden className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />}
                    <B v={item.period} />
                  </p>
                  <span className="rounded-full border border-line bg-bg/60 px-3 py-1 font-mono text-xs text-muted">
                    <B v={item.type} />
                  </span>
                </div>
                <div className="mt-4 flex items-start gap-4">
                  <IconTile Icon={roleIcon[item.key] ?? FaLaptopCode} />
                  <div className="min-w-0">
                <h3 className="mt-0 font-heading text-xl font-semibold">
                  <B v={item.role} />
                </h3>
                <p className="text-muted">
                  <B v={item.org} />
                </p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                  {zip(item.points).slice(0, 2).map((point) => (
                    <li key={point.en} className="flex gap-3">
                      <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted/60" />
                      <B v={point} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
          );
        })}
      </ol>
    </section>
  );
}
