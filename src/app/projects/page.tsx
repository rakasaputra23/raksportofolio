import type { Metadata } from "next";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import T from "@/components/ui/T";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected web and mobile projects by Mohammad Raka Saputra.",
  alternates: { canonical: "/projects" },
};

// Total proyek yang sudah dikerjakan; yang belum punya halaman detail tampil sebagai "Coming soon".
const TOTAL_PROJECTS = 14;

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="slide-up">
        <p className="font-mono text-sm text-accent">{"// projects"}</p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight sm:text-6xl">
          <span className="text-gradient">
            <T en="Things I have built" id="Yang sudah saya bangun" />
          </span>
        </h1>
        <p className="mt-5 max-w-2xl text-muted">
          <T
            en="A collection of web and mobile applications, from real-time tracking systems to internal business tools. Open a project to see the problem, features, and my role."
            id="Kumpulan aplikasi web dan mobile, dari sistem pelacakan real-time sampai alat bisnis internal. Buka sebuah proyek untuk melihat masalah, fitur, dan peran saya."
          />
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <div key={project.slug}>
            <ProjectCard project={project} index={i} />
          </div>
        ))}
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: Math.max(TOTAL_PROJECTS - projects.length, 0) }, (_, i) => (
          <li
            key={i}
            className="flex min-h-36 flex-col justify-between rounded-3xl border border-dashed border-line bg-surface/30 p-5"
          >
            <span className="font-mono text-xs text-muted">
              {String(projects.length + i + 1).padStart(2, "0")}
            </span>
            <div className="slide-up">
              <p className="flex items-center gap-2 font-heading text-lg font-semibold">
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-accent" />
                Coming soon
              </p>
              <p className="mt-1 text-xs text-muted">
                <T en="More details later" id="Detail menyusul" />
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
