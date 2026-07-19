"use client";

import { motion } from "framer-motion";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { hero } = site;

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="snap-section hero-field grain relative flex flex-col overflow-hidden text-mist"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -right-[8%] top-[8%] hidden select-none font-display text-[min(42vw,28rem)] leading-none text-mist/[0.04] lg:block">
          A
        </div>
        <div className="absolute inset-y-0 right-0 w-[48%] bg-gradient-to-l from-paper via-paper/70 to-transparent max-md:hidden" />
        <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-paper via-paper/85 to-transparent md:hidden" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col">
        <header className="flex items-baseline justify-between px-6 pt-8 sm:px-10 lg:px-14">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="text-[0.95rem] font-semibold tracking-tight text-mist"
          >
            {hero.brand}
          </motion.p>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="max-w-[14rem] text-right font-display text-[0.9rem] italic leading-snug text-fog sm:max-w-none"
          >
            {hero.roleLabel}
          </motion.span>
        </header>

        <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-end gap-12 px-6 pb-16 pt-20 sm:px-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:px-14 lg:pb-24 lg:pt-12">
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease }}
              className="font-display max-w-3xl text-[clamp(2.5rem,5.5vw,4.6rem)] leading-[1.08] text-mist"
            >
              {hero.headlineLead}{" "}
              <em className="text-mist-deep">{hero.headlineAccent}</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease }}
              className="mt-8 max-w-lg text-[1.08rem] leading-relaxed text-fog"
            >
              {hero.subheadline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.35, ease }}
              className="mt-7 text-[0.85rem] tracking-wide text-mist-deep"
            >
              {hero.focus.join("  ·  ")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.48, ease }}
              className="mt-10"
            >
              <a
                href={hero.cta.href}
                className="group inline-flex items-center gap-3 bg-signal px-6 py-3.5 text-[0.9rem] font-semibold text-paper transition-colors hover:bg-signal-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mist"
              >
                {hero.cta.label}
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="text-ink lg:col-span-4 lg:col-start-9 lg:mb-4"
          >
            <div className="border-t border-signal pt-6">
              <p className="font-display text-[1.05rem] italic text-signal">
                {hero.aside.label}
              </p>
              <p className="mt-4 text-[1.15rem] font-medium leading-snug tracking-tight text-ink">
                {hero.aside.body}
              </p>
              <p className="mt-5 text-[0.85rem] text-ink/50">{hero.aside.note}</p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
