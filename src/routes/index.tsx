import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
import { HeroVisual } from "@/components/site/HeroVisual";
import { PersonalPhoto } from "@/components/site/PersonalPhoto";
import { ProjectCard } from "@/components/site/ProjectCard";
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
import { featuredProjects } from "@/lib/projects";
import {
  isHomeSectionId,
  scrollToHomeSection,
  type HomeSectionId,
} from "@/lib/section-navigation";
import { createRouteHref, SITE_CONFIG } from "@/lib/site-config";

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
      className="relative scroll-mt-24 pt-16 pb-20 md:pt-24 md:pb-28"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_at_top,var(--secondary),transparent_62%)]"
        aria-hidden
      />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <p className="eyebrow">Julián Díaz · Ingeniero de Software</p>

            <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl md:text-6xl">
              Soluciones digitales para recuperar el control de tu negocio.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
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
                className="group inline-flex min-h-12 items-center gap-2 rounded-md bg-[color:var(--navy)] px-5 py-3 text-sm font-medium text-[color:var(--navy-foreground)] transition-transform hover:-translate-y-px"
              >
                Hablemos por WhatsApp
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={createRouteHref("/proyectos")}
                className="inline-flex min-h-12 items-center gap-2 rounded-md border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                Explorar proyectos
              </a>
            </div>

            <p className="mt-8 font-display text-sm font-semibold text-[color:var(--navy)]">
              {SITE_CONFIG.slogan}
            </p>
          </div>

          <div className="lg:pl-6">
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
      className="border-y border-border bg-card py-5"
      aria-label="Principios de confianza"
    >
      <Container>
        <ul className="grid gap-3 md:grid-cols-3">
          {TRUST_PRINCIPLES.map((principle) => (
            <li
              key={principle}
              className="flex items-center gap-3 text-sm font-medium text-foreground"
            >
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[color:var(--accent)]"
                aria-hidden
              />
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
    <section className="py-20 md:py-28">
      <Container>
        <div className="max-w-4xl">
          <p className="eyebrow">Enfoque</p>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl md:text-5xl">
            La mayoría de las empresas no necesitan más software.
          </h2>
          <p className="mt-8 font-display text-3xl font-semibold leading-tight text-[color:var(--navy)] sm:text-4xl">
            Necesitan mejores sistemas.
          </p>
          <div className="mt-8 grid gap-6 text-base leading-relaxed text-muted-foreground md:grid-cols-2 md:text-lg">
            <p>
              La tecnología solo genera valor cuando responde a un problema
              real. Por eso, cada proyecto comienza entendiendo cómo funciona el
              negocio, dónde se encuentra la fricción y qué necesita cambiar.
            </p>
            <p>
              No construyo por construir. Diseño soluciones que mejoran la
              manera en que las personas trabajan, deciden y hacen crecer sus
              empresas.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Problems() {
  return (
    <section
      id="problemas"
      className="border-y border-border bg-[color:var(--secondary)]/45 py-20 md:py-28"
    >
      <Container>
        <SectionHeader
          eyebrow="Problemas que resuelvo"
          title="Cuando la operación pierde claridad, el negocio empieza a reaccionar en vez de dirigir."
          description="El problema rara vez es falta de esfuerzo. Muchas veces faltan sistemas que permitan ver, ordenar y actuar con criterio."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PROBLEMS.map((problem) => (
            <article
              key={problem.title}
              className="rounded-lg border border-border bg-background p-6"
            >
              <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
                <span className="font-display text-3xl font-semibold text-[color:var(--navy)]">
                  {problem.number}
                </span>
                <problem.icon
                  className="h-5 w-5 text-muted-foreground"
                  aria-hidden
                />
              </div>
              <h3 className="mt-6 text-lg font-semibold text-foreground">
                {problem.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {problem.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Solutions() {
  return (
    <section id="soluciones" className="scroll-mt-24 py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Soluciones"
          title="Soluciones diseñadas desde el problema, no desde la tecnología."
          description="Cada área responde a una fricción distinta. La herramienta se elige después de entender el contexto."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {SOLUTIONS.map((solution) => (
            <article
              key={solution.title}
              className="rounded-lg border border-border bg-card p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="grid h-11 w-11 place-items-center rounded-md bg-[color:var(--navy)] text-[color:var(--navy-foreground)]">
                  <solution.icon className="h-5 w-5" aria-hidden />
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-muted-foreground"
                  aria-hidden
                />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-foreground">
                {solution.title}
              </h3>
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
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FeaturedProjects() {
  return (
    <section
      id="proyectos-destacados"
      className="border-y border-border bg-[color:var(--secondary)]/45 py-20 md:py-28"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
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

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProjectCTA() {
  const whatsappUrl = createWhatsAppUrl();

  return (
    <section className="bg-[color:var(--navy)] py-14 text-[color:var(--navy-foreground)]">
      <Container>
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              ¿Tienes un problema parecido?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
              Cada sistema comienza con una conversación para comprender el
              contexto, identificar la fricción y evaluar qué solución tiene
              sentido.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Conversemos por WhatsApp sobre un problema parecido"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-medium text-[color:var(--navy)] transition-transform hover:-translate-y-px"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Conversemos por WhatsApp
          </a>
        </div>
      </Container>
    </section>
  );
}

function Process() {
  return (
    <section id="como-trabajo" className="scroll-mt-24 py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Cómo trabajo"
          title="Primero entiendo el problema. Después diseño la solución tecnológica adecuada."
          description="Un proceso claro reduce riesgo, evita construir por impulso y mantiene el foco en mejorar la operación."
        />
        <ol className="relative mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.number}
              className="rounded-lg border border-border bg-card p-6"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-secondary font-display text-sm font-semibold text-[color:var(--navy)]">
                  {step.number}
                </span>
                <span className="h-px flex-1 bg-border" aria-hidden />
              </div>
              <h3 className="mt-5 text-base font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function EngineeringPrinciples() {
  return (
    <section className="border-y border-border bg-card py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="eyebrow">Principios de ingeniería</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
              La calidad técnica importa porque sostiene la operación real.
            </h2>
            <blockquote className="mt-8 border-l-2 border-[color:var(--navy)] pl-5 font-display text-2xl font-semibold leading-snug text-[color:var(--navy)]">
              “Cada línea de lo que hacemos es para mejorar la vida de alguien,
              en algún lugar.”
            </blockquote>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {ENGINEERING_PRINCIPLES.map((principle) => (
              <li
                key={principle}
                className="flex gap-3 rounded-lg border border-border bg-background p-4 text-sm text-foreground"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--accent)]"
                  aria-hidden
                />
                {principle}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

function Capabilities() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeader
          eyebrow="Capacidades técnicas"
          title="Herramientas para resolver problemas, no para llenar una pared de logos."
          description="La tecnología se selecciona según el contexto del proyecto y el tipo de fricción que necesita resolverse."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {CAPABILITY_GROUPS.map((group) => (
            <article
              key={group.title}
              className="rounded-lg border border-border bg-card p-5"
            >
              <div className="grid h-10 w-10 place-items-center rounded-md bg-secondary text-[color:var(--navy)]">
                <group.icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-5 text-base font-semibold text-foreground">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {group.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2 text-xs text-muted-foreground">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-background px-2.5 py-1"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function AboutPreview() {
  return (
    <section className="border-y border-border bg-[color:var(--secondary)]/45 py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <PersonalPhoto
              className="mx-auto aspect-[4/5] w-full max-w-[460px] border border-border bg-card"
              imageClassName="object-[58%_35%]"
              sizes="(min-width: 1024px) 38vw, 100vw"
            />
          </div>

          <div>
            <p className="eyebrow">Sobre Julián</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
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
          </div>
        </div>
      </Container>
    </section>
  );
}

function FinalCTA() {
  const whatsappUrl = createWhatsAppUrl();

  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="max-w-4xl">
          <p className="eyebrow">Iniciar una conversación</p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl md:text-5xl">
            La tecnología debe darle claridad a un negocio, no más complejidad.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Cuéntame qué está pasando hoy en tu operación. No necesitas saber
            qué tecnología usar, solo explicar el problema que quieres resolver.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Iniciar una conversación con Julián por WhatsApp"
              className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[color:var(--navy)] px-5 py-3 text-sm font-medium text-[color:var(--navy-foreground)] transition-transform hover:-translate-y-px"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Hablemos por WhatsApp
            </a>
            <a
              href={createRouteHref("/contacto")}
              className="inline-flex min-h-12 items-center gap-2 rounded-md border border-border bg-background px-5 py-3 text-sm font-medium text-foreground hover:bg-secondary"
            >
              Ver contacto
            </a>
          </div>
        </div>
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
