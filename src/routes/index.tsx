import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type KeyboardEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import { HeroVisual } from "@/components/site/HeroVisual";
import { PersonalPhoto } from "@/components/site/PersonalPhoto";
import { ProjectVisual } from "@/components/site/ProjectVisual";
import { Reveal } from "@/components/site/Reveal";
import { Container, SectionHeader } from "@/components/site/primitives";
import {
  ABOUT_CONTENT,
  CAPABILITY_GROUPS,
  ENGINEERING_PRINCIPLES,
  PROBLEMS,
  PROCESS_STEPS,
  SOLUTIONS,
  TRUST_PRINCIPLES,
} from "@/lib/content";
import { createWhatsAppUrl } from "@/lib/contact";
import { featuredProjects, formatProjectType } from "@/lib/projects";
import {
  isHomeSectionId,
  scrollToHomeSection,
  type HomeSectionId,
} from "@/lib/section-navigation";
import { createRouteHref, SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type HomeSearch = {
  seccion?: HomeSectionId;
};

export const Route = createFileRoute("/")({
  validateSearch: (search): HomeSearch => ({
    seccion: isHomeSectionId(search.seccion) ? search.seccion : undefined,
  }),
  head: () => ({
    meta: [
      { title: SITE_CONFIG.seo.title },
      { name: "description", content: SITE_CONFIG.seo.description },
    ],
  }),
  component: HomePage,
});

function Hero() {
  const whatsappUrl = createWhatsAppUrl();

  return (
    <section
      id="inicio"
      className="premium-dark relative -mt-16 min-h-[92vh] scroll-mt-24 overflow-hidden pt-32 pb-24 text-white md:pt-36 md:pb-28"
    >
      <div className="technical-grid technical-grid-dark absolute inset-0 opacity-70" />
      <div className="absolute left-[7%] top-[22%] h-2 w-2 rounded-full bg-[color:var(--cyan-400)] shadow-[0_0_28px_rgba(103,232,249,.75)]" />
      <div className="absolute right-[11%] top-[18%] h-1.5 w-1.5 rounded-full bg-[color:var(--blue-400)]" />
      <div className="flow-line left-[8%] top-[38%] w-40 rotate-[8deg] opacity-60" />
      <div className="flow-line right-[12%] bottom-[22%] w-56 -rotate-[11deg] opacity-50" />
      <Container>
        <div className="relative grid min-h-[calc(92vh-9rem)] items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <p className="eyebrow text-white/62">
              Julián Díaz · Ingeniero de Software
            </p>

            <h1 className="hero-title mt-6 max-w-5xl font-display font-semibold text-white">
              Soluciones digitales para recuperar el{" "}
              <span className="relative inline-block bg-gradient-to-r from-[color:var(--cyan-300)] to-white bg-clip-text text-transparent">
                control
                <span className="absolute inset-x-1 -bottom-1 h-1 rounded-full bg-gradient-to-r from-[color:var(--cyan-400)] to-[color:var(--blue-400)] opacity-80" />
              </span>{" "}
              de tu{" "}
              <span className="text-[color:var(--cyan-300)]">negocio</span>.
            </h1>

            <p className="body-large mt-7 max-w-2xl text-white/72">
              Ayudo a pequeñas y medianas empresas a transformar procesos
              manuales, información dispersa y problemas operativos en sistemas
              claros, eficientes y preparados para crecer.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hablemos por WhatsApp sobre una solución tecnológica"
                className="group inline-flex min-h-12 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[color:var(--navy-950)] shadow-[0_22px_58px_-36px_rgba(103,232,249,.9)] transition-transform hover:-translate-y-px"
              >
                Hablemos por WhatsApp
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={createRouteHref("/proyectos")}
                className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/14 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.12]"
              >
                Explorar proyectos
              </a>
            </div>

            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <p className="font-display text-sm font-semibold text-[color:var(--cyan-300)]">
                {SITE_CONFIG.slogan}
              </p>
              <ul className="flex flex-wrap gap-2 text-xs font-semibold uppercase text-white/62">
                {["Claridad", "Control", "Eficiencia"].map((concept) => (
                  <li
                    key={concept}
                    className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1.5"
                  >
                    {concept}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:pl-4">
            <HeroVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}

function TrustBar() {
  return (
    <section
      className="relative z-10 -mt-20 pb-10 md:-mt-24"
      aria-label="Principios de confianza"
    >
      <Container>
        <ul className="grid gap-3 rounded-2xl border border-[color:var(--border-soft)] bg-white/94 p-4 shadow-[0_26px_90px_-62px_rgba(6,19,33,.85)] backdrop-blur-md md:grid-cols-3 md:p-5">
          {TRUST_PRINCIPLES.map((principle) => (
            <li
              key={principle}
              className="group flex min-h-16 items-center gap-4 rounded-xl px-3 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-[color:var(--surface-blue)]"
            >
              <span className="node-pulse grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[color:var(--navy-900)] text-[color:var(--cyan-300)]">
                <CheckCircle2 className="h-4 w-4" aria-hidden />
              </span>
              {principle}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function FocusStatement() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute right-0 top-12 h-72 w-72 rounded-full bg-[color:var(--surface-blue)] blur-3xl" />
      <Container>
        <div className="relative grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <Reveal>
            <p className="eyebrow">Enfoque</p>
            <h2 className="section-title mt-5 max-w-4xl font-display font-semibold text-foreground">
              La mayoría de las empresas no necesitan más software.
            </h2>
            <p className="mt-7 max-w-4xl font-display text-[clamp(3rem,7vw,7.5rem)] font-semibold leading-[0.88] text-[color:var(--blue-700)]">
              Necesitan mejores sistemas.
            </p>
          </Reveal>
          <Reveal
            delay={0.12}
            className="rounded-2xl border border-[color:var(--border-soft)] bg-white p-6 shadow-[0_24px_70px_-56px_rgba(6,19,33,.55)]"
          >
            <div className="mb-6 h-px w-full bg-gradient-to-r from-[color:var(--blue-600)] via-[color:var(--cyan-400)] to-transparent" />
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                La tecnología solo genera valor cuando responde a un problema
                real. Por eso, cada proyecto comienza entendiendo cómo funciona
                el negocio, dónde se encuentra la fricción y qué necesita
                cambiar.
              </p>
              <p>
                No construyo por construir. Diseño soluciones que mejoran la
                manera en que las personas trabajan, deciden y hacen crecer sus
                empresas.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Problems() {
  return (
    <section
      id="problemas"
      className="relative overflow-hidden border-y border-[color:var(--border-soft)] bg-white py-20 md:py-28"
    >
      <div className="absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(90deg,var(--surface-blue),transparent)]" />
      <Container>
        <div className="relative grid gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Problemas que resuelvo</p>
            <h2 className="section-title mt-5 font-display font-semibold text-foreground">
              Cuando la operación pierde claridad, el negocio empieza a
              reaccionar.
            </h2>
            <p className="body-large mt-6 max-w-md text-muted-foreground">
              El problema rara vez es falta de esfuerzo. Muchas veces faltan
              sistemas que permitan ver, ordenar y actuar con criterio.
            </p>
          </Reveal>
          <div className="space-y-5">
            {PROBLEMS.map((problem) => (
              <Reveal
                key={problem.title}
                as="article"
                className="group lift-card glow-on-hover overflow-hidden rounded-2xl border border-[color:var(--border-soft)] bg-[color:var(--warm-white)] p-6 shadow-[0_24px_70px_-58px_rgba(6,19,33,.45)] sm:p-8"
              >
                <div className="grid gap-6 sm:grid-cols-[auto_1fr_auto] sm:items-center">
                  <span className="font-display text-6xl font-semibold leading-none text-[color:var(--blue-600)]/18 sm:text-7xl">
                    {problem.number}
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold text-foreground">
                      {problem.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                      {problem.description}
                    </p>
                  </div>
                  <div className="relative h-24 min-w-28 overflow-hidden rounded-xl border border-[color:var(--border-soft)] bg-white">
                    <div className="technical-grid technical-grid-light absolute inset-0 opacity-85" />
                    <div className="absolute left-5 top-5 grid h-10 w-10 place-items-center rounded-lg bg-[color:var(--navy-900)] text-[color:var(--cyan-300)]">
                      <problem.icon className="h-5 w-5" aria-hidden />
                    </div>
                    <span className="absolute bottom-5 left-5 h-1.5 w-16 rounded-full bg-[color:var(--blue-600)]/80" />
                    <span className="absolute bottom-9 left-5 h-1.5 w-24 rounded-full bg-[color:var(--blue-400)]/35" />
                    <span className="node-pulse absolute right-5 top-7 h-3 w-3 rounded-full bg-[color:var(--cyan-400)]" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function SolutionMicroVisual({ index }: { index: number }) {
  const labels = [
    ["Módulos", "Reglas", "Usuarios"],
    ["Inicio", "Estado", "Cierre"],
    ["Entrada", "Análisis", "Resultado"],
    ["Página", "Acción", "Confianza"],
  ][index];

  return (
    <div className="relative mt-8 overflow-hidden rounded-xl border border-white/12 bg-[color:var(--navy-950)] p-4 text-white">
      <div className="technical-grid technical-grid-dark absolute inset-0 opacity-60" />
      <div className="relative grid grid-cols-3 gap-3">
        {labels.map((label, itemIndex) => (
          <div
            key={label}
            className="rounded-lg border border-white/10 bg-white/[0.07] p-3"
          >
            <span className="node-pulse block h-2.5 w-2.5 rounded-full bg-[color:var(--cyan-400)]" />
            <p className="mt-8 text-[0.68rem] font-semibold uppercase text-white/62">
              {String(itemIndex + 1).padStart(2, "0")}
            </p>
            <p className="mt-1 text-sm font-semibold text-white">{label}</p>
          </div>
        ))}
      </div>
      <div className="absolute inset-x-8 top-1/2 h-px bg-gradient-to-r from-transparent via-[color:var(--cyan-400)]/60 to-transparent" />
    </div>
  );
}

function Solutions() {
  return (
    <section
      id="soluciones"
      className="scroll-mt-24 border-y border-[color:var(--border-soft)] bg-[color:var(--surface-blue)] py-20 md:py-28"
    >
      <Container>
        <SectionHeader
          eyebrow="Soluciones"
          title="Soluciones diseñadas desde el problema, no desde la tecnología."
          description="Cada área responde a una fricción distinta. La herramienta se elige después de entender el contexto."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {SOLUTIONS.map((solution, index) => (
            <Reveal
              key={solution.title}
              as="article"
              delay={index * 0.05}
              className={cn(
                "group lift-card glow-on-hover rounded-2xl border border-[color:var(--border-soft)] bg-white p-6 shadow-[0_24px_80px_-62px_rgba(6,19,33,.55)]",
                index === 0 && "md:col-span-2 lg:col-span-3 lg:row-span-2",
                index === 1 && "lg:col-span-3",
                index === 2 && "lg:col-span-2",
                index === 3 && "md:col-span-2 lg:col-span-4",
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-[color:var(--navy-900)] text-[color:var(--cyan-300)]">
                  <solution.icon className="h-5 w-5" aria-hidden />
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold leading-tight text-foreground">
                {solution.title}
              </h3>
              <SolutionMicroVisual index={index} />
              <dl className="mt-5 space-y-4 text-sm leading-relaxed">
                <div>
                  <dt className="font-medium text-foreground">
                    Qué problema resuelve
                  </dt>
                  <dd className="mt-1 text-muted-foreground">
                    {solution.problem}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-foreground">
                    Cuándo tiene sentido
                  </dt>
                  <dd className="mt-1 text-muted-foreground">
                    {solution.when}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-foreground">
                    Qué beneficio aporta
                  </dt>
                  <dd className="mt-1 text-muted-foreground">
                    {solution.benefit}
                  </dd>
                </div>
              </dl>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FeaturedProjectPanel({
  project,
  index,
}: {
  project: (typeof featuredProjects)[number];
  index: number;
}) {
  const dark = index % 2 === 0;
  const visual = (
    <ProjectVisual project={project} tone={dark ? "dark" : "light"} />
  );

  return (
    <Reveal
      as="article"
      className={cn(
        "overflow-hidden rounded-2xl border p-5 shadow-[0_32px_120px_-72px_rgba(6,19,33,.72)] sm:p-8",
        dark
          ? "premium-dark premium-border text-white"
          : "border-[color:var(--border-soft)] bg-white text-foreground",
      )}
    >
      <div
        className={cn(
          "grid items-center gap-8 lg:grid-cols-2",
          !dark && "lg:[&>*:first-child]:order-2",
        )}
      >
        <div>
          <div
            className={cn(
              "flex flex-wrap items-center gap-2 text-xs",
              dark ? "text-white/64" : "text-muted-foreground",
            )}
          >
            <span
              className={cn(
                "rounded-md px-2.5 py-1 font-semibold",
                dark
                  ? "bg-white/10 text-white"
                  : "bg-[color:var(--surface-blue)] text-[color:var(--navy-900)]",
              )}
            >
              {project.category}
            </span>
            <span
              className={cn(
                "rounded-md border px-2.5 py-1",
                dark ? "border-white/12" : "border-border",
              )}
            >
              {formatProjectType(project.type)}
            </span>
          </div>
          <h3
            className={cn(
              "project-title mt-6 font-display font-semibold",
              dark ? "text-white" : "text-foreground",
            )}
          >
            {project.title}
          </h3>
          <div
            className={cn(
              "mt-6 grid gap-5 text-sm leading-relaxed md:grid-cols-2",
              dark ? "text-white/70" : "text-muted-foreground",
            )}
          >
            <p>
              <span
                className={cn(
                  "block font-semibold",
                  dark ? "text-white" : "text-foreground",
                )}
              >
                Problema
              </span>
              {project.problem}
            </p>
            <p>
              <span
                className={cn(
                  "block font-semibold",
                  dark ? "text-white" : "text-foreground",
                )}
              >
                Solución
              </span>
              {project.solution}
            </p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2 text-xs">
            {project.technologies.slice(0, 5).map((technology) => (
              <li
                key={technology}
                className={cn(
                  "rounded-md px-2.5 py-1",
                  dark
                    ? "bg-white/10 text-white/76"
                    : "bg-[color:var(--warm-white)] text-muted-foreground",
                )}
              >
                {technology}
              </li>
            ))}
          </ul>
          <a
            href={createRouteHref(`/proyectos/${project.slug}`)}
            className={cn(
              "group mt-8 inline-flex min-h-12 items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-px",
              dark
                ? "bg-white text-[color:var(--navy-950)]"
                : "bg-[color:var(--navy-900)] text-white",
            )}
          >
            Ver caso de estudio
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>
        </div>

        <div>
          <span className="sr-only">
            Representación visual abstracta del proyecto {project.title}.
          </span>
          {visual}
        </div>
      </div>
    </Reveal>
  );
}

function FeaturedProjects() {
  return (
    <section
      id="proyectos-destacados"
      className="relative overflow-hidden border-y border-[color:var(--border-soft)] bg-[color:var(--warm-white)] py-20 md:py-28"
    >
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" />
      <Container>
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Proyectos destacados"
            title="Evidencia técnica aplicada a problemas concretos."
            description="Proyectos donde el valor está en entender la fricción, diseñar el sistema y explicar las decisiones con claridad."
            className="md:max-w-2xl"
          />
          <a
            href={createRouteHref("/proyectos")}
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-card"
          >
            Explorar proyectos
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <div className="relative mt-12 space-y-6">
          {featuredProjects.map((project, index) => (
            <FeaturedProjectPanel
              key={project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProjectCTA() {
  const whatsappUrl = createWhatsAppUrl();

  return (
    <section className="premium-dark relative overflow-hidden py-16 text-white">
      <div className="technical-grid technical-grid-dark absolute inset-0 opacity-60" />
      <div className="flow-line left-[9%] top-12 w-72 rotate-[7deg]" />
      <span className="node-pulse absolute right-[12%] top-1/2 h-4 w-4 rounded-full bg-[color:var(--cyan-400)]" />
      <Container>
        <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
              ¿Tienes un problema parecido?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/74 sm:text-lg">
              Cada sistema comienza con una conversación para comprender el
              contexto, identificar la fricción y evaluar qué solución tiene
              sentido.
            </p>
            <p className="mt-4 text-sm font-semibold text-[color:var(--cyan-300)]">
              Primero entendemos el contexto. Después evaluamos la solución.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Conversemos por WhatsApp sobre un problema parecido"
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[color:var(--navy-950)] transition-transform hover:-translate-y-px"
          >
            <MessageCircle
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
            Conversemos por WhatsApp
          </a>
        </div>
      </Container>
    </section>
  );
}

function Process() {
  return (
    <section id="como-trabajo" className="scroll-mt-24 bg-white py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Cómo trabajo"
          title="Primero entiendo el problema. Después diseño la solución tecnológica adecuada."
          description="Un proceso claro reduce riesgo, evita construir por impulso y mantiene el foco en mejorar la operación."
        />
        <ol className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          <span
            className="absolute top-10 left-8 hidden h-px w-[calc(100%-4rem)] bg-gradient-to-r from-[color:var(--blue-600)] via-[color:var(--cyan-400)] to-[color:var(--blue-600)] lg:block"
            aria-hidden
          />
          <span
            className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-[color:var(--blue-600)] via-[color:var(--cyan-400)] to-transparent lg:hidden"
            aria-hidden
          />
          {PROCESS_STEPS.map((step, index) => (
            <Reveal
              key={step.number}
              as="li"
              delay={index * 0.04}
              className="relative pl-14 lg:pl-0"
            >
              <div className="absolute left-0 top-0 z-10 grid h-10 w-10 place-items-center rounded-xl bg-[color:var(--navy-900)] font-display text-sm font-semibold text-[color:var(--cyan-300)] shadow-[0_0_0_8px_var(--background)] lg:relative lg:shadow-[0_0_0_8px_white]">
                {step.number}
              </div>
              <div className="rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--warm-white)] p-5 lg:mt-8">
                <h3 className="text-base font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function EngineeringPrinciples() {
  const principles = ENGINEERING_PRINCIPLES.map((principle) =>
    principle.startsWith("El éxito")
      ? "El éxito es mejorar la operación."
      : principle,
  );

  return (
    <section className="premium-dark relative overflow-hidden border-y border-white/10 py-20 text-white md:py-28">
      <div className="technical-grid technical-grid-dark absolute inset-0 opacity-50" />
      <Container>
        <div className="relative grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <Reveal>
            <p className="eyebrow text-white/58">Principios de ingeniería</p>
            <h2 className="section-title mt-5 font-display font-semibold text-white">
              Principios antes que herramientas.
            </h2>
            <blockquote className="mt-8 border-l-2 border-[color:var(--cyan-400)] pl-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              “Cada línea de lo que hacemos es para mejorar la vida de alguien,
              en algún lugar.”
            </blockquote>
          </Reveal>
          <ul className="space-y-0 divide-y divide-white/10">
            {principles.map((principle, index) => (
              <Reveal
                key={principle}
                as="li"
                delay={index * 0.04}
                className="group flex items-center justify-between gap-5 py-5"
              >
                <span className="font-display text-xl font-semibold text-white/88 sm:text-2xl">
                  {principle}
                </span>
                <span className="h-px w-12 shrink-0 bg-gradient-to-r from-[color:var(--cyan-400)] to-transparent transition-all group-hover:w-20" />
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

const CAPABILITY_DETAILS: Record<string, string> = {
  "Backend y arquitectura":
    "Sistemas robustos, APIs, integraciones y lógica empresarial preparada para evolucionar.",
  "Frontend y producto":
    "Interfaces claras para que las personas entiendan procesos, tomen decisiones y actúen sin fricción.",
  Datos:
    "Modelos de información, persistencia y consultas que convierten datos dispersos en control operativo.",
  "IA y automatización":
    "Flujos inteligentes para procesar información, priorizar casos y reducir trabajo repetitivo.",
  Infraestructura:
    "Entornos Linux, despliegues y prácticas para operar sistemas con mayor estabilidad y control.",
};

function Capabilities() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeGroup = CAPABILITY_GROUPS[activeIndex];

  function handleCapabilityKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (
      !["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)
    ) {
      return;
    }

    event.preventDefault();
    const direction =
      event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
    const nextIndex =
      (activeIndex + direction + CAPABILITY_GROUPS.length) %
      CAPABILITY_GROUPS.length;
    setActiveIndex(nextIndex);
  }

  return (
    <section className="relative overflow-hidden bg-[color:var(--surface-blue)] py-20 md:py-28">
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-white/70 blur-3xl" />
      <Container>
        <SectionHeader
          eyebrow="Capacidades técnicas"
          title="Herramientas para resolver problemas, no para llenar una pared de logos."
          description="La tecnología se selecciona según el contexto del proyecto y el tipo de fricción que necesita resolverse."
        />
        <div className="relative mt-14 grid gap-6 lg:grid-cols-[0.42fr_0.58fr]">
          <div
            role="tablist"
            aria-label="Categorías de capacidades técnicas"
            className="grid gap-2"
          >
            {CAPABILITY_GROUPS.map((group, index) => (
              <button
                key={group.title}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-controls="capability-panel"
                id={`capability-tab-${index}`}
                onClick={() => setActiveIndex(index)}
                onKeyDown={handleCapabilityKeyDown}
                className={cn(
                  "group flex min-h-14 items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all",
                  activeIndex === index
                    ? "border-[color:var(--blue-600)] bg-[color:var(--navy-900)] text-white shadow-[0_24px_60px_-48px_rgba(6,19,33,.7)]"
                    : "border-[color:var(--border-soft)] bg-white text-foreground hover:border-[color:var(--blue-400)]",
                )}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={cn(
                      "grid h-9 w-9 place-items-center rounded-lg",
                      activeIndex === index
                        ? "bg-white/10 text-[color:var(--cyan-300)]"
                        : "bg-[color:var(--surface-blue)] text-[color:var(--blue-700)]",
                    )}
                  >
                    <group.icon className="h-4 w-4" aria-hidden />
                  </span>
                  {group.title}
                </span>
                <ArrowRight
                  className={cn(
                    "h-4 w-4 transition-transform group-hover:translate-x-0.5",
                    activeIndex === index
                      ? "text-[color:var(--cyan-300)]"
                      : "text-muted-foreground",
                  )}
                  aria-hidden
                />
              </button>
            ))}
          </div>

          <Reveal
            key={activeGroup.title}
            className="overflow-hidden rounded-2xl border border-[color:var(--border-soft)] bg-white p-6 shadow-[0_28px_90px_-68px_rgba(6,19,33,.75)] sm:p-8"
          >
            <article
              id="capability-panel"
              role="tabpanel"
              aria-labelledby={`capability-tab-${activeIndex}`}
            >
              <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:items-center">
                <div>
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-[color:var(--navy-900)] text-[color:var(--cyan-300)]">
                    <activeGroup.icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-semibold text-foreground">
                    {activeGroup.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {CAPABILITY_DETAILS[activeGroup.title]}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {activeGroup.description}
                  </p>
                  <div className="mt-6">
                    <p className="text-sm font-semibold text-foreground">
                      Tecnologías
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                      {activeGroup.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-md border border-[color:var(--border-soft)] bg-[color:var(--warm-white)] px-2.5 py-1"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="relative min-h-[260px] overflow-hidden rounded-xl border border-[color:var(--border-soft)] bg-[color:var(--navy-950)] p-5 text-white">
                  <div className="technical-grid technical-grid-dark absolute inset-0 opacity-65" />
                  <div className="relative grid h-full place-items-center">
                    <div className="relative h-48 w-48">
                      <span className="absolute inset-10 rounded-full border border-[color:var(--cyan-400)]/28" />
                      <span className="node-pulse absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-white/10 text-[color:var(--cyan-300)]">
                        <activeGroup.icon className="h-7 w-7" aria-hidden />
                      </span>
                      {activeGroup.items.slice(0, 6).map((item, index) => {
                        const angle = (index / 6) * Math.PI * 2;
                        const x = Math.cos(angle) * 86 + 96;
                        const y = Math.sin(angle) * 86 + 96;
                        return (
                          <span
                            key={item}
                            className="absolute h-3 w-3 rounded-full bg-[color:var(--cyan-400)]"
                            style={{ left: x, top: y }}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function AboutPreview() {
  return (
    <section className="relative overflow-hidden border-y border-[color:var(--border-soft)] bg-[color:var(--surface-blue)] py-20 md:py-28 lg:bg-[linear-gradient(90deg,var(--surface-blue)_0%,var(--surface-blue)_45%,var(--warm-white)_45%,var(--warm-white)_100%)]">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.45fr_0.55fr]">
          <Reveal className="relative">
            <div className="absolute -left-5 top-8 h-[78%] w-24 rounded-2xl bg-[color:var(--blue-600)]" />
            <PersonalPhoto
              className="relative mx-auto aspect-[4/5] w-full max-w-[520px] border border-white/70 bg-card shadow-[0_28px_80px_-58px_rgba(6,19,33,.65)]"
              imageClassName="object-[58%_35%]"
              sizes="(min-width: 1024px) 38vw, 100vw"
            />
            <div className="absolute right-4 bottom-4 rounded-xl border border-white/70 bg-white/92 px-4 py-3 shadow-[0_18px_50px_-36px_rgba(6,19,33,.55)] backdrop-blur">
              <p className="font-display text-lg font-semibold text-foreground">
                Julián Díaz
              </p>
              <p className="text-xs font-medium text-muted-foreground">
                Ingeniero de Software
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="eyebrow">Sobre Julián</p>
            <h2 className="section-title mt-5 font-display font-semibold text-foreground">
              Tecnología con criterio de negocio y cuidado por la operación.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {ABOUT_CONTENT.main.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>{ABOUT_CONTENT.complementary}</p>
            </div>
            <a
              href={createRouteHref("/sobre-mi")}
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-card"
            >
              Conocer más
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function FinalCTA() {
  const whatsappUrl = createWhatsAppUrl();

  return (
    <section className="premium-dark relative overflow-hidden py-20 text-white md:py-28">
      <div className="technical-grid technical-grid-dark absolute inset-0 opacity-55" />
      <div className="absolute right-[12%] top-[20%] h-52 w-52 rounded-full bg-[color:var(--blue-600)]/22 blur-3xl" />
      <div className="flow-line left-[6%] top-[30%] w-80 rotate-[10deg]" />
      <span className="node-pulse absolute left-[12%] bottom-[22%] h-4 w-4 rounded-full bg-[color:var(--cyan-400)]" />
      <Container>
        <Reveal className="relative max-w-5xl">
          <p className="eyebrow text-white/62">Iniciar una conversación</p>
          <h2 className="section-title mt-5 font-display font-semibold text-white">
            La tecnología debe darle claridad a un negocio, no más complejidad.
          </h2>
          <p className="body-large mt-6 max-w-2xl text-white/72">
            Cuéntame qué está pasando hoy en tu operación. No necesitas saber
            qué tecnología utilizar; solo explicar el problema que quieres
            resolver.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Iniciar una conversación con Julián por WhatsApp"
              className="group inline-flex min-h-12 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[color:var(--navy-950)] transition-transform hover:-translate-y-px"
            >
              <MessageCircle
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
              Hablemos por WhatsApp
            </a>
            <a
              href={createRouteHref("/contacto")}
              className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/14 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white hover:bg-white/[0.12]"
            >
              Ver contacto
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function HomePage() {
  const { seccion } = Route.useSearch();

  useEffect(() => {
    if (!seccion) return;

    const frame = window.requestAnimationFrame(() => {
      scrollToHomeSection(seccion);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [seccion]);

  return (
    <main
      id="contenido"
      tabIndex={-1}
      className="min-h-screen bg-background focus:outline-none"
    >
      <Hero />
      <TrustBar />
      <FocusStatement />
      <Problems />
      <Solutions />
      <FeaturedProjects />
      <ProjectCTA />
      <Process />
      <EngineeringPrinciples />
      <Capabilities />
      <AboutPreview />
      <FinalCTA />
    </main>
  );
}
