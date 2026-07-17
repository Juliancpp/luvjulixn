import { motion, useReducedMotion } from "framer-motion";

/**
 * Composición abstracta y sobria que evoca un panel de sistema empresarial:
 * módulos, flujos de datos y conexiones. Sin métricas inventadas ni imágenes stock.
 */
export function HeroVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-8 -z-10 rounded-lg bg-gradient-to-b from-[color:var(--secondary)] to-transparent opacity-70"
        aria-hidden
      />
      <div
        className="relative overflow-hidden rounded-lg border border-border bg-card shadow-[var(--shadow-elevated)]"
        aria-hidden
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-border-strong" />
            <span className="h-2 w-2 rounded-full bg-border-strong" />
            <span className="h-2 w-2 rounded-full bg-border-strong" />
          </div>
          <span className="text-[10px] uppercase text-muted-foreground">
            panel · operación
          </span>
          <span className="text-[10px] text-muted-foreground">sistema</span>
        </div>

        <div className="grid grid-cols-6 gap-3 p-5">
          {[
            { label: "Comprender", value: "Contexto" },
            { label: "Ordenar", value: "Procesos" },
            { label: "Decidir", value: "Claridad" },
          ].map((item, i) => (
            <div
              key={item.label}
              className="col-span-2 rounded-lg border border-border bg-background p-3"
            >
              <p className="text-[10px] uppercase text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-foreground">
                {item.value}
              </p>
              <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-secondary">
                <motion.div
                  initial={reduce ? undefined : { width: 0 }}
                  animate={reduce ? undefined : { width: `${48 + i * 14}%` }}
                  transition={
                    reduce
                      ? undefined
                      : { delay: 0.4 + i * 0.1, duration: 0.9, ease: "easeOut" }
                  }
                  className="h-full bg-[color:var(--navy)]"
                />
              </div>
            </div>
          ))}

          <div className="col-span-6 rounded-lg border border-border bg-background p-4">
            <div className="flex items-center justify-between">
              <p className="text-[10px] uppercase text-muted-foreground">
                Flujo de trabajo
              </p>
              <p className="text-[10px] text-muted-foreground">
                problema a sistema
              </p>
            </div>

            <svg viewBox="0 0 600 140" className="mt-3 h-32 w-full">
              <defs>
                <marker
                  id="arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
                </marker>
              </defs>
              {[
                { x: 40, label: "Datos" },
                { x: 250, label: "Sistema" },
                { x: 460, label: "Decisión" },
              ].map((n) => (
                <g key={n.label}>
                  <rect
                    x={n.x}
                    y={40}
                    width={100}
                    height={60}
                    rx={8}
                    fill="var(--secondary)"
                    stroke="var(--border-strong)"
                  />
                  <text
                    x={n.x + 50}
                    y={76}
                    textAnchor="middle"
                    fill="var(--foreground)"
                    fontFamily="var(--font-sans)"
                    fontSize="12"
                    fontWeight="500"
                  >
                    {n.label}
                  </text>
                </g>
              ))}
              <motion.path
                initial={reduce ? undefined : { pathLength: 0 }}
                animate={reduce ? undefined : { pathLength: 1 }}
                transition={reduce ? undefined : { delay: 0.9, duration: 0.9 }}
                d="M140 70 L250 70"
                stroke="var(--navy)"
                strokeWidth="1.5"
                fill="none"
                markerEnd="url(#arrow)"
                color="var(--navy)"
              />
              <motion.path
                initial={reduce ? undefined : { pathLength: 0 }}
                animate={reduce ? undefined : { pathLength: 1 }}
                transition={reduce ? undefined : { delay: 1.15, duration: 0.9 }}
                d="M350 70 L460 70"
                stroke="var(--navy)"
                strokeWidth="1.5"
                fill="none"
                markerEnd="url(#arrow)"
                color="var(--navy)"
              />
            </svg>
          </div>
        </div>
      </div>

      <div
        className="absolute -bottom-6 -left-4 hidden rounded-lg border border-border bg-card p-3 shadow-[var(--shadow-elevated)] md:block"
        aria-hidden
      >
        <p className="text-[10px] uppercase text-muted-foreground">Enfoque</p>
        <p className="mt-1 flex items-center gap-2 text-sm font-medium text-foreground">
          <span className="h-2 w-2 rounded-full bg-[color:var(--accent)]" />{" "}
          Claridad operativa
        </p>
      </div>
    </div>
  );
}
