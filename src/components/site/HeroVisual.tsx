import { motion, useReducedMotion } from "framer-motion";
import { Activity, Database, GitBranch, ShieldCheck } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

const statusItems = [
  { icon: Activity, label: "Sistema activo" },
  { icon: GitBranch, label: "Flujo sincronizado" },
  { icon: ShieldCheck, label: "Control operativo" },
];

export function HeroVisual() {
  const reduceMotion = useReducedMotion();
  const [transform, setTransform] = useState({
    x: 0,
    y: 0,
    rotate: 0,
  });

  function handlePointerMove(event: MouseEvent<HTMLDivElement>) {
    if (reduceMotion || window.matchMedia("(max-width: 1023px)").matches) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    setTransform({
      x: x * 8,
      y: y * 8,
      rotate: x * 1,
    });
  }

  function resetTransform() {
    setTransform({ x: 0, y: 0, rotate: 0 });
  }

  return (
    <motion.div
      className="relative mx-auto max-w-[620px]"
      onMouseMove={handlePointerMove}
      onMouseLeave={resetTransform}
      animate={reduceMotion ? undefined : transform}
      transition={{ type: "spring", stiffness: 140, damping: 20 }}
      aria-hidden="true"
    >
      <div className="absolute -inset-10 rounded-[2rem] bg-[radial-gradient(circle_at_52%_35%,rgba(36,107,253,.38),transparent_48%)] blur-2xl" />
      <div className="absolute -left-8 top-16 h-24 w-24 rounded-full border border-[color:var(--cyan-400)]/20" />
      <div className="absolute -right-4 bottom-20 h-3 w-3 rounded-full bg-[color:var(--cyan-400)] shadow-[0_0_30px_rgba(103,232,249,.75)]" />

      <div className="relative overflow-hidden rounded-2xl border border-white/12 bg-white/[0.065] shadow-[0_34px_100px_-64px_rgba(103,232,249,.85)] backdrop-blur-md">
        <div className="technical-grid technical-grid-dark absolute inset-0 opacity-85" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--cyan-400)]/60 to-transparent" />

        <div className="relative flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--cyan-400)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/28" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/18" />
          </div>
          <span className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-[0.64rem] font-semibold uppercase text-white/62">
            operación conectada
          </span>
        </div>

        <div className="relative grid gap-4 p-4 sm:p-5">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["Entrada", "Datos dispersos"],
              ["Proceso", "Sistema"],
              ["Salida", "Decisiones claras"],
            ].map(([label, value], index) => (
              <div
                key={label}
                className={cn(
                  "glow-on-hover rounded-xl border border-white/10 bg-white/[0.075] p-4",
                  index === 1 && "bg-[color:var(--blue-600)]/20",
                )}
              >
                <p className="text-[0.65rem] font-semibold uppercase text-white/46">
                  {label}
                </p>
                <p className="mt-2 font-display text-lg font-semibold text-white">
                  {value}
                </p>
                <div className="mt-4 flex items-center gap-1.5">
                  {Array.from({ length: 4 }).map((_, dotIndex) => (
                    <motion.span
                      key={dotIndex}
                      className={cn(
                        "h-1.5 rounded-full",
                        dotIndex <= index
                          ? "w-8 bg-[color:var(--cyan-400)]"
                          : "w-3 bg-white/18",
                      )}
                      animate={
                        reduceMotion || dotIndex > index
                          ? undefined
                          : { opacity: [0.45, 1, 0.45] }
                      }
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        delay: dotIndex * 0.16,
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-xl border border-white/10 bg-[color:var(--navy-950)]/42 p-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-[color:var(--cyan-400)]/12 text-[color:var(--cyan-300)]">
                  <Database className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase text-white/46">
                    Núcleo
                  </p>
                  <p className="font-display text-xl font-semibold text-white">
                    Orquestación
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {statusItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2.5"
                    initial={reduceMotion ? undefined : { opacity: 0, x: -12 }}
                    whileInView={
                      reduceMotion ? undefined : { opacity: 1, x: 0 }
                    }
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + index * 0.12 }}
                  >
                    <span className="node-pulse grid h-7 w-7 place-items-center rounded-md bg-[color:var(--cyan-400)]/14 text-[color:var(--cyan-300)]">
                      <item.icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-medium text-white/78">
                      {item.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/[0.055] p-4">
              <svg
                viewBox="0 0 440 280"
                className="h-full min-h-[260px] w-full"
              >
                <defs>
                  <linearGradient id="hero-flow" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--cyan-400)" />
                    <stop offset="100%" stopColor="var(--blue-500)" />
                  </linearGradient>
                </defs>
                <path
                  d="M54 82 C128 18 178 134 232 82 C288 28 334 62 388 112"
                  stroke="rgba(255,255,255,.16)"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M54 194 C128 250 178 136 232 194 C288 250 334 214 388 166"
                  stroke="rgba(255,255,255,.13)"
                  strokeWidth="1.5"
                  fill="none"
                />
                <motion.path
                  d="M54 82 C128 18 178 134 232 82 C288 28 334 62 388 112"
                  stroke="url(#hero-flow)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                  initial={reduceMotion ? undefined : { pathLength: 0 }}
                  animate={reduceMotion ? undefined : { pathLength: 1 }}
                  transition={{
                    duration: 1.1,
                    ease: "easeOut",
                    delay: 0.35,
                  }}
                />
                <motion.path
                  d="M54 194 C128 250 178 136 232 194 C288 250 334 214 388 166"
                  stroke="url(#hero-flow)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={reduceMotion ? undefined : { pathLength: 0 }}
                  animate={reduceMotion ? undefined : { pathLength: 1 }}
                  transition={{
                    duration: 1.1,
                    ease: "easeOut",
                    delay: 0.62,
                  }}
                />
                {!reduceMotion ? (
                  <>
                    <circle cx="54" cy="82" r="5" fill="var(--cyan-400)">
                      <animate
                        attributeName="cx"
                        values="54;138;232;318;388"
                        dur="3.4s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="cy"
                        values="82;56;82;68;112"
                        dur="3.4s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0;1;1;1;0"
                        dur="3.4s"
                        repeatCount="indefinite"
                      />
                    </circle>
                    <circle cx="388" cy="166" r="4" fill="var(--blue-400)">
                      <animate
                        attributeName="cx"
                        values="388;302;232;138;54"
                        dur="3.9s"
                        begin=".5s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="cy"
                        values="166;214;194;220;194"
                        dur="3.9s"
                        begin=".5s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0;1;1;1;0"
                        dur="3.9s"
                        begin=".5s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  </>
                ) : null}

                {[
                  { x: 54, y: 82, label: "Datos" },
                  { x: 232, y: 82, label: "Sistema" },
                  { x: 388, y: 112, label: "Control" },
                  { x: 54, y: 194, label: "Proceso" },
                  { x: 232, y: 194, label: "Reglas" },
                  { x: 388, y: 166, label: "Decisión" },
                ].map((node) => (
                  <g key={node.label}>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="22"
                      fill="rgba(255,255,255,.08)"
                      stroke="url(#hero-flow)"
                      strokeWidth="1.4"
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="5.5"
                      fill="var(--cyan-400)"
                    />
                    <text
                      x={node.x}
                      y={node.y + 40}
                      textAnchor="middle"
                      fill="rgba(255,255,255,.68)"
                      fontFamily="var(--font-sans)"
                      fontSize="11"
                      fontWeight="600"
                    >
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
