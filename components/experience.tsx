"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Experience() {
  const { experience } = site;
  const reduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(experience.roles[0]?.id ?? null);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="snap-section grain relative flex flex-col justify-center overflow-hidden bg-paper text-ink"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 45% at 0% 30%, rgba(0, 40, 161, 0.07), transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease }}
          className="font-display text-[1.05rem] italic text-signal"
        >
          {experience.eyebrow}
        </motion.p>

        <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <motion.h2
              id="experience-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease }}
              className="font-display max-w-md text-[clamp(2rem,4vw,3.2rem)] leading-[1.12] text-ink"
            >
              {experience.headline}
            </motion.h2>
          </div>

          <motion.ol
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease }}
            className="relative border-l border-ink/15 pl-6 sm:pl-8"
          >
            {experience.roles.map((role) => {
              const isOpen = openId === role.id;
              const period = [role.start, role.end].filter(Boolean).join(" – ");

              return (
                <li key={role.id} className="relative pb-8 last:pb-0">
                  <span
                    className="absolute -left-[1.55rem] top-5 h-2.5 w-2.5 rounded-full bg-signal sm:-left-[2.05rem]"
                    aria-hidden
                  />
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : role.id)}
                    className="group w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
                    aria-expanded={isOpen}
                  >
                    <div className="flex gap-3.5">
                      <div className="relative mt-0.5 h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-mist/50 p-1.5 ring-1 ring-ink/10">
                        <Image
                          src={role.logo}
                          alt=""
                          width={44}
                          height={44}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <p className="text-[0.8rem] font-medium tracking-wide text-ink/45">
                            {period}
                          </p>
                          <span className="text-[0.75rem] text-ink/40 transition-colors group-hover:text-ink/70">
                            {isOpen ? "Collapse" : "Details"}
                          </span>
                        </div>
                        <p className="mt-1 font-display text-[1.35rem] leading-snug text-ink">
                          {role.org}
                        </p>
                        <p className="mt-1 text-[0.95rem] text-ink/65">{role.title}</p>
                        <p className="mt-0.5 text-[0.8rem] text-ink/45">{role.location}</p>
                      </div>
                    </div>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="mt-4 max-w-xl pl-[3.65rem] text-[0.98rem] leading-relaxed text-ink/65">
                        {role.summary}
                      </p>
                      {role.highlights.length > 0 && (
                        <ul className="mt-4 space-y-2 pl-[3.65rem] text-[0.92rem] text-ink/70">
                          {role.highlights.map((item) => (
                            <li key={item} className="flex gap-3">
                              <span className="mt-2 h-px w-3 shrink-0 bg-signal" aria-hidden />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {"writingHref" in role && role.writingHref && (
                        <p className="mt-3 pl-[3.65rem]">
                          <a
                            href={role.writingHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[0.88rem] font-semibold text-signal underline underline-offset-4 decoration-signal/35 transition-colors hover:text-signal-bright hover:decoration-signal-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
                          >
                            {role.writingLabel}
                          </a>
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
