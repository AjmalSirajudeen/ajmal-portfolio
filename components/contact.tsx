"use client";

import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Contact() {
  const { contact, contactSection, location, fullName } = site;
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="snap-section grain relative flex flex-col justify-center overflow-hidden bg-paper text-ink"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 45% at 10% 80%, rgba(0, 40, 161, 0.08), transparent 55%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease }}
          className="font-display text-[1.05rem] italic text-signal"
        >
          {contactSection.eyebrow}
        </motion.p>

        <motion.h2
          id="contact-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease }}
          className="font-display mt-4 max-w-2xl text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.1] text-ink"
        >
          {contactSection.headline}
        </motion.h2>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.08, ease }}
          className="mt-6 max-w-xl text-[1.08rem] leading-relaxed text-ink/65"
        >
          {contactSection.body}
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.12, ease }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 bg-signal px-6 py-3.5 text-[0.9rem] font-semibold text-paper transition-colors hover:bg-signal-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
          >
            {contactSection.ctaEmail}
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-ink/20 px-6 py-3.5 text-[0.9rem] font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
          >
            {contactSection.ctaLinkedIn}
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-ink/20 px-6 py-3.5 text-[0.9rem] font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
          >
            {contactSection.ctaGitHub}
          </a>
          <a
            href={contact.resumeHref}
            download
            className="inline-flex items-center gap-2 border border-ink/20 px-6 py-3.5 text-[0.9rem] font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
          >
            {contact.resumeLabel}
          </a>
        </motion.div>

        <motion.dl
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.18, ease }}
          className="mt-12 grid gap-6 border-t border-ink/10 pt-8 text-sm sm:grid-cols-2 lg:grid-cols-4"
        >
          <div>
            <dt className="text-ink/45">Email</dt>
            <dd className="mt-1">
              <a
                href={`mailto:${contact.email}`}
                className="text-ink underline-offset-4 hover:underline"
              >
                {contact.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-ink/45">GitHub</dt>
            <dd className="mt-1">
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline-offset-4 hover:underline"
              >
                @AjmalSirajudeen
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-ink/45">Location</dt>
            <dd className="mt-1 text-ink">{location}</dd>
          </div>
          <div>
            <dt className="text-ink/45">Name</dt>
            <dd className="mt-1 text-ink">{fullName}</dd>
          </div>
        </motion.dl>
      </div>

      <footer className="relative z-10 border-t border-ink/10 px-6 py-5 text-[0.75rem] text-ink/45 sm:px-10 lg:px-14">
        <p>
          © {new Date().getFullYear()} {fullName}
        </p>
      </footer>
    </section>
  );
}
