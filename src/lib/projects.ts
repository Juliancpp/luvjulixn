export type ProjectType = "real" | "académico" | "personal" | "experimental";

export type ProjectFilter =
  | "Software empresarial"
  | "Automatización"
  | "Inteligencia artificial"
  | "Web"
  | "Académicos"
  | "Impacto social";

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  year?: string;
  type: ProjectType;
  status?: string;
  problem: string;
  context?: string;
  objectives?: string[];
  solution: string;
  process?: string[];
  architecture?: string;
  features?: string[];
  engineeringDecisions?: string[];
  challenges?: string[];
  results?: string[];
  lessons?: string[];
  technologies: string[];
  image?: string;
  gallery?: string[];
  repositoryUrl?: string;
  demoUrl?: string;
  featured: boolean;
  filters: ProjectFilter[];
}

export const projects: Project[] = [
  {
    slug: "sistema-inteligente-deteccion-control-vehicular",
    title: "Sistema inteligente de detección y control vehicular",
    shortDescription:
      "Sistema orientado a reconocer eventos vehiculares y apoyar el control operativo mediante análisis visual.",
    category: "Inteligencia artificial",
    type: "académico",
    status: "Caso en documentación",
    problem:
      "El control vehicular puede perder precisión cuando depende únicamente de observación manual, registros aislados o revisión posterior de evidencia.",
    context:
      "Proyecto enfocado en explorar cómo la visión artificial puede apoyar procesos donde se necesita detectar, clasificar y registrar eventos vehiculares con mayor consistencia.",
    objectives: [
      "Analizar un flujo de detección basado en señales visuales.",
      "Organizar la información detectada para facilitar revisión y control.",
      "Evaluar una solución tecnológica sin depender de métricas inventadas o supuestos comerciales.",
    ],
    solution:
      "Un sistema que combina procesamiento de información visual, reglas de seguimiento y una interfaz para interpretar eventos relevantes dentro del flujo vehicular.",
    process: [
      "Identificación del problema operativo detrás del registro manual.",
      "Definición de eventos relevantes para el control vehicular.",
      "Diseño de una interfaz que permita revisar información sin depender de lectura técnica del modelo.",
    ],
    architecture:
      "Separación entre captura o procesamiento visual, lógica de análisis y presentación de resultados para mantener el sistema comprensible y ajustable.",
    features: [
      "Registro estructurado de eventos detectados.",
      "Visualización de información relevante para revisión.",
      "Base preparada para incorporar nuevas reglas o fuentes visuales.",
    ],
    engineeringDecisions: [
      "Priorizar claridad de lectura sobre una interfaz recargada.",
      "Separar el análisis visual de la presentación para facilitar evolución técnica.",
    ],
    challenges: [
      "Evitar presentar la IA como una solución mágica y ubicarla dentro de un proceso operativo verificable.",
    ],
    lessons: [
      "La visión artificial genera más valor cuando se integra a una decisión o revisión concreta.",
      "Un sistema inteligente también necesita trazabilidad, contexto y una experiencia entendible para las personas.",
    ],
    technologies: [
      "Python",
      "Visión artificial",
      "Inteligencia artificial aplicada",
      "React",
      "TypeScript",
    ],
    featured: true,
    filters: ["Inteligencia artificial", "Automatización", "Académicos"],
  },
  {
    slug: "plataforma-digital-fundacion-adopcion-animal",
    title: "Plataforma digital para fundación y adopción animal",
    shortDescription:
      "Plataforma pensada para ordenar información, visibilizar casos y facilitar procesos de adopción responsable.",
    category: "Impacto social",
    type: "personal",
    status: "Caso en documentación",
    problem:
      "Las organizaciones de adopción pueden enfrentar información dispersa, baja claridad sobre casos disponibles y procesos difíciles de seguir para personas interesadas.",
    context:
      "Proyecto orientado a una experiencia digital con propósito social, donde la claridad de la información es tan importante como la presentación visual.",
    objectives: [
      "Organizar información de adopciones de forma clara.",
      "Facilitar que una persona entienda el proceso antes de iniciar contacto.",
      "Diseñar una plataforma sobria y funcional, sin tratar el proyecto como una vitrina genérica.",
    ],
    solution:
      "Una plataforma web estructurada para presentar casos, explicar el proceso y conectar la intención de adopción con una ruta de contacto clara.",
    process: [
      "Definición de la información mínima que una persona necesita para decidir con responsabilidad.",
      "Diseño de una estructura de navegación simple para casos, requisitos y contacto.",
      "Priorización de accesibilidad y lectura clara en móvil.",
    ],
    features: [
      "Presentación organizada de casos.",
      "Secciones informativas para orientar decisiones.",
      "Llamados a la acción conectados con el proceso real.",
    ],
    engineeringDecisions: [
      "Evitar una experiencia decorativa y priorizar comprensión.",
      "Mantener contenido administrable desde datos locales mientras no exista un sistema de gestión confirmado.",
    ],
    lessons: [
      "En proyectos de impacto social, la interfaz debe reducir incertidumbre y no solo verse amable.",
      "La tecnología puede apoyar confianza cuando explica bien el proceso y ordena la información.",
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Diseño responsive"],
    featured: true,
    filters: ["Web", "Impacto social"],
  },
  {
    slug: "sistema-firma-digital",
    title: "Sistema de firma digital",
    shortDescription:
      "Sistema enfocado en estructurar un flujo de firma, validación y gestión documental con mayor control.",
    category: "Software empresarial",
    type: "académico",
    status: "Caso en documentación",
    problem:
      "Los procesos documentales pierden control cuando la firma, validación y almacenamiento dependen de pasos manuales o canales separados.",
    context:
      "Proyecto orientado a comprender cómo un flujo digital puede reducir fricción en procesos donde la validez, el seguimiento y el orden documental son importantes.",
    objectives: [
      "Diseñar un flujo claro para gestión de documentos.",
      "Separar responsabilidades entre usuario, documento y validación.",
      "Presentar el proceso de forma entendible para personas no técnicas.",
    ],
    solution:
      "Un sistema que organiza etapas de firma digital, revisión y consulta para que el proceso documental sea más trazable.",
    process: [
      "Mapeo del flujo documental y sus puntos de control.",
      "Diseño de estados para entender avance, revisión y resultado.",
      "Estructuración de componentes y datos para evitar acoplamientos innecesarios.",
    ],
    architecture:
      "Modelo modular con separación entre interfaz, reglas del flujo documental y persistencia de información.",
    features: [
      "Gestión de documentos dentro de un flujo definido.",
      "Estados de avance y revisión.",
      "Base para trazabilidad de acciones relevantes.",
    ],
    engineeringDecisions: [
      "Mantener el flujo explícito para que el usuario entienda qué ocurre en cada etapa.",
      "Diseñar pensando en evolución futura del sistema documental.",
    ],
    challenges: ["Comunicar un proceso técnico sin volverlo difícil de usar."],
    lessons: [
      "Los sistemas documentales deben priorizar claridad, trazabilidad y confianza.",
      "Una buena arquitectura ayuda a que el flujo pueda crecer sin volverse opaco.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Java",
      "APIs REST",
      "Modelado de datos",
    ],
    featured: true,
    filters: ["Software empresarial", "Automatización", "Académicos"],
  },
  {
    slug: "plataforma-gestion-eventos",
    title: "Plataforma de gestión para eventos",
    shortDescription:
      "Sistema orientado a ordenar información, participantes y procesos asociados a la organización de eventos.",
    category: "Software empresarial",
    type: "personal",
    status: "Caso en documentación",
    problem:
      "La gestión de eventos puede volverse difícil cuando la información de participantes, actividades y seguimiento queda repartida entre múltiples herramientas.",
    context:
      "Proyecto enfocado en convertir la coordinación de eventos en un sistema más claro, donde la información relevante esté organizada y sea accionable.",
    objectives: [
      "Centralizar información clave del evento.",
      "Facilitar seguimiento de participantes, actividades o estados.",
      "Diseñar una experiencia útil para operación repetida, no solo para una demostración visual.",
    ],
    solution:
      "Una plataforma web con estructura de gestión para consultar información, revisar estados y apoyar decisiones operativas durante la organización.",
    process: [
      "Identificación de entidades principales del evento.",
      "Diseño de vistas para consulta rápida y seguimiento.",
      "Priorización de una interfaz densa pero legible para uso operativo.",
    ],
    architecture:
      "Separación entre módulos de información, vistas de gestión y reglas de estado para sostener crecimiento funcional.",
    features: [
      "Paneles de seguimiento.",
      "Organización de información por módulos.",
      "Experiencia responsive para consulta en distintos dispositivos.",
    ],
    engineeringDecisions: [
      "Priorizar lectura rápida sobre composición decorativa.",
      "Diseñar componentes reutilizables para distintas áreas del sistema.",
    ],
    lessons: [
      "Un sistema de gestión debe permitir escanear, comparar y actuar con rapidez.",
      "La interfaz aporta valor cuando reduce dudas operativas en momentos de presión.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "APIs REST",
      "Diseño responsive",
    ],
    featured: true,
    filters: ["Software empresarial", "Web"],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const featuredProjects = projects.filter((project) => project.featured);

export const projectFilters: Array<"Todos" | ProjectFilter> = [
  "Todos",
  "Software empresarial",
  "Automatización",
  "Inteligencia artificial",
  "Web",
  "Académicos",
  "Impacto social",
];

export function formatProjectType(type: ProjectType) {
  return type.charAt(0).toUpperCase() + type.slice(1);
}
