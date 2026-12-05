import type { Metadata } from "next";
import Link from "next/link";
import { certifications, education, experience, highSchool, isCurrent } from "@/data/experience";
import { zip } from "@/i18n";
import SectionHeading from "@/components/ui/SectionHeading";
import T, { B } from "@/components/ui/T";
import CertCard from "@/components/ui/CertCard";
import { FaBuilding, FaGraduationCap, FaLaptopCode, FaPeopleGroup, FaSchool, FaBusSimple } from "react-icons/fa6";
import type { IconType } from "react-icons";
import IconTile from "@/components/ui/IconTile";

const roleIcon: Record<string, IconType> = {
  freelance: FaLaptopCode,
  "final-project": FaBusSimple,
  "inka-intern": FaBuilding,
  himatif: FaPeopleGroup,
};

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Freelance work, final project, internship, organization, education, and certifications of Mohammad Raka Saputra.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="slide-up">
        <p className="font-mono text-sm text-accent">{"// experience"}</p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight sm:text-6xl">
          <span className="text-gradient">
            <T en="Experience" id="Pengalaman" />
          </span>
        </h1>
        <p className="mt-5 max-w-2xl text-muted">
          <T
            en="Freelance work, my final project, my internship, and leadership roles in my campus organization."
            id="Pekerjaan freelance, tugas akhir, magang, dan peran kepemimpinan di organisasi kampus saya."
          />
        </p>
      </div>

      <ol className="relative mt-14 space-y-8 pl-6 sm:pl-9">
        <span aria-hidden className="absolute -left-px top-0 bottom-0 w-px" style={{ background: "linear-gradient(to bottom, var(--accent) 0, var(--accent) 8rem, var(--line) 20rem)" }} />
        {experience.map((item) => {
          const cur = isCurrent(item);
          return (
          <li key={item.key} className="relative">
            <span className={`absolute -left-[2.05rem] top-8 rounded-full sm:-left-[2.8rem] ${cur ? "h-3.5 w-3.5 bg-accent ring-4 ring-bg" : "h-3 w-3 border-2 border-muted/50 bg-bg"}`}>
              {cur && <span className="absolute inset-0 animate-ping rounded-full bg-accent/60" />}
            </span>
            <div className="slide-up">
              <div className="card-glow rounded-3xl border border-line bg-surface/60 p-6 sm:p-8">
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
                <h2 className="mt-0 font-heading text-2xl font-semibold tracking-tight">
                  <B v={item.role} />
                </h2>
                <p className="text-muted">
                  <B v={item.org} />
                </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-3 leading-relaxed text-muted">
                  {zip(item.points).map((point) => (
                    <li key={point.en} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <B v={point} />
                    </li>
                  ))}
                </ul>

                {item.tags && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line bg-bg/60 px-3 py-1 font-mono text-xs text-fg/80"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </li>
          );
        })}
      </ol>

      <section className="mt-20">
        <div className="slide-up">
          <SectionHeading title={<T en="Education" id="Pendidikan" />} />
        </div>
        <div className="slide-up">
          <div className="card-glow mt-8 rounded-3xl border border-line bg-surface/60 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <IconTile Icon={FaGraduationCap} className="h-12 w-12 text-2xl" />
              <div>
                <h3 className="font-heading text-xl font-semibold">
                  <B v={education.program} />
                </h3>
                <p className="text-muted">{education.school}</p>
              </div>
            </div>
            <p className="mt-1 font-mono text-xs text-accent">
              {education.period} · <T en="GPA" id="IPK" /> {education.gpa}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              <B v={education.note} />
            </p>
          </div>
        </div>
        <div className="slide-up">
          <div className="card-glow mt-5 rounded-3xl border border-line bg-surface/60 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <IconTile Icon={FaSchool} className="h-12 w-12 text-2xl" />
              <div>
                <h3 className="font-heading text-xl font-semibold">{highSchool.school}</h3>
                <p className="text-muted">
                  <B v={highSchool.program} />
                </p>
              </div>
            </div>
            <p className="mt-1 font-mono text-xs text-accent">{highSchool.period}</p>
          </div>
        </div>
      </section>

      <section className="mt-20">
        <div className="slide-up">
          <SectionHeading
            title={<T en="Certifications" id="Sertifikasi" />}
          />
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {certifications.map((c) => (
            <CertCard key={c.title.en} c={c} />
          ))}
        </div>
      </section>

      <div className="slide-up">
        <div className="mt-16 text-center">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-medium text-strong transition hover:text-accent"
          >
            <T en="See what I built" id="Lihat yang sudah saya bangun" />
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
