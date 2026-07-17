import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { createWhatsAppUrl } from "@/lib/contact";
import {
  createAssetHref,
  createRouteHref,
  SITE_CONFIG,
} from "@/lib/site-config";

const socialLinks = [
  { label: "LinkedIn", href: SITE_CONFIG.linkedin },
  { label: "GitHub", href: SITE_CONFIG.github },
  { label: "Instagram", href: SITE_CONFIG.instagram },
].filter((link) => link.href);

export function Footer() {
  const whatsappUrl = createWhatsAppUrl();

  return (
    <footer className="premium-dark relative overflow-hidden border-t border-white/10 text-white">
      <div className="technical-grid technical-grid-dark absolute inset-0 opacity-35" />
      <div className="container-page relative py-16">
        <div className="mb-12 border-b border-white/10 pb-8">
          <p className="max-w-3xl font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
            Soluciones tecnológicas diseñadas desde la comprensión del problema.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-[1.35fr_0.8fr_0.95fr_0.95fr]">
          <div>
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center overflow-hidden rounded-xl border border-white/18 bg-white/95 p-2 shadow-[0_18px_44px_-32px_rgba(103,232,249,.8)] transition-transform hover:-translate-y-0.5 hover:rotate-[-2deg]">
                <img
                  src={createAssetHref(SITE_CONFIG.brandMark)}
                  alt=""
                  width={1254}
                  height={1254}
                  loading="lazy"
                  decoding="async"
                  aria-hidden="true"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="text-lg font-semibold text-white">
                  {SITE_CONFIG.name}
                </p>
                <p className="mt-1 text-sm font-medium text-[color:var(--cyan-300)]">
                  {SITE_CONFIG.slogan}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/62">
              Soluciones tecnológicas diseñadas desde la comprensión del
              problema.
            </p>
          </div>

          <div>
            <p className="eyebrow text-white/54">Navegación</p>
            <ul className="mt-4 space-y-2 text-sm">
              {SITE_CONFIG.navigation
                .filter((item) =>
                  ["Inicio", "Proyectos", "Sobre mí", "Contacto"].includes(
                    item.label,
                  ),
                )
                .map((item) => (
                  <li key={item.label}>
                    <a
                      href={createRouteHref(item.path, item.hash)}
                      className="text-white/70 transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-white/54">Redes</p>
            <ul className="mt-4 space-y-2 text-sm">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${link.label} de ${SITE_CONFIG.name}`}
                    className="inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={SITE_CONFIG.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir el repositorio del código de este sitio"
                  className="inline-flex items-center gap-1.5 text-white/55 transition-colors hover:text-white"
                >
                  Código de este sitio
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-white/54">Contacto</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  aria-label={`Enviar correo a ${SITE_CONFIG.name}`}
                  className="inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden />
                  Correo
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Escribir a Julián Díaz por WhatsApp"
                  className="inline-flex items-center gap-1.5 text-white/70 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/52 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Todos los derechos
            reservados.
          </p>
          <p>Diseñado y construido con intención.</p>
        </div>
      </div>
    </footer>
  );
}
