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

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease }}
          className="font-display text-[1.05rem] italic text-signal"
        >
          {about.eyebrow}
        </motion.p>

        <div className="mt-5 max-w-3xl">
          <motion.h2
            id="about-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.05, ease }}
            className="font-display text-[clamp(2.1rem,4.2vw,3.4rem)] leading-[1.12] text-ink"
          >
            {about.headline}
          </motion.h2>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
            className="mt-8 max-w-xl text-[1.08rem] leading-relaxed text-ink/70"
          >
            {about.body}
          </motion.p>
        </div>

        <motion.ul
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.18, ease }}
          className="mt-16 grid gap-12 border-t border-ink/10 pt-12 sm:mt-20 sm:grid-cols-3 sm:gap-10"
        >
          {about.pillars.map((pillar) => (
            <li key={pillar.title}>
              <p className="font-display text-[1.35rem] text-ink">{pillar.title}</p>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink/65">
                {pillar.body}
              </p>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
