"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ConnectTheDots } from "@/components/connect-the-dots";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { hero, contact } = site;
  const reduceMotion = useReducedMotion();
  const [showScrollHint, setShowScrollHint] = useState(true);

  useEffect(() => {
    const hide = () => setShowScrollHint(false);
    const onScroll = () => {
      if (window.scrollY > 24) hide();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", hide, { passive: true, once: true });
    window.addEventListener("touchmove", hide, { passive: true, once: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", hide);
      window.removeEventListener("touchmove", hide);
    };
  }, []);

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="snap-section hero-field grain relative flex flex-col overflow-hidden text-mist"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -right-[8%] top-[8%] hidden select-none font-display text-[min(42vw,28rem)] leading-none text-mist/[0.03] lg:block">
          A
        </div>
        <div className="absolute inset-y-0 right-0 w-[38%] bg-gradient-to-l from-paper/55 via-paper/15 to-transparent max-md:hidden" />
        <div className="absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-paper/40 via-paper/10 to-transparent md:hidden" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col">
        <header className="flex items-start justify-between gap-6 px-6 pt-8 sm:px-10 lg:px-14">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="font-display text-[1.35rem] tracking-tight text-mist sm:text-[1.5rem]"
          >
            {hero.brand}
          </motion.p>
          <motion.span
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="border-r-2 border-signal-bright pr-4 text-right font-display text-[1.2rem] italic leading-[1.35] text-mist sm:text-[1.35rem] lg:text-[1.45rem]"
          >
            {hero.roleLabel.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </motion.span>
        </header>

        <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 content-start items-start gap-10 px-6 pb-20 pt-16 sm:px-10 lg:grid-cols-12 lg:gap-8 lg:px-14 lg:pb-24 lg:pt-10">
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease }}
              className="font-display max-w-3xl text-[clamp(2.5rem,5.5vw,4.6rem)] leading-[1.08] text-mist"
            >
              {hero.tagline}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease }}
              className="mt-8"
            >
              <ConnectTheDots />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="lg:col-span-4 lg:col-start-9 lg:pt-2"
          >
            <div>
              <p className="font-display text-[1.05rem] italic text-signal-bright">
                {hero.aside.label}
              </p>
              <p className="mt-4 text-[1.15rem] font-medium leading-snug tracking-tight text-mist">
                @ <span className="font-semibold">Moody&apos;s</span>
                {hero.aside.bodyAfterBrand}
              </p>
              <p className="mt-5 text-[0.85rem] text-mist/60">{hero.aside.note}</p>
            </div>

            <div className="mt-8 flex flex-col items-stretch gap-2.5">
              {hero.ctas.map((cta) => {
                const isPrimary = cta.variant === "primary";
                const isDownload = "download" in cta && cta.download;
                return (
                  <a
                    key={cta.label}
                    href={isDownload ? contact.resumeHref : cta.href}
                    {...(isDownload
                      ? { download: true, target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={
                      isPrimary
                        ? "group inline-flex items-center justify-between gap-3 bg-signal px-4 py-2.5 text-[0.82rem] font-semibold tracking-wide text-paper transition-colors hover:bg-signal-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mist"
                        : "group inline-flex items-center justify-between gap-3 border border-mist/25 px-4 py-2.5 text-[0.82rem] font-medium tracking-wide text-mist/85 transition-colors hover:border-mist/45 hover:text-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mist"
                    }
                  >
                    {cta.label}
                    <span
                      aria-hidden
                      className="text-[0.75rem] opacity-70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                    >
                      →
                    </span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#experience"
        aria-label="Scroll to continue"
        initial={{ opacity: 0 }}
        animate={{ opacity: showScrollHint ? 1 : 0 }}
        transition={{ duration: 0.45, delay: showScrollHint ? 0.9 : 0, ease }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-mist/45 transition-colors hover:text-mist/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mist"
        style={{ pointerEvents: showScrollHint ? "auto" : "none" }}
        tabIndex={showScrollHint ? 0 : -1}
      >
        <span className="text-[0.7rem] font-medium uppercase tracking-[0.18em]">
          Scroll
        </span>
        <motion.span
          aria-hidden
          animate={
            reduceMotion || !showScrollHint ? { y: 0 } : { y: [0, 5, 0] }
          }
          transition={
            reduceMotion || !showScrollHint
              ? { duration: 0 }
              : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
          }
          className="text-[0.85rem] leading-none"
        >
          ↓
        </motion.span>
      </motion.a>
    </section>
  );
}
