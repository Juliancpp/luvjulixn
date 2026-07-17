import { motion, useReducedMotion } from "framer-motion";
import { type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

const visualCopy: Record<
  string,
  {
    nodes: string[];
    focus: string;
    blocks: string[];
  }
> = {
  "sistema-inteligente-deteccion-control-vehicular": {
    nodes: ["Cámara", "Detección", "Evento", "Panel"],
    focus: "Control vehicular",
    blocks: ["Captura", "Análisis", "Revisión"],
  },
  "plataforma-digital-fundacion-adopcion-animal": {
    nodes: ["Caso", "Solicitud", "Seguimiento", "Contacto"],
    focus: "Adopción responsable",
    blocks: ["Información", "Proceso", "Confianza"],
  },
  "sistema-firma-digital": {
    nodes: ["Documento", "Hash", "Certificado", "Validación"],
    focus: "Flujo documental",
    blocks: ["Firma", "Revisión", "Trazabilidad"],
  },
  "plataforma-gestion-eventos": {
    nodes: ["Asistentes", "Tickets", "Pagos", "Control"],
    focus: "Gestión operativa",
    blocks: ["Agenda", "Registro", "Estados"],
  },
};

function getVisual(project: Project) {
  return (
    visualCopy[project.slug] ?? {
      nodes: ["Entrada", "Sistema", "Salida", "Control"],
      focus: project.category,
      blocks: ["Datos", "Proceso", "Decisión"],
    }
  );
}

export function ProjectVisual({
  project,
  tone = "light",
  className,
}: {
  project: Project;
  tone?: "light" | "dark";
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const visual = getVisual(project);
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border p-4 sm:p-5",
        dark
          ? "border-white/10 bg-white/[0.055] text-white"
          : "border-[color:var(--border-soft)] bg-white text-[color:var(--text-main)]",
        className,
      )}
      aria-hidden="true"
    >
      <div
        className={cn(
          "absolute inset-0 technical-grid opacity-70",
          dark ? "technical-grid-dark" : "technical-grid-light",
        )}
      />
      <div
        className={cn(
          "absolute -right-12 -top-16 h-44 w-44 rounded-full blur-3xl",
          dark
            ? "bg-[color:var(--blue-600)]/30"
            : "bg-[color:var(--blue-400)]/20",
        )}
      />

      <div className="relative flex items-center justify-between gap-3">
        <div>
          <p
            className={cn(
              "text-[0.68rem] font-semibold uppercase",
              dark ? "text-white/55" : "text-[color:var(--text-muted)]",
            )}
          >
            Representación abstracta
          </p>
          <p className="mt-1 font-display text-lg font-semibold">
            {visual.focus}
          </p>
        </div>
        <div
          className={cn(
            "rounded-full border px-3 py-1 text-[0.68rem] font-medium",
            dark
              ? "border-white/15 bg-white/10 text-white/75"
              : "border-[color:var(--border-soft)] bg-[color:var(--surface-blue)] text-[color:var(--navy-800)]",
          )}
        >
          Sistema
        </div>
      </div>

      <div className="relative mt-6 grid gap-3 sm:grid-cols-[1fr_1.12fr]">
        <div className="space-y-3">
          {visual.blocks.map((block, index) => (
            <div
              key={block}
              className={cn(
                "flex items-center gap-3 rounded-lg border px-3 py-2.5",
                dark
                  ? "border-white/10 bg-white/[0.07]"
                  : "border-[color:var(--border-soft)] bg-[color:var(--warm-white)]",
              )}
            >
              <span
                className={cn(
                  "grid h-8 w-8 shrink-0 place-items-center rounded-md font-display text-xs font-semibold",
                  dark
                    ? "bg-white/10 text-[color:var(--cyan-300)]"
                    : "bg-[color:var(--navy-900)] text-white",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className={cn(
                  "text-sm font-medium",
                  dark ? "text-white/86" : "text-[color:var(--text-main)]",
                )}
              >
                {block}
              </span>
            </div>
          ))}
        </div>

        <svg viewBox="0 0 360 230" className="min-h-[220px] w-full">
          <defs>
            <linearGradient id={`flow-${project.slug}`} x1="0" x2="1">
              <stop offset="0%" stopColor="var(--cyan-400)" />
              <stop offset="100%" stopColor="var(--blue-500)" />
            </linearGradient>
          </defs>
          <path
            d="M44 62 C110 18 174 104 236 62 C276 35 302 44 328 70"
            fill="none"
            stroke={dark ? "rgba(255,255,255,.16)" : "rgba(8,27,44,.14)"}
            strokeWidth="1.5"
          />
          <motion.path
            d="M44 62 C110 18 174 104 236 62 C276 35 302 44 328 70"
            fill="none"
            stroke={`url(#flow-${project.slug})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={reduceMotion ? undefined : { pathLength: 0 }}
            whileInView={reduceMotion ? undefined : { pathLength: 1 }}
            viewport={{ once: true }}
            transition={
              reduceMotion ? undefined : { duration: 0.9, ease: "easeOut" }
            }
          />
          <path
            d="M44 154 C110 198 174 112 236 154 C276 181 302 172 328 146"
            fill="none"
            stroke={dark ? "rgba(255,255,255,.13)" : "rgba(8,27,44,.12)"}
            strokeWidth="1.5"
          />
          {!reduceMotion ? (
            <>
              <circle cx="44" cy="62" r="5" fill="var(--cyan-400)">
                <animate
                  attributeName="cx"
                  values="44;112;190;268;328"
                  dur="3.2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="cy"
                  values="62;44;82;47;70"
                  dur="3.2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0;1;1;1;0"
                  dur="3.2s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle cx="328" cy="146" r="4" fill="var(--blue-500)">
                <animate
                  attributeName="cx"
                  values="328;260;180;108;44"
                  dur="3.6s"
                  begin=".4s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="cy"
                  values="146;174;130;186;154"
                  dur="3.6s"
                  begin=".4s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0;1;1;1;0"
                  dur="3.6s"
                  begin=".4s"
                  repeatCount="indefinite"
                />
              </circle>
            </>
          ) : null}
          {visual.nodes.map((node, index) => {
            const positions = [
              [44, 62],
              [142, 98],
              [236, 62],
              [316, 146],
            ];
            const [x, y] = positions[index] ?? [44 + index * 80, 110];
            return (
              <g key={node}>
                <circle
                  cx={x}
                  cy={y}
                  r="18"
                  fill={dark ? "rgba(255,255,255,.09)" : "white"}
                  stroke={`url(#flow-${project.slug})`}
                  strokeWidth="1.4"
                />
                <circle cx={x} cy={y} r="5" fill="var(--cyan-400)" />
                <text
                  x={x}
                  y={y + 37}
                  textAnchor="middle"
                  fill={dark ? "rgba(255,255,255,.72)" : "var(--text-muted)"}
                  fontFamily="var(--font-sans)"
                  fontSize="11"
                  fontWeight="600"
                >
                  {node}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
