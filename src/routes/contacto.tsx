import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import { Container } from "@/components/site/primitives";
import { CONTACT_REASONS } from "@/lib/content";
import { createWhatsAppUrl } from "@/lib/contact";
import { SITE_CONFIG } from "@/lib/site-config";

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
  const channels = [
    {
      label: "Correo",
      value: SITE_CONFIG.email,
      href: `mailto:${SITE_CONFIG.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: "LinkedIn",
      value: SITE_CONFIG.linkedinLabel,
      href: SITE_CONFIG.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: "Instagram",
      value: SITE_CONFIG.instagramHandle,
      href: SITE_CONFIG.instagram,
      icon: Instagram,
      external: true,
    },
    {
      label: "GitHub",
      value: SITE_CONFIG.githubHandle,
      href: SITE_CONFIG.github,
      icon: Github,
      external: true,
    },
  ];

  return (
    <main
      id="contenido"
      tabIndex={-1}
      className="min-h-screen bg-background focus:outline-none"
    >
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
              <div className="mt-8 border-t border-border pt-6">
                <p className="eyebrow">Canales secundarios</p>
                <ul className="mt-4 grid gap-3 text-sm">
                  {channels.map((channel) => (
                    <li key={channel.label}>
                      <a
                        href={channel.href}
                        target={channel.external ? "_blank" : undefined}
                        rel={
                          channel.external ? "noopener noreferrer" : undefined
                        }
                        aria-label={`${channel.label}: ${channel.value}`}
                        className="flex min-h-11 items-center justify-between gap-4 rounded-md border border-border bg-background px-3 py-2 text-foreground transition-colors hover:bg-secondary"
                      >
                        <span className="flex items-center gap-3">
                          <channel.icon
                            className="h-4 w-4 text-[color:var(--navy)]"
                            aria-hidden
                          />
                          <span>
                            <span className="block text-xs text-muted-foreground">
                              {channel.label}
                            </span>
                            <span className="font-medium">{channel.value}</span>
                          </span>
                        </span>
                        {channel.external ? (
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-muted-foreground"
                            aria-hidden
                          />
                        ) : null}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </main>
  );
}
