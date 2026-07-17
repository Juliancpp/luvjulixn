import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { PersonalPhoto } from "@/components/site/PersonalPhoto";
import { Reveal } from "@/components/site/Reveal";
import { Container } from "@/components/site/primitives";
import { ABOUT_CONTENT, ABOUT_SIGNALS } from "@/lib/content";
import { createWhatsAppUrl } from "@/lib/contact";
import { createRouteHref, SITE_CONFIG } from "@/lib/site-config";

export const Route = createFileRoute("/sobre-mi")({
  head: () => ({
    meta: [
      { title: `Sobre mí | ${SITE_CONFIG.name}` },
      {
        name: "description",
        content:
          "Conoce el enfoque de Julián Díaz para convertir problemas operativos y necesidades empresariales en soluciones digitales claras.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const whatsappUrl = createWhatsAppUrl();

  return (
    <main
      id="contenido"
      tabIndex={-1}
      className="min-h-screen bg-background focus:outline-none"
    >
      <section className="premium-dark relative -mt-16 overflow-hidden pt-32 pb-20 text-white md:pt-36 md:pb-28">
        <div className="technical-grid technical-grid-dark absolute inset-0 opacity-55" />
        <div className="absolute right-[8%] top-[18%] h-72 w-72 rounded-full bg-[color:var(--blue-600)]/20 blur-3xl" />
        <Container>
          <div className="relative grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
            <Reveal>
              <p className="eyebrow text-white/62">Sobre mí</p>
              <h1 className="section-title mt-5 font-display font-semibold text-white">
                Ingeniería con propósito, claridad y visión de largo plazo.
              </h1>
              <div className="body-large mt-6 space-y-4 text-white/72">
                {ABOUT_CONTENT.main.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>{ABOUT_CONTENT.complementary}</p>
              </div>
              <blockquote className="mt-8 border-l-2 border-[color:var(--cyan-400)] pl-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
                “Cada línea de lo que hacemos es para mejorar la vida de
                alguien, en algún lugar.”
              </blockquote>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hablar con Julián por WhatsApp"
                  className="group inline-flex min-h-12 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[color:var(--navy-950)] transition-transform hover:-translate-y-px"
                >
                  <MessageCircle
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                  Hablar con Julián
                </a>
                <a
                  href={createRouteHref("/proyectos")}
                  className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/14 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white hover:bg-white/[0.12]"
                >
                  Ver proyectos
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="relative">
              <div className="absolute -right-5 top-10 h-[76%] w-28 rounded-2xl bg-[color:var(--blue-600)]" />
              <PersonalPhoto
                className="relative mx-auto aspect-[3/4] w-full max-w-[560px] border border-white/12 bg-white/8 shadow-[0_34px_110px_-72px_rgba(103,232,249,.75)]"
                imageClassName="object-[58%_35%]"
                loading="eager"
                sizes="(min-width: 1024px) 42vw, 100vw"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20" aria-label="Áreas de enfoque">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_SIGNALS.slice(0, 4).map((signal, index) => (
              <Reveal
                key={signal.label}
                delay={index * 0.05}
                className="lift-card glow-on-hover rounded-2xl border border-[color:var(--border-soft)] bg-white p-6 shadow-[0_22px_70px_-58px_rgba(6,19,33,.45)]"
              >
                <signal.icon
                  className="h-5 w-5 text-[color:var(--blue-700)]"
                  aria-hidden
                />
                <p className="mt-5 text-sm font-semibold text-foreground">
                  {signal.label}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
