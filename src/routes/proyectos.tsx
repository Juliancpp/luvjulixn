import {
  Outlet,
  createFileRoute,
  useRouterState,
} from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal } from "@/components/site/Reveal";
import { Container } from "@/components/site/primitives";
import { projectFilters, projects, type ProjectFilter } from "@/lib/projects";
import { SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type ActiveFilter = "Todos" | ProjectFilter;

export const Route = createFileRoute("/proyectos")({
  head: () => ({
    meta: [
      { title: `Proyectos y sistemas construidos | ${SITE_CONFIG.name}` },
      {
        name: "description",
        content:
          "Exploro problemas reales mediante software, automatización, inteligencia artificial y arquitectura de sistemas.",
      },
    ],
  }),
  component: ProjectsRoute,
});

function ProjectsRoute() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  if (pathname !== "/proyectos") {
    return <Outlet />;
  }

  return <ProjectsPage />;
}

function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<ActiveFilter>("Todos");
  const filteredProjects = useMemo(() => {
    if (activeFilter === "Todos") return projects;
    return projects.filter((project) => project.filters.includes(activeFilter));
  }, [activeFilter]);

  return (
    <main
      id="contenido"
      tabIndex={-1}
      className="min-h-screen bg-background focus:outline-none"
    >
      <section className="premium-dark relative -mt-16 overflow-hidden pt-32 pb-20 text-white md:pt-36 md:pb-28">
        <div className="technical-grid technical-grid-dark absolute inset-0 opacity-55" />
        <div className="absolute right-[10%] top-24 h-72 w-72 rounded-full bg-[color:var(--blue-600)]/18 blur-3xl" />
        <Container>
          <Reveal className="relative max-w-4xl">
            <p className="eyebrow text-white/62">Trabajo seleccionado</p>
            <h1 className="section-title mt-5 font-display font-semibold text-white">
              Proyectos y sistemas construidos
            </h1>
            <p className="body-large mt-6 max-w-3xl text-white/72">
              Exploro problemas reales mediante software, automatización,
              inteligencia artificial y arquitectura de sistemas.
            </p>
          </Reveal>

          <div
            className="relative mt-10 flex flex-wrap gap-2"
            aria-label="Filtros de proyectos"
          >
            {projectFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "min-h-11 rounded-md border px-4 py-2 text-sm font-medium transition-colors",
                  activeFilter === filter
                    ? "border-white bg-white text-[color:var(--navy-950)]"
                    : "border-white/12 bg-white/[0.06] text-white/72 hover:bg-white/[0.12] hover:text-white",
                )}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="relative mt-12 grid gap-5 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <Reveal key={project.slug} as="article">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
