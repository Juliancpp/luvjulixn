import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle, Settings2 } from "lucide-react";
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
    <main id="contenido" className="min-h-screen bg-background">
      <section className="pt-16 pb-20 md:pt-24 md:pb-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow">Sobre mí</p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
                Soy Julián Díaz, ingeniero de software enfocado en sistemas que
                dan claridad.
              </h1>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {ABOUT_CONTENT.main.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>{ABOUT_CONTENT.complementary}</p>
              </div>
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
              <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-lg border border-border bg-card">
                <div className="absolute inset-0 grid place-items-center">
                  <div className="text-center">
                    <div className="mx-auto grid h-16 w-16 place-items-center rounded-md bg-secondary text-[color:var(--navy)]">
                      <Settings2 className="h-6 w-6" aria-hidden />
                    </div>
                    <p className="mt-4 text-xs uppercase text-muted-foreground">
                      Fotografía por añadir
                    </p>
                  </div>
                </div>
              </div>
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
