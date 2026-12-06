import TechIcon, { techColor } from "@/components/ui/TechIcon";

export default function TechChip({ name }: { name: string }) {
  const c = techColor(name);
  return (
    <li
      className="inline-flex items-center gap-2 rounded-xl border py-1.5 pl-2 pr-3 text-xs text-fg/90 transition duration-300 hover:-translate-y-0.5 hover:brightness-125"
      style={{
        borderColor: `color-mix(in srgb, ${c} 38%, transparent)`,
        background: `color-mix(in srgb, ${c} 10%, transparent)`,
      }}
    >
      <TechIcon name={name} />
      {name}
    </li>
  );
}
