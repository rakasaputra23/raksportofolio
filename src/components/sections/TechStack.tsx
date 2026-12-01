
/* eslint-disable @next/next/no-img-element */
import { techStack } from "@/data/techStack";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import T, { B } from "@/components/ui/T";

type Icon = { name: string; slug: string; invert?: boolean };

// Ikon dari Devicon (versi dipin agar stabil).
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";

const rowTop: Icon[] = [
  { name: "React", slug: "react" },
  { name: "Next.js", slug: "nextjs", invert: true },
  { name: "TypeScript", slug: "typescript" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
  { name: "PHP", slug: "php" },
  { name: "Laravel", slug: "laravel" },
  { name: "MySQL", slug: "mysql" },
];

const rowBottom: Icon[] = [
  { name: "Kotlin", slug: "kotlin" },
  { name: "Android", slug: "android" },
  { name: "Firebase", slug: "firebase" },
  { name: "Git", slug: "git" },
  { name: "GitHub", slug: "github", invert: true },
  { name: "Linux", slug: "linux" },
  { name: "Nginx", slug: "nginx" },
  { name: "Vercel", slug: "vercel", invert: true },
];

function MarqueeRow({ items, reverse = false }: { items: Icon[]; reverse?: boolean }) {
  // Daftar digandakan agar loop -50% terlihat mulus tanpa jeda.
  const loop = [...items, ...items];
  return (
    <div className="marquee overflow-hidden py-2" aria-hidden="true">
      <div className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}>
        {loop.map((icon, i) => (
          <div
            key={`${icon.slug}-${i}`}
            title={icon.name}
            className="card-glow mr-4 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface/70 backdrop-blur-sm hover:-translate-y-1 sm:h-20 sm:w-20"
          >
            <img
              src={`${DEVICON}/${icon.slug}/${icon.slug}-original.svg`}
              alt=""
              width={36}
              height={36}
              loading="lazy"
              className={`h-8 w-8 sm:h-9 sm:w-9 ${icon.invert ? "invert" : ""}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Reveal>
        <SectionHeading
          eyebrow="// tech stack"
          title={<T en="Tools I build with" id="Tools yang saya pakai" />}
          description={
            <T
              en="A toolkit across web, backend, mobile, and IT infrastructure."
              id="Toolkit di web, backend, mobile, dan infrastruktur TI."
            />
          }
        />
      </Reveal>

      <Reveal delay={0.05}>
        <div className="-mx-5 mt-10 space-y-2 sm:-mx-8">
          <MarqueeRow items={rowTop} />
          <MarqueeRow items={rowBottom} reverse />
        </div>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {techStack.map((group, i) => (
          <Reveal key={group.label} delay={i * 0.07}>
            <div className="card-glow h-full rounded-3xl border border-line bg-surface/60 p-6 backdrop-blur-sm hover:-translate-y-1">
              <h3 className="font-heading text-lg font-semibold">{group.label}</h3>
              <p className="mt-1 text-sm text-muted">
                <B v={group.hint} />
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-line bg-bg/60 px-2.5 py-1.5 font-mono text-xs text-fg/85 transition hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
