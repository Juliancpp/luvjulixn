import {
  Outlet,
  createFileRoute,
  useRouterState,
} from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/site/ProjectCard";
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
      <section className="pt-16 pb-20 md:pt-24 md:pb-28">
        <Container>
          <div className="max-w-3xl">
            <p className="eyebrow">Trabajo seleccionado</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              Proyectos y sistemas construidos
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Exploro problemas reales mediante software, automatización,
              inteligencia artificial y arquitectura de sistemas.
            </p>
          </div>

          <div
            className="mt-10 flex flex-wrap gap-2"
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
                    ? "border-[color:var(--navy)] bg-[color:var(--navy)] text-[color:var(--navy-foreground)]"
                    : "border-border bg-card text-foreground hover:bg-secondary",
                )}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
