import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { formatProjectType, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <Link
      to="/proyectos/$slug"
      params={{ slug: project.slug }}
      className={cn(
        "group lift-card glow-on-hover flex min-h-full flex-col justify-between overflow-hidden rounded-xl border border-[color:var(--border-soft)] bg-white p-4 shadow-[0_18px_50px_-42px_rgba(6,19,33,.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:p-5",
        className,
      )}
    >
      <div>
        <ProjectVisual project={project} className="mb-5" />
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="rounded-md bg-secondary px-2.5 py-1 font-medium text-foreground">
            {project.category}
          </span>
          <span className="rounded-md border border-border px-2.5 py-1">
            {formatProjectType(project.type)}
          </span>
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold leading-tight text-foreground sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {project.shortDescription}
        </p>
        <div className="mt-5 space-y-3 text-sm">
          <p className="text-muted-foreground">
            <span className="font-medium text-foreground">Problema. </span>
            {project.problem}
          </p>
          <p className="text-muted-foreground">
            <span className="font-medium text-foreground">Solución. </span>
            {project.solution}
          </p>
        </div>
      </div>

      <div className="mt-7 border-t border-border pt-5">
        <ul className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          {project.technologies.slice(0, 5).map((technology) => (
            <li
              key={technology}
              className="rounded-md bg-secondary px-2.5 py-1"
            >
              {technology}
            </li>
          ))}
        </ul>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--blue-700)]">
          Ver caso de estudio
          <ArrowUpRight
            className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </div>
    </Link>
  );
}
