import {
  Bot,
  Boxes,
  BrainCircuit,
  CheckCircle2,
  CircleDot,
  Code2,
  Compass,
  Database,
  Gauge,
  GitBranch,
  Handshake,
  LayoutDashboard,
  LineChart,
  Network,
  Server,
  Settings2,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

export const TRUST_PRINCIPLES = [
  "Comprensión antes que tecnología.",
  "Sistemas diseñados para el contexto real.",
  "Acompañamiento más allá de la entrega.",
];

export const PROBLEMS = [
  {
    number: "01",
    icon: Gauge,
    title: "Operaciones sin control",
    description:
      "Procesos informales y tareas manuales dificultan conocer qué está ocurriendo realmente dentro del negocio.",
  },
  {
    number: "02",
    icon: LineChart,
    title: "Decisiones sin información",
    description:
      "Cuando los datos están dispersos o no existen, las decisiones terminan dependiendo de intuición y reacción.",
  },
  {
    number: "03",
    icon: Compass,
    title: "Presencia digital sin propósito",
    description:
      "Una página o sistema no genera valor solo por existir. Debe apoyar objetivos, procesos y experiencias reales.",
  },
];

export const SOLUTIONS = [
  {
    icon: LayoutDashboard,
    title: "Software empresarial a medida",
    problem:
      "Operaciones que dependen de hojas de cálculo, mensajes sueltos o herramientas que no conversan entre sí.",
    when: "Tiene sentido cuando el negocio necesita centralizar procesos, información y responsabilidades en un sistema propio.",
    benefit:
      "Aporta orden operativo, trazabilidad y una manera más clara de gestionar el trabajo diario.",
  },
  {
    icon: Workflow,
    title: "Automatización de procesos",
    problem:
      "Tareas repetitivas consumen tiempo, generan errores y obligan al equipo a revisar lo mismo varias veces.",
    when: "Tiene sentido cuando existe un flujo frecuente, reglas claras y datos que pueden moverse entre herramientas.",
    benefit:
      "Reduce carga manual, mejora consistencia y libera atención para decisiones de mayor valor.",
  },
  {
    icon: BrainCircuit,
    title: "Inteligencia artificial aplicada",
    problem:
      "Información abundante o visual que requiere clasificación, análisis o apoyo para responder con rapidez.",
    when: "Tiene sentido cuando la IA resuelve una fricción concreta y se integra a un proceso real, no como adorno.",
    benefit:
      "Permite procesar información, priorizar casos y ampliar la capacidad operativa sin perder criterio humano.",
  },
  {
    icon: Network,
    title: "Plataformas y presencia digital funcional",
    problem:
      "Sitios o plataformas que existen, pero no explican bien la propuesta ni apoyan objetivos concretos.",
    when: "Tiene sentido cuando la presencia digital debe generar confianza, orientar al usuario o sostener una operación.",
    benefit:
      "Convierte la experiencia digital en una herramienta útil para comunicar, operar y crecer con más claridad.",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Comprender el contexto",
    description:
      "Escuchar cómo funciona hoy la operación, qué intenta lograr el negocio y dónde se acumula fricción.",
  },
  {
    number: "02",
    title: "Identificar la fricción",
    description:
      "Separar síntomas de causas reales para definir qué necesita cambiar antes de hablar de tecnología.",
  },
  {
    number: "03",
    title: "Diseñar la solución",
    description:
      "Definir alcance, arquitectura, flujos y prioridades con una dirección técnica clara.",
  },
  {
    number: "04",
    title: "Construir con claridad",
    description:
      "Desarrollar de forma ordenada, modular y comprensible para que el sistema pueda evolucionar.",
  },
  {
    number: "05",
    title: "Implementar y validar",
    description:
      "Poner la solución frente al uso real, revisar comportamiento y ajustar lo necesario.",
  },
  {
    number: "06",
    title: "Acompañar la evolución",
    description:
      "Mantener una mirada de mejora continua según cambien el negocio, el equipo y los procesos.",
  },
];

export const ENGINEERING_PRINCIPLES = [
  "Entender antes de construir.",
  "Las personas están por encima de la tecnología.",
  "La calidad no se sacrifica por velocidad.",
  "Diseñar para el largo plazo.",
  "La solución debe adaptarse al contexto.",
  "El éxito no es entregar software; es mejorar la operación.",
];

export const CAPABILITY_GROUPS = [
  {
    icon: Server,
    title: "Backend y arquitectura",
    description:
      "Herramientas para diseñar sistemas claros, integrables y sostenibles.",
    items: [
      "Java",
      "Python",
      "Node.js",
      "FastAPI",
      "Django",
      "APIs REST",
      "Arquitectura modular",
      "Integración de servicios",
    ],
  },
  {
    icon: Code2,
    title: "Frontend y producto",
    description:
      "Interfaces pensadas para que las personas entiendan, decidan y actúen sin fricción.",
    items: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Interfaces web",
      "Diseño responsive",
    ],
  },
  {
    icon: Database,
    title: "Datos",
    description:
      "Bases para ordenar información y convertirla en una herramienta de gestión.",
    items: [
      "PostgreSQL",
      "MySQL",
      "MariaDB",
      "Modelado de datos",
      "Persistencia y consultas",
    ],
  },
  {
    icon: Bot,
    title: "IA y automatización",
    description:
      "Capacidades aplicadas cuando ayudan a resolver una fricción operativa concreta.",
    items: [
      "Inteligencia artificial aplicada",
      "Visión artificial",
      "Procesamiento de información",
      "Integración de APIs de IA",
      "Automatización de flujos",
    ],
  },
  {
    icon: Settings2,
    title: "Infraestructura",
    description:
      "Entornos y prácticas para operar sistemas con control técnico.",
    items: [
      "Linux",
      "Ubuntu Server",
      "Docker",
      "Git",
      "GitHub",
      "Despliegue de servicios",
      "Administración de servidores",
    ],
  },
];

export const ABOUT_CONTENT = {
  main: [
    "Soy Julián Díaz, ingeniero de software enfocado en convertir problemas operativos y necesidades empresariales en soluciones digitales claras y funcionales.",
    "Mi interés por construir sistemas nace de observar cómo pequeñas y medianas empresas pueden trabajar intensamente y, aun así, perder control debido a procesos manuales, información dispersa o herramientas inadecuadas.",
    "Por eso, mi enfoque no comienza con una tecnología. Comienza entendiendo cómo funciona el negocio, qué está limitando su operación y qué solución puede generar un cambio real.",
  ],
  complementary:
    "Trabajo con backend, desarrollo web, automatización, inteligencia artificial y sistemas Linux, seleccionando las herramientas según las necesidades reales de cada proyecto.",
};

export const CONTACT_REASONS = [
  "Digitalizar un proceso manual.",
  "Centralizar información de tu operación.",
  "Automatizar tareas repetitivas.",
  "Construir una plataforma o sistema.",
  "Integrar inteligencia artificial.",
  "Mejorar una presencia digital existente.",
  "Analizar una idea tecnológica.",
];

export const ABOUT_SIGNALS = [
  { icon: Boxes, label: "Software a medida" },
  { icon: Sparkles, label: "IA aplicada" },
  { icon: GitBranch, label: "Sistemas evolutivos" },
  { icon: ShieldCheck, label: "Criterio técnico" },
  { icon: Handshake, label: "Acompañamiento" },
  { icon: CheckCircle2, label: "Claridad operativa" },
  { icon: CircleDot, label: "Contexto real" },
];
