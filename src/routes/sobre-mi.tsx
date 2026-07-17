import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { PersonalPhoto } from "@/components/site/PersonalPhoto";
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
      <section className="pt-16 pb-20 md:pt-24 md:pb-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow">Sobre mí</p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
                Ingeniería con propósito, claridad y visión de largo plazo.
              </h1>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {ABOUT_CONTENT.main.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>{ABOUT_CONTENT.complementary}</p>
              </div>
              <blockquote className="mt-8 border-l-2 border-[color:var(--navy)] pl-5 font-display text-2xl font-semibold leading-snug text-[color:var(--navy)]">
                “Cada línea de lo que hacemos es para mejorar la vida de
                alguien, en algún lugar.”
              </blockquote>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Hablar con Julián por WhatsApp"
                  className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[color:var(--navy)] px-5 py-3 text-sm font-medium text-[color:var(--navy-foreground)] transition-transform hover:-translate-y-px"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Hablar con Julián
                </a>
                <a
                  href={createRouteHref("/proyectos")}
                  className="inline-flex min-h-12 items-center gap-2 rounded-md border border-border bg-background px-5 py-3 text-sm font-medium text-foreground hover:bg-secondary"
                >
                  Ver proyectos
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </div>

            <div>
              <PersonalPhoto
                className="mx-auto aspect-[3/4] w-full max-w-[520px] border border-border bg-card"
                imageClassName="object-[58%_35%]"
                loading="eager"
                sizes="(min-width: 1024px) 42vw, 100vw"
              />
            </div>
          </div>

          <section
            className="mt-20 border-t border-border pt-12"
            aria-label="Áreas de enfoque"
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ABOUT_SIGNALS.slice(0, 4).map((signal) => (
                <div
                  key={signal.label}
                  className="rounded-lg border border-border bg-card p-5"
                >
                  <signal.icon
                    className="h-5 w-5 text-[color:var(--navy)]"
                    aria-hidden
                  />
                  <p className="mt-4 text-sm font-medium text-foreground">
                    {signal.label}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Container>
      </section>
    </main>
  );
}
