
import { techStack } from "@/data/techStack";
import TechChip from "@/components/ui/TechChip";
import SectionHeading from "@/components/ui/SectionHeading";
import T, { B } from "@/components/ui/T";

export default function TechStack() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <div>
        <SectionHeading
          title={<T en="Tools I build with" id="Tools yang saya pakai" />}
          description={
            <T
              en="A toolkit across web, backend, mobile, and IT infrastructure."
              id="Toolkit di web, backend, mobile, dan infrastruktur TI."
            />
          }
        />
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-6">
        {techStack.map((group, i) => (
          <div key={group.label} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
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
