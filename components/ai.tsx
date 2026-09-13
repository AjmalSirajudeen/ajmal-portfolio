"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: "bolt" | "clean" | "shield";
  className?: string;
}) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "bolt") {
    return (
      <svg {...common}>
        <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
      </svg>
    );
  }
  if (name === "clean") {
    return (
      <svg {...common}>
        <path d="M4 7h16" />
        <path d="M7 7v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V7" />
        <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M12 3 4 6v6c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V6l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function AI() {
  const { ai } = site;
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="ai"
      aria-labelledby="ai-heading"
      className="snap-section grain relative flex flex-col justify-center overflow-hidden bg-ink text-mist"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(ellipse 50% 45% at 85% 20%, rgba(0, 40, 161, 0.35), transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease }}
          className="font-display text-[1.05rem] italic text-signal-bright"
        >
          {ai.eyebrow}
        </motion.p>

        <div className="mt-4 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
          <div>
            <motion.h2
              id="ai-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease }}
              className="font-display max-w-xl text-[clamp(2rem,4vw,3.2rem)] leading-[1.12] text-mist"
            >
              {ai.headline}
            </motion.h2>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.08, ease }}
              className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-fog"
            >
              {ai.body}
            </motion.p>
          </div>

          <motion.ol
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
            className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2"
          >
            {ai.loop.map((step, i) => (
              <li
                key={step.label}
                className="border border-mist/15 bg-ink-elevated/80 p-4"
              >
                <p className="font-display text-[1.05rem] text-signal-bright">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 font-medium text-mist">{step.label}</p>
                <p className="mt-1 text-[0.85rem] text-fog">{step.detail}</p>
              </li>
            ))}
          </motion.ol>
        </div>

        <motion.ul
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="mt-14 grid gap-4 sm:grid-cols-3"
        >
          {ai.principles.map((principle) => (
            <li
              key={principle.title}
              className="border border-mist/12 bg-ink-elevated/60 p-5"
            >
              <span className="flex h-9 w-9 items-center justify-center bg-signal text-paper">
                <Icon name={principle.icon} className="h-4 w-4" />
              </span>
              <p className="mt-4 font-display text-[1.25rem] text-mist">
                {principle.title}
              </p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-fog">
                {principle.body}
              </p>
            </li>
          ))}
        </motion.ul>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.12, ease }}
          className="mt-10 grid gap-8 border-t border-mist/12 pt-10 lg:grid-cols-[0.9fr_1.1fr]"
        >
          <div>
            <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-signal-bright uppercase">
              {ai.workflow.title}
            </p>
            <ul className="mt-4 space-y-3">
              {ai.workflow.items.map((item) => (
                <li key={item} className="flex gap-3 text-[0.98rem] text-mist-deep">
                  <span className="mt-2 h-px w-3 shrink-0 bg-signal-bright" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-dashed border-mist/20 bg-ink-elevated/40 p-6">
            <p className="font-display text-[1.2rem] text-mist">AI product case</p>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-fog">{ai.note}</p>
            <div className="mt-6 grid grid-cols-3 gap-2 opacity-50" aria-hidden>
              <div className="h-16 border border-mist/15 bg-ink" />
              <div className="h-16 border border-mist/15 bg-ink" />
              <div className="h-16 border border-mist/15 bg-ink" />
            </div>
            <p className="mt-3 text-[0.75rem] text-fog/70">Placeholder for architecture / screens</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
