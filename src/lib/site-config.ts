import { CONTACT } from "./contact";
import type { HomeSectionId } from "./section-navigation";

export type NavigationItem = {
  label: string;
  path: string;
  hash?: HomeSectionId;
};

const basePath = (import.meta.env.BASE_URL || "/").endsWith("/")
  ? import.meta.env.BASE_URL || "/"
  : `${import.meta.env.BASE_URL}/`;

export const SITE_CONFIG = {
  name: "Julián Díaz",
  initials: "JD",
  slogan: "Building Better Business Systems",
  domain: "luvjulixn.com",
  siteUrl: "https://luvjulixn.com",
  description:
    "Ingeniería de software, automatización e inteligencia artificial para ayudar a pequeñas y medianas empresas a operar con mayor claridad, control y eficiencia.",
  positioning:
    "Ayudo a pequeñas y medianas empresas a tomar control de su operación mediante soluciones tecnológicas diseñadas desde la comprensión profunda de sus problemas.",
  brandIdea:
    "La tecnología debe darle claridad a un negocio, no más complejidad.",
  workPrinciple:
    "Primero entiendo el problema. Después diseño la solución tecnológica adecuada.",
  contact: CONTACT,
  email: "julian@luvjulixn.com",
  github: "https://github.com/Juliancpp",
  githubHandle: "Juliancpp",
  linkedin: "https://www.linkedin.com/in/julian-diaz-672321174/",
  linkedinLabel: "Julián Díaz",
  instagram: "https://www.instagram.com/luvjulixn/",
  instagramHandle: "@luvjulixn",
  repository: "https://github.com/Juliancpp/luvjulixn",
  brandMark: "/images/julian-diaz-logo.png",
  profileImage: "/images/julian-diaz.jpg",
  profileImageWebp: "/images/julian-diaz.webp",
  navigation: [
    { label: "Inicio", path: "/", hash: "inicio" },
    { label: "Soluciones", path: "/", hash: "soluciones" },
    { label: "Proyectos", path: "/proyectos" },
    { label: "Cómo trabajo", path: "/", hash: "como-trabajo" },
    { label: "Sobre mí", path: "/sobre-mi" },
    { label: "Contacto", path: "/contacto" },
  ] satisfies NavigationItem[],
  seo: {
    title: "Julián Díaz | Soluciones digitales para empresas",
    description:
      "Ingeniería de software, automatización e inteligencia artificial para ayudar a pequeñas y medianas empresas a operar con mayor claridad, control y eficiencia.",
    ogImage: "https://luvjulixn.com/og-image.svg",
    themeColor: "#17213a",
  },
};

export function createSiteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_CONFIG.siteUrl}${normalizedPath}`;
}

export function createRouteHref(path = "/", hash?: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const normalizedRoute =
    normalizedPath === "/" && hash
      ? `/?seccion=${encodeURIComponent(hash)}`
      : normalizedPath;

  return `${basePath}#${normalizedRoute}`;
}

export function createAssetHref(path: string) {
  const normalizedPath = path.startsWith("/") ? path.slice(1) : path;
  return `${basePath}${normalizedPath}`;
}
