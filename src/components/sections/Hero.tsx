import Link from "next/link";
import { site } from "@/data/site";
import type { Bi } from "@/i18n";
import T, { B } from "@/components/ui/T";
import ProfilePhoto from "@/components/ui/ProfilePhoto";
import TechOrbit from "@/components/ui/TechOrbit";
import { techCount } from "@/data/techStack";
import { getGithubActivity } from "@/lib/github";
import SocialLinks from "@/components/ui/SocialLinks";

const stats: { value: string; label: Bi }[] = [
  { value: "1+", label: { en: "Year as software developer", id: "Tahun sebagai software developer" } },
  { value: "14", label: { en: "Projects built", id: "Proyek dibangun" } },
  { value: String(techCount), label: { en: "Technologies used", id: "Teknologi dipakai" } },
  { value: "6 mo", label: { en: "Industry internship", id: "Magang di industri" } },
  { value: "1", label: { en: "Freelance project", id: "Proyek freelance" } },
];

export default async function Hero() {
  const github = await getGithubActivity();
  const allStats = github
    ? [...stats, { value: String(github.repos), label: github.includesPrivate ? { en: "GitHub repos", id: "Repo GitHub" } : { en: "Public GitHub repos", id: "Repo publik GitHub" } }]
    : stats;

  return (
    <section className="hero mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.15fr_0.85fr]">
      <div>
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 font-mono text-xs text-accent">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <T en={site.role} id={site.roleId} />
          </p>
        </div>

        <div>
          <h1 className="mt-6 font-heading text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-gradient">{site.name}</span>
          </h1>
        </div>

        <div>
          <p className="mt-5 max-w-xl font-heading text-xl text-fg sm:text-2xl">
            <T en={site.tagline} id={site.taglineId} />
          </p>
          <p className="mt-4 hidden max-w-xl leading-relaxed text-muted sm:block">
            <T en={site.description} id={site.descriptionId} />
          </p>
          <ul className="mt-5 hidden flex-wrap gap-2 sm:flex">
            {site.focusAreas.map((area) => (
              <li
                key={area.en}
                className="rounded-full border border-line bg-surface/60 px-3 py-1 font-mono text-xs text-fg/85"
              >
                <B v={area} />
              </li>
            ))}
          </ul>
          <p className="mt-5 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-fg/90">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="font-semibold text-[var(--ok-text)]">
              <T en="Open to work" id="Terbuka untuk bekerja" />
            </span>
            <span className="text-fg/80">
              <T en="Full-time roles and freelance projects" id="Posisi full-time dan proyek freelance" />
            </span>
          </p>
        </div>

        <div>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="rounded-full bg-warm px-7 py-3.5 text-sm font-semibold text-[#1a1204] transition hover:-translate-y-0.5 hover:bg-warm/90"
            >
              <T en="Explore Projects" id="Lihat Proyek" />
            </Link>
            <Link
              href={site.cvPage}
              className="rounded-full border border-line bg-surface/40 px-7 py-3.5 text-sm font-medium text-fg transition hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface"
            >
              <T en="View CV" id="Lihat CV" />
            </Link>
            <T
              en={
                <a
                  href={site.whatsapp.en}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line bg-surface/40 px-7 py-3.5 text-sm font-medium text-fg transition hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface"
                >
                  Chat on WhatsApp ↗
                </a>
              }
              id={
                <a
                  href={site.whatsapp.id}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line bg-surface/40 px-7 py-3.5 text-sm font-medium text-fg transition hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface"
                >
                  Chat WhatsApp ↗
                </a>
              }
            />
          </div>
          <SocialLinks className="mt-6" />
        </div>

        <div>
          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-x-4 gap-y-6 border-t border-line pt-6">
            {allStats.map((stat) => (
              <div key={stat.label.en}>
                <dt className="font-heading text-3xl font-bold tracking-tight text-fg">{stat.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-muted">
                  <B v={stat.label} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mx-auto w-full max-w-sm lg:max-w-none">
        <div className="parallax relative mx-auto my-14 w-[min(15rem,64vw)] sm:w-[19rem]">
          <TechOrbit>
            <div className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-primary/60 via-accent/20 to-transparent blur-2xl" />
            <div className="relative rounded-[2rem] bg-gradient-to-br from-accent/50 via-primary/30 to-line p-px">
              <ProfilePhoto />
            </div>
          </TechOrbit>
        </div>
      </div>
    </section>
  );
}
