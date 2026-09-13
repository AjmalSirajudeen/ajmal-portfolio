"use client";

import { motion, useReducedMotion } from "framer-motion";
import { StatValue } from "@/components/stat-value";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Profile() {
  const { profile } = site;
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="profile"
      aria-labelledby="profile-heading"
      className="snap-section grain relative flex flex-col justify-center overflow-hidden bg-ink text-mist"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 40% at 100% 20%, rgba(0, 40, 161, 0.22), transparent 55%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center px-6 py-14 sm:px-10 lg:px-14 lg:py-16">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, ease }}
              className="font-display text-[1.05rem] italic text-signal-bright"
            >
              {profile.eyebrow}
            </motion.p>
            <motion.h2
              id="profile-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, ease }}
              className="font-display mt-3 max-w-2xl text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.15] text-mist"
            >
              {profile.headline}
            </motion.h2>
          </div>

          <ul className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-3 sm:gap-x-10 lg:col-span-5 lg:grid-cols-1 xl:grid-cols-3 xl:gap-x-8">
            {profile.stats.map((stat) => (
              <li key={stat.label} className="min-w-0 text-signal-bright">
                <StatValue
                  value={stat.value}
                  className="text-[1.85rem] sm:text-[2rem]"
                />
                <p className="mt-2 text-[0.72rem] leading-snug text-fog">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.08, ease }}
          className="mt-12 grid gap-10 border-t border-mist/15 pt-10 lg:mt-14 lg:grid-cols-2 lg:gap-16 lg:pt-12"
        >
          <DomainColumn label={profile.technicalLabel} items={profile.technical} />
          <DomainColumn label={profile.peopleLabel} items={profile.people} />
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.1, ease }}
          className="mt-10 border-t border-mist/15 pt-8 lg:mt-12"
        >
          <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-signal-bright uppercase">
            Working stack
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:gap-2.5">
            {profile.toolkitGroups.map((group) => (
              <div
                key={group.label}
                className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-5"
              >
                <p className="w-44 shrink-0 text-[0.78rem] font-medium text-fog">
                  {group.label}
                </p>
                <p className="text-[0.84rem] leading-relaxed text-mist/75">
                  {group.items.join("  ·  ")}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DomainColumn({
  label,
  items,
}: {
  label: string;
  items: readonly { title: string; body: string }[];
}) {
  return (
    <div>
      <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-signal-bright uppercase">
        {label}
      </p>
      <ul className="mt-5 space-y-0">
        {items.map((item) => (
          <li
            key={item.title}
            className="border-b border-mist/12 py-3.5 first:pt-0 last:border-b-0 last:pb-0"
          >
            <p className="font-display text-[1.2rem] leading-snug text-mist">
              {item.title}
            </p>
            <p className="mt-1 max-w-md text-[0.88rem] leading-relaxed text-fog">
              {item.body}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
