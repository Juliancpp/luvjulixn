import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/site/primitives";
import { CONTACT_REASONS } from "@/lib/content";
import { createWhatsAppUrl } from "@/lib/contact";
import { SITE_CONFIG } from "@/lib/site-config";

const socialLinks = [
  { label: "LinkedIn", href: SITE_CONFIG.linkedin },
  { label: "GitHub", href: SITE_CONFIG.github },
  { label: "Instagram", href: SITE_CONFIG.instagram },
].filter((link) => link.href);

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: `Contacto | ${SITE_CONFIG.name}` },
      {
        name: "description",
        content:
          "Cuéntame qué problema estás enfrentando y conversemos por WhatsApp sobre una solución tecnológica para tu negocio.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const whatsappUrl = createWhatsAppUrl();

  return (
    <main id="contenido" className="min-h-screen bg-background">
      <section className="pt-16 pb-20 md:pt-24 md:pb-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="eyebrow">Contacto</p>
              <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
                Una buena solución comienza con una conversación clara.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Cuéntame qué problema estás enfrentando, cómo funciona
                actualmente tu operación y qué resultado te gustaría conseguir.
                No necesitas saber qué tecnología utilizar.
              </p>
              <div className="mt-8">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Escribir a Julián Díaz por WhatsApp"
                  className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[color:var(--navy)] px-5 py-3 text-sm font-medium text-[color:var(--navy-foreground)] transition-transform hover:-translate-y-px"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Escribir por WhatsApp
                </a>
              </div>
              <p className="mt-5 text-sm text-muted-foreground">
                Número de WhatsApp:{" "}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir WhatsApp de Julián Díaz"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  {SITE_CONFIG.contact.whatsappDisplay}
                </a>
              </p>
            </div>

            <aside className="rounded-lg border border-border bg-card p-6">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                Puedes escribirme si necesitas:
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                {CONTACT_REASONS.map((reason) => (
                  <li key={reason} className="flex gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--accent)]"
                      aria-hidden
                    />
                    {reason}
                  </li>
                ))}
              </ul>
              {socialLinks.length > 0 ? (
                <div className="mt-8 border-t border-border pt-6">
                  <p className="eyebrow">Redes</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {socialLinks.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-foreground hover:underline"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>
          </div>
        </Container>
      </section>
    </main>
  );
}
