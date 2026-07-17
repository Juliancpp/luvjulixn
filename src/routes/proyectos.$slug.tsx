import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { ProjectCard } from "@/components/site/ProjectCard";
import { ProjectVisual } from "@/components/site/ProjectVisual";
import { Reveal } from "@/components/site/Reveal";
import { Container } from "@/components/site/primitives";
import { createWhatsAppUrl } from "@/lib/contact";
import {
  formatProjectType,
  getProject,
  projects,
  type Project,
} from "@/lib/projects";
import { SITE_CONFIG } from "@/lib/site-config";

export const Route = createFileRoute("/proyectos/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.project.title} | ${SITE_CONFIG.name}` },
          { name: "description", content: loaderData.project.shortDescription },
        ]
      : [{ title: `Proyecto no encontrado | ${SITE_CONFIG.name}` }],
  }),
  component: ProjectDetail,
  notFoundComponent: ProjectNotFound,
});

function ProjectNotFound() {
  return (
    <main
      id="contenido"
      tabIndex={-1}
      className="min-h-screen bg-background focus:outline-none"
    >
      <section className="premium-dark -mt-16 py-32 text-center text-white">
        <Container>
          <p className="eyebrow text-white/62">Proyecto</p>
          <h1 className="mt-4 text-3xl font-semibold text-white">
            Este proyecto no existe.
          </h1>
          <Link
            to="/proyectos"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md border border-white/14 bg-white/[0.06] px-4 py-2 text-sm font-medium text-white hover:bg-white/[0.12]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Volver a proyectos
          </Link>
        </Container>
      </section>
    </main>
  );
}

function TextSection({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title?: string;
  children: string;
}) {
  if (!children) return null;

  return (
    <section>
      <p className="eyebrow">{eyebrow}</p>
      {title ? (
        <h2 className="mt-3 text-2xl font-semibold text-foreground">{title}</h2>
      ) : null}
      <p className="mt-3 text-base leading-relaxed text-muted-foreground">
        {children}
      </p>
    </section>
  );
}

function ListSection({
  eyebrow,
  title,
  items,
}: {
  eyebrow: string;
  title?: string;
  items?: string[];
}) {
  if (!items?.length) return null;

  return (
    <section>
      <p className="eyebrow">{eyebrow}</p>
      {title ? (
        <h2 className="mt-3 text-2xl font-semibold text-foreground">{title}</h2>
      ) : null}
      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--accent)]"
              aria-hidden
            />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function SummaryAside({ project }: { project: Project }) {
  return (
    <aside className="space-y-5">
      <div className="rounded-lg border border-border bg-card p-6">
        <p className="eyebrow">Resumen</p>
        <dl className="mt-5 space-y-4 text-sm">
          <div>
            <dt className="font-medium text-foreground">Categoría</dt>
            <dd className="mt-1 text-muted-foreground">{project.category}</dd>
          </div>
          <div>
            <dt className="font-medium text-foreground">Tipo de proyecto</dt>
            <dd className="mt-1 text-muted-foreground">
              {formatProjectType(project.type)}
            </dd>
          </div>
          {project.status ? (
            <div>
              <dt className="font-medium text-foreground">Estado</dt>
              <dd className="mt-1 text-muted-foreground">{project.status}</dd>
            </div>
          ) : null}
          {project.year ? (
            <div>
              <dt className="font-medium text-foreground">Año</dt>
              <dd className="mt-1 text-muted-foreground">{project.year}</dd>
            </div>
          ) : null}
        </dl>
      </div>

      <div className="rounded-lg border border-border bg-card p-6">
        <p className="eyebrow">Tecnologías</p>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-md bg-secondary px-2.5 py-1"
            >
              {technology}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

function ExternalLinks({ project }: { project: Project }) {
  if (!project.repositoryUrl && !project.demoUrl) return null;

  return (
    <section>
      <p className="eyebrow">Repositorio o demo</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {project.repositoryUrl ? (
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary"
          >
            Repositorio
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        ) : null}
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary"
          >
            Demo
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        ) : null}
      </div>
    </section>
  );
}

function Gallery({ project }: { project: Project }) {
  if (!project.gallery?.length) return null;

  return (
    <section>
      <p className="eyebrow">Galería</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {project.gallery.map((image) => (
          <img
            key={image}
            src={image}
            alt={`Vista del proyecto ${project.title}`}
            className="aspect-[4/3] w-full rounded-lg border border-border object-cover"
            loading="lazy"
          />
        ))}
      </div>
    </section>
  );
}

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const others = projects
    .filter((candidate) => candidate.slug !== project.slug)
    .slice(0, 2);
  const whatsappMessage = `Hola Julián, vi el proyecto «${project.title}» en tu sitio y me gustaría conversar sobre una solución parecida para mi negocio.`;
  const whatsappUrl = createWhatsAppUrl(whatsappMessage);

  return (
    <main
      id="contenido"
      tabIndex={-1}
      className="min-h-screen bg-background focus:outline-none"
    >
      <section className="premium-dark relative -mt-16 overflow-hidden pt-32 pb-20 text-white md:pt-36 md:pb-24">
        <div className="technical-grid technical-grid-dark absolute inset-0 opacity-50" />
        <div className="absolute right-[8%] top-[18%] h-72 w-72 rounded-full bg-[color:var(--blue-600)]/18 blur-3xl" />
        <Container>
          <div className="relative grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
            <Reveal>
              <Link
                to="/proyectos"
                className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-white/62 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                Volver a proyectos
              </Link>

              <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-white/64">
                <span className="rounded-md bg-white/10 px-2.5 py-1 font-semibold text-white">
                  {project.category}
                </span>
                <span className="rounded-md border border-white/12 px-2.5 py-1">
                  {formatProjectType(project.type)}
                </span>
                {project.status ? (
                  <span className="rounded-md border border-white/12 px-2.5 py-1">
                    {project.status}
                  </span>
                ) : null}
              </div>

              <h1 className="project-title mt-6 max-w-4xl font-display font-semibold text-white">
                {project.title}
              </h1>
              <p className="body-large mt-6 max-w-3xl text-white/72">
                {project.shortDescription}
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <ProjectVisual project={project} tone="dark" />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <div className="mt-14 grid gap-12 lg:grid-cols-[1.35fr_0.65fr]">
            <article className="space-y-12">
              <TextSection
                eyebrow="Contexto"
                children={project.context ?? ""}
              />
              <TextSection eyebrow="Problema" children={project.problem} />
              <ListSection eyebrow="Objetivos" items={project.objectives} />
              <ListSection
                eyebrow="Proceso de análisis"
                items={project.process}
              />
              <TextSection eyebrow="Solución" children={project.solution} />
              <TextSection
                eyebrow="Arquitectura"
                children={project.architecture ?? ""}
              />
              <ListSection eyebrow="Funcionalidades" items={project.features} />
              <ListSection
                eyebrow="Decisiones de ingeniería"
                items={project.engineeringDecisions}
              />
              <ListSection eyebrow="Retos" items={project.challenges} />
              <ListSection
                eyebrow="Resultados y aprendizajes"
                items={[...(project.results ?? []), ...(project.lessons ?? [])]}
              />
              <Gallery project={project} />
              <ExternalLinks project={project} />
            </article>

            <SummaryAside project={project} />
          </div>

          <section className="premium-dark relative mt-20 overflow-hidden rounded-2xl px-5 py-10 text-white sm:px-8">
            <div className="technical-grid technical-grid-dark absolute inset-0 opacity-50" />
            <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
              <div className="relative">
                <p className="eyebrow text-white/70">Conversemos</p>
                <h2 className="mt-3 font-display text-2xl font-semibold">
                  ¿Un problema parecido en tu negocio?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75">
                  Podemos revisar tu contexto, identificar la fricción y evaluar
                  si una solución parecida tiene sentido para tu operación.
                </p>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Conversar por WhatsApp sobre el proyecto ${project.title}`}
                className="relative inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[color:var(--navy-950)] transition-transform hover:-translate-y-px"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Cuéntame tu problema
              </a>
            </div>
          </section>

          {others.length > 0 ? (
            <section className="mt-20 border-t border-border pt-12">
              <p className="eyebrow">Otros proyectos</p>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {others.map((candidate) => (
                  <Reveal key={candidate.slug} as="article">
                    <ProjectCard project={candidate} />
                  </Reveal>
                ))}
              </div>
            </section>
          ) : null}
        </Container>
      </section>
    </main>
  );
}
