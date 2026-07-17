export const HOME_SECTION_IDS = [
  "inicio",
  "soluciones",
  "como-trabajo",
] as const;

export type HomeSectionId = (typeof HOME_SECTION_IDS)[number];

export function isHomeSectionId(value: unknown): value is HomeSectionId {
  return (
    typeof value === "string" &&
    HOME_SECTION_IDS.includes(value as HomeSectionId)
  );
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getStickyHeaderOffset() {
  const header = document.querySelector<HTMLElement>("[data-site-header]");
  return header ? header.getBoundingClientRect().height + 16 : 80;
}

export function focusMainContent() {
  const main = document.getElementById("contenido");
  if (!main) return;

  if (!main.hasAttribute("tabindex")) {
    main.setAttribute("tabindex", "-1");
  }

  main.focus({ preventScroll: true });
  main.scrollIntoView({
    block: "start",
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}

export function scrollToHomeSection(section: HomeSectionId) {
  const target = document.getElementById(section);
  if (!target) return;

  if (!target.hasAttribute("tabindex")) {
    target.setAttribute("tabindex", "-1");
  }

  target.focus({ preventScroll: true });

  const targetTop =
    section === "inicio"
      ? 0
      : target.getBoundingClientRect().top +
        window.scrollY -
        getStickyHeaderOffset();

  window.scrollTo({
    top: Math.max(0, targetTop),
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}
