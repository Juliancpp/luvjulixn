import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouterState,
  useRouter,
} from "@tanstack/react-router";
import { useEffect } from "react";

import { FloatingWhatsAppButton } from "@/components/site/FloatingWhatsAppButton";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { getProject } from "@/lib/projects";
import { focusMainContent } from "@/lib/section-navigation";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { createRouteHref, SITE_CONFIG } from "../lib/site-config";

function NotFoundComponent() {
  return (
    <main
      id="contenido"
      tabIndex={-1}
      className="flex min-h-screen items-center justify-center bg-background px-4 focus:outline-none"
    >
      <div className="max-w-md text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-3 text-4xl font-semibold text-foreground">
          Página no encontrada
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          La página que buscas no existe o ha sido movida.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main
      id="contenido"
      tabIndex={-1}
      className="flex min-h-screen items-center justify-center bg-background px-4 focus:outline-none"
    >
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-foreground">
          Esta página no pudo cargar
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo salió mal. Puedes intentar de nuevo o volver al inicio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Intentar de nuevo
          </button>
          <a
            href={createRouteHref("/")}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Ir al inicio
          </a>
        </div>
      </div>
    </main>
  );
}

function getPageMetadata(pathname: string) {
  if (pathname === "/proyectos") {
    return {
      title: `Proyectos y sistemas construidos | ${SITE_CONFIG.name}`,
      description:
        "Exploro problemas reales mediante software, automatización, inteligencia artificial y arquitectura de sistemas.",
    };
  }

  if (pathname === "/sobre-mi") {
    return {
      title: `Sobre mí | ${SITE_CONFIG.name}`,
      description:
        "Conoce el enfoque de Julián Díaz para convertir problemas operativos y necesidades empresariales en soluciones digitales claras.",
    };
  }

  if (pathname === "/contacto") {
    return {
      title: `Contacto | ${SITE_CONFIG.name}`,
      description:
        "Cuéntame qué problema estás enfrentando y conversemos por WhatsApp sobre una solución tecnológica para tu negocio.",
    };
  }

  if (pathname.startsWith("/proyectos/")) {
    const slug = pathname.replace("/proyectos/", "");
    const project = getProject(decodeURIComponent(slug));

    return project
      ? {
          title: `${project.title} | ${SITE_CONFIG.name}`,
          description: project.shortDescription,
        }
      : {
          title: `Proyecto no encontrado | ${SITE_CONFIG.name}`,
          description:
            "El proyecto solicitado no existe o fue movido dentro del sitio de Julián Díaz.",
        };
  }

  return {
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
  };
}

function setMetaContent(selector: string, content: string) {
  const meta = document.head.querySelector<HTMLMetaElement>(selector);
  if (meta) meta.content = content;
}

function useDocumentMetadata() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  useEffect(() => {
    const metadata = getPageMetadata(pathname);
    document.title = metadata.title;
    setMetaContent('meta[name="description"]', metadata.description);
    setMetaContent('meta[property="og:title"]', metadata.title);
    setMetaContent('meta[property="og:description"]', metadata.description);
    setMetaContent('meta[name="twitter:title"]', metadata.title);
    setMetaContent('meta[name="twitter:description"]', metadata.description);
  }, [pathname]);
}

function useScrollToTopOnPageChange() {
  const { pathname, seccion } = useRouterState({
    select: (state) => ({
      pathname: state.location.pathname,
      seccion: (state.location.search as { seccion?: unknown }).seccion,
    }),
  });

  useEffect(() => {
    const hasHomeSection = pathname === "/" && typeof seccion === "string";

    if (hasHomeSection) return;

    const frame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "auto" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, seccion]);
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    head: () => ({
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { title: SITE_CONFIG.seo.title },
        {
          name: "description",
          content: SITE_CONFIG.seo.description,
        },
        { name: "author", content: SITE_CONFIG.name },
        { name: "theme-color", content: SITE_CONFIG.seo.themeColor },
        { property: "og:title", content: SITE_CONFIG.seo.title },
        { property: "og:description", content: SITE_CONFIG.seo.description },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: "es_ES" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: SITE_CONFIG.seo.title },
        { name: "twitter:description", content: SITE_CONFIG.seo.description },
      ],
    }),
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
  },
);

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useDocumentMetadata();
  useScrollToTopOnPageChange();

  return (
    <QueryClientProvider client={queryClient}>
      <button type="button" className="skip-link" onClick={focusMainContent}>
        Saltar al contenido
      </button>
      <Navbar />
      <Outlet />
      <Footer />
      <FloatingWhatsAppButton />
    </QueryClientProvider>
  );
}
