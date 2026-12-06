import Link from "next/link";
import { localize, type Project } from "@/data/projects";
import TechChip from "@/components/ui/TechChip";
import T from "@/components/ui/T";
import CoverImage from "@/components/ui/CoverImage";

type Props = {
  project: Project;
  index: number;
  large?: boolean;
};

export default function ProjectCard({ project, index, large = false }: Props) {
  const id = localize(project, "id");
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card-glow tilt group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface/60"
    >
      {/* Cover: screenshot 1 jika ada, jika tidak tampil visual gradient */}
      <div className={`relative ${large ? "h-56 lg:h-auto lg:min-h-80 lg:flex-1" : "h-44"} overflow-hidden border-b border-line bg-gradient-to-br from-primary/25 via-surface to-bg`}>
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-violet/25 blur-3xl transition-transform duration-500 group-hover:scale-125" />
        <CoverImage
          src={`/images/projects/${project.slug}/1.png`}
          alt={`${project.title} preview`}
          sizes={large ? "(min-width: 1024px) 900px, 100vw" : "(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg from-10% via-bg/70 via-35% to-transparent to-70%" />
        <span className="absolute left-5 top-4 rounded-full bg-bg/70 px-2.5 py-1 font-mono text-xs text-accent backdrop-blur">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="absolute bottom-4 left-5 font-heading text-2xl font-semibold tracking-tight">
          {project.title}
        </span>
      </div>

      <div className={`flex flex-col p-6 ${large ? "" : "flex-1"}`}>
        <p className="font-mono text-xs text-accent"><T en={project.category} id={id.category} />
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          <T en={project.summary} id={id.summary} />
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <TechChip key={tech} name={tech} />
          ))}
        </ul>

        <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 px-4 py-2 text-sm font-medium text-accent transition-all duration-300 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white group-hover:shadow-[0_10px_24px_-10px_var(--primary)]">
          <T en="View project" id="Lihat proyek" />
          <span aria-hidden className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
