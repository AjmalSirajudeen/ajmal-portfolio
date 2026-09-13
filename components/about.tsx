"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function About() {
  const { about } = site;
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="snap-section grain relative flex flex-col justify-center overflow-hidden bg-paper text-ink"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 45% at 100% 0%, rgba(0, 40, 161, 0.07), transparent 55%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 gap-14 px-6 py-20 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-14 lg:py-24">
        <div className="lg:col-span-5">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, ease }}
            className="font-display text-[1.05rem] italic text-signal"
          >
            {about.eyebrow}
          </motion.p>

          <motion.h2
            id="about-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.05, ease }}
            className="font-display mt-5 text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.12] text-ink"
          >
            {about.headline}
          </motion.h2>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
            className="mt-7 max-w-md text-[1.05rem] leading-relaxed text-ink/70"
          >
            {about.body}
          </motion.p>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.14, ease }}
          className="lg:col-span-7"
        >
          <p className="font-display text-[1.05rem] italic text-signal">
            {about.thinkingLabel}
          </p>

          <ol className="mt-8 space-y-0 border-t border-ink/10">
            {about.principles.map((principle, index) => (
              <li
                key={principle.title}
                className="grid grid-cols-[auto_1fr] gap-5 border-b border-ink/10 py-5 sm:gap-8"
              >
                <span className="font-display text-[1.25rem] text-signal">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-display text-[1.25rem] leading-snug text-ink">
                    {principle.title}
                  </p>
                  <p className="mt-1.5 max-w-xl text-[0.95rem] leading-relaxed text-ink/65">
                    {principle.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
