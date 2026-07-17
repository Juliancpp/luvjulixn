import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Menu, MessageCircle, X } from "lucide-react";
import { createWhatsAppUrl } from "@/lib/contact";
import { scrollToHomeSection } from "@/lib/section-navigation";
import {
  createRouteHref,
  SITE_CONFIG,
  type NavigationItem,
} from "@/lib/site-config";
import { cn } from "@/lib/utils";

function getHref(item: NavigationItem) {
  return createRouteHref(item.path, item.hash);
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const location = useRouterState({ select: (state) => state.location });
  const whatsappUrl = createWhatsAppUrl();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function handleNavigationClick(
    event: MouseEvent<HTMLAnchorElement>,
    item: NavigationItem,
  ) {
    setOpen(false);

    const currentSection = (location.search as { seccion?: string }).seccion;
    if (
      item.path === "/" &&
      item.hash &&
      location.pathname === "/" &&
      currentSection === item.hash
    ) {
      event.preventDefault();
      scrollToHomeSection(item.hash);
    }
  }

  return (
    <header
      data-site-header
      className={cn(
        "sticky inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border/70 bg-background/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-6">
        <a
          href={createRouteHref("/", "inicio")}
          className="flex min-h-11 items-center gap-3 rounded-md text-foreground"
          onClick={(event) =>
            handleNavigationClick(event, {
              label: "Inicio",
              path: "/",
              hash: "inicio",
            })
          }
        >
          <span className="grid h-9 w-9 place-items-center rounded-md bg-[color:var(--navy)] font-display text-sm font-semibold text-[color:var(--navy-foreground)]">
            {SITE_CONFIG.initials}
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold">
              {SITE_CONFIG.name}
            </span>
            <span className="block text-xs text-muted-foreground">
              {SITE_CONFIG.slogan}
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {SITE_CONFIG.navigation.map((item) => (
            <li key={`${item.path}-${item.hash ?? item.label}`}>
              <a
                href={getHref(item)}
                onClick={(event) => handleNavigationClick(event, item)}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden xl:block">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hablar con Julián Díaz por WhatsApp"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[color:var(--navy)] px-4 py-2 text-sm font-medium text-[color:var(--navy-foreground)] transition-transform hover:-translate-y-px"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Hablemos
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          ref={menuButtonRef}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md p-2 text-foreground xl:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden />
          ) : (
            <Menu className="h-5 w-5" aria-hidden />
          )}
        </button>
      </nav>

      {open ? (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-background shadow-[var(--shadow-soft)] xl:hidden"
        >
          <ul className="container-page flex flex-col py-3">
            {SITE_CONFIG.navigation.map((item) => (
              <li key={`${item.path}-${item.hash ?? item.label}`}>
                <a
                  href={getHref(item)}
                  onClick={(event) => handleNavigationClick(event, item)}
                  className="block min-h-11 rounded-md px-2 py-3 text-sm text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hablar con Julián Díaz por WhatsApp"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[color:var(--navy)] px-4 py-2.5 text-sm font-medium text-[color:var(--navy-foreground)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Hablemos
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
