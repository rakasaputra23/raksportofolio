import { featuredProjects } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import T from "@/components/ui/T";

export default function FeaturedProjects() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <div>
        <SectionHeading
          title={<T en="Selected work" id="Karya pilihan" />}
          description={
            <T
              en="Real applications built for real users, from mobile tracking to internal business systems."
              id="Aplikasi nyata untuk pengguna nyata, dari pelacakan mobile sampai sistem bisnis internal."
            />
          }
          action={{ href: "/projects", label: <T en="All projects" id="Semua proyek" /> }}
        />
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr]">
        {featuredProjects.map((project, i) => (
          <div key={project.slug} className={`${i === 0 ? "slide-left md:col-span-2 lg:col-span-1 lg:row-span-2" : "slide-right"}`}>
            <ProjectCard project={project} index={i} large={i === 0} />
          </div>
        ))}
      </div>
    </section>
  );
}
