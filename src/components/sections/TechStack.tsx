
import { techStack } from "@/data/techStack";
import TechIcon from "@/components/ui/TechIcon";
import TechChip from "@/components/ui/TechChip";
import SectionHeading from "@/components/ui/SectionHeading";
import T, { B } from "@/components/ui/T";

const rowTop = ["React", "Next.js", "TypeScript", "Tailwind CSS", "PHP", "Laravel", "MySQL", "Filament", "Inertia.js", "JavaScript", "Python", "scikit-learn", "pandas"];
const rowBottom = ["Kotlin", "Jetpack Compose", "Android", "Firebase", "Git", "GitHub", "Linux", "Nginx", "Vercel", "Flutter", "ESP32", "Arduino", "Telegram Bot"];

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  // Daftar digandakan agar loop -50% terlihat mulus tanpa jeda.
  const loop = [...items, ...items];
  return (
    <div className="marquee overflow-hidden py-2" aria-hidden="true">
      <div className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}>
        {loop.map((name, i) => (
          <div key={`${name}-${i}`} className="mr-4 flex shrink-0 items-center gap-3 rounded-2xl border border-line bg-surface/70 px-5 py-4">
            <TechIcon name={name} className="h-7 w-7" />
            <span className="text-sm font-medium">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <div>
        <SectionHeading
          title={<T en="Tools I build with" id="Tools yang saya pakai" />}
          description={
            <T
              en="A toolkit across web, backend, mobile, data, IoT, and IT infrastructure."
              id="Toolkit di web, backend, mobile, data, IoT, dan infrastruktur TI."
            />
          }
        />
      </div>

      <div className="-mx-5 mt-10 space-y-2 sm:-mx-8">
        <MarqueeRow items={rowTop} />
        <MarqueeRow items={rowBottom} reverse />
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-6">
        {techStack.map((group, i) => (
          <div key={group.label} className={`${i % 2 === 0 ? "slide-left" : "slide-right"} ${i < 4 ? "lg:col-span-3" : "lg:col-span-2"}`}>
            <div className="card-glow h-full rounded-3xl border border-line bg-surface/60 p-6">
              <h3 className="font-heading text-lg font-semibold">{group.label}</h3>
              <p className="mt-1 text-sm text-muted">
                <B v={group.hint} />
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <TechChip key={item} name={item} />
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
