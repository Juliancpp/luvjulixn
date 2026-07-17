import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Menu, MessageCircle, X } from "lucide-react";
import { createWhatsAppUrl } from "@/lib/contact";
import { scrollToHomeSection } from "@/lib/section-navigation";
import {
  createAssetHref,
  createRouteHref,
  SITE_CONFIG,
  type NavigationItem,
} from "@/lib/site-config";
import { cn } from "@/lib/utils";

function getHref(item: NavigationItem) {
  return createRouteHref(item.path, item.hash);
}

function isItemActive(
  item: NavigationItem,
  location: {
    pathname: string;
    search: unknown;
  },
) {
  const currentSection = (location.search as { seccion?: string }).seccion;

  if (item.hash) {
    if (item.hash === "inicio") {
      return (
        location.pathname === "/" &&
        (!currentSection || currentSection === "inicio")
      );
    }

    return location.pathname === "/" && currentSection === item.hash;
  }

  return location.pathname === item.path;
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
        "sticky inset-x-0 top-0 z-50 text-white transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-[rgba(6,19,33,0.86)] shadow-[0_12px_40px_-28px_rgba(103,232,249,.55)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-6">
        <a
          href={createRouteHref("/", "inicio")}
          className="group flex min-h-11 items-center gap-3 rounded-md text-white"
          onClick={(event) =>
            handleNavigationClick(event, {
              label: "Inicio",
              path: "/",
              hash: "inicio",
            })
          }
        >
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-md border border-white/18 bg-white/95 p-1.5 shadow-[0_12px_28px_-22px_rgba(103,232,249,.85)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-[-2deg]">
            <img
              src={createAssetHref(SITE_CONFIG.brandMark)}
              alt=""
              width={1254}
              height={1254}
              aria-hidden="true"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold">
              {SITE_CONFIG.name}
            </span>
            <span className="block text-xs text-white/58">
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
                className={cn(
                  "group relative rounded-md px-3 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  isItemActive(item, location)
                    ? "text-white"
                    : "text-white/62 hover:text-white",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-px origin-left rounded-full bg-[color:var(--cyan-400)] transition-transform duration-300",
                    isItemActive(item, location)
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100",
                  )}
                  aria-hidden
                />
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
            className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-[color:var(--navy-950)] shadow-[0_18px_38px_-28px_rgba(103,232,249,.8)] transition-transform hover:-translate-y-px"
          >
            <MessageCircle
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
            Hablemos
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          ref={menuButtonRef}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-white/10 bg-white/8 p-2 text-white xl:hidden"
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
          className="border-t border-white/10 bg-[rgba(6,19,33,0.96)] shadow-[0_22px_60px_-42px_rgba(6,19,33,.9)] backdrop-blur-xl xl:hidden"
        >
          <ul className="container-page flex flex-col py-3">
            {SITE_CONFIG.navigation.map((item) => (
              <li key={`${item.path}-${item.hash ?? item.label}`}>
                <a
                  href={getHref(item)}
                  onClick={(event) => handleNavigationClick(event, item)}
                  className={cn(
                    "block min-h-11 rounded-md px-2 py-3 text-sm",
                    isItemActive(item, location)
                      ? "text-white"
                      : "text-white/74 hover:text-white",
                  )}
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
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-[color:var(--navy-950)]"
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
