import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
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
      <section className="premium-dark relative -mt-16 overflow-hidden pt-32 pb-20 text-white md:pt-36 md:pb-28">
        <div className="technical-grid technical-grid-dark absolute inset-0 opacity-55" />
        <div className="flow-line right-[10%] top-[24%] w-72 -rotate-[11deg]" />
        <Container>
          <div className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <p className="eyebrow text-white/62">Contacto</p>
              <h1 className="section-title mt-5 max-w-3xl font-display font-semibold text-white">
                Una buena solución comienza con una conversación clara.
              </h1>
              <p className="body-large mt-6 max-w-2xl text-white/72">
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
                  className="group inline-flex min-h-12 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[color:var(--navy-950)] transition-transform hover:-translate-y-px"
                >
                  <MessageCircle
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                  Escribir por WhatsApp
                </a>
              </div>
              <p className="mt-5 text-sm text-white/62">
                Número de WhatsApp:{" "}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir WhatsApp de Julián Díaz"
                  className="font-semibold text-white underline underline-offset-4"
                >
                  {SITE_CONFIG.contact.whatsappDisplay}
                </a>
              </p>
            </Reveal>

            <Reveal
              as="article"
              delay={0.12}
              className="rounded-2xl border border-white/12 bg-white/[0.075] p-6 shadow-[0_28px_100px_-70px_rgba(103,232,249,.7)] backdrop-blur-md"
            >
              <h2 className="font-display text-2xl font-semibold text-white">
                Puedes escribirme si necesitas:
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-white/72">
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
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="eyebrow text-white/58">Canales secundarios</p>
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
                        className="flex min-h-11 items-center justify-between gap-4 rounded-md border border-white/10 bg-white/[0.06] px-3 py-2 text-white transition-colors hover:bg-white/[0.12]"
                      >
                        <span className="flex items-center gap-3">
                          <channel.icon
                            className="h-4 w-4 text-[color:var(--cyan-300)]"
                            aria-hidden
                          />
                          <span>
                            <span className="block text-xs text-white/52">
                              {channel.label}
                            </span>
                            <span className="font-medium">{channel.value}</span>
                          </span>
                        </span>
                        {channel.external ? (
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-white/52"
                            aria-hidden
                          />
                        ) : null}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </main>
  );
}
