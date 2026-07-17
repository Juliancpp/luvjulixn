import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { createWhatsAppUrl } from "@/lib/contact";
import { createRouteHref, SITE_CONFIG } from "@/lib/site-config";

const socialLinks = [
  { label: "LinkedIn", href: SITE_CONFIG.linkedin },
  { label: "GitHub", href: SITE_CONFIG.github },
  { label: "Instagram", href: SITE_CONFIG.instagram },
].filter((link) => link.href);

export function Footer() {
  const whatsappUrl = createWhatsAppUrl();

  return (
    <footer className="border-t border-border bg-background">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-lg font-semibold text-foreground">
              {SITE_CONFIG.name}
            </p>
            <p className="mt-1 text-sm font-medium text-[color:var(--navy)]">
              {SITE_CONFIG.slogan}
            </p>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Soluciones tecnológicas diseñadas desde la comprensión del
              problema.
            </p>
          </div>

          <div>
            <p className="eyebrow">Navegación</p>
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
                      className="text-foreground/80 hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Redes y contacto</p>
            <ul className="mt-4 space-y-2 text-sm">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir ${link.label} de ${SITE_CONFIG.name}`}
                    className="inline-flex items-center gap-1.5 text-foreground/80 hover:text-foreground"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  aria-label={`Enviar correo a ${SITE_CONFIG.name}`}
                  className="inline-flex items-center gap-1.5 text-foreground/80 hover:text-foreground"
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
                  className="inline-flex items-center gap-1.5 text-foreground/80 hover:text-foreground"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir el repositorio del código de este sitio"
                  className="inline-flex items-center gap-1.5 text-foreground/70 hover:text-foreground"
                >
                  Código de este sitio
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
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
