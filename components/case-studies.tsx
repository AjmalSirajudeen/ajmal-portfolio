"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

type CaseItem = (typeof site.caseStudies.items)[number];
type PanelId = "challenge" | "approach" | "architecture" | "outcomes";

const panels: { id: PanelId; label: string }[] = [
  { id: "challenge", label: "Challenge" },
  { id: "approach", label: "Approach" },
  { id: "architecture", label: "Architecture" },
  { id: "outcomes", label: "Outcomes" },
];

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name:
    | "layers"
    | "clock"
    | "chart"
    | "scale"
    | "search"
    | "users"
    | "flow"
    | "spark"
    | "platform"
    | "api"
    | "cloud"
    | "bolt"
    | "shield";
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

  switch (name) {
    case "layers":
      return (
        <svg {...common}>
          <path d="M12 2 2 7l10 5 10-5-10-5Z" />
          <path d="m2 17 10 5 10-5" />
          <path d="m2 12 10 5 10-5" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <path d="M4 19h16" />
          <path d="M7 16V9" />
          <path d="M12 16V5" />
          <path d="M17 16v-6" />
        </svg>
      );
    case "scale":
      return (
        <svg {...common}>
          <path d="M12 3v18" />
          <path d="M5 8h14" />
          <path d="M7 8 4 14h6L7 8Z" />
          <path d="m17 8 3 6h-6l3-6Z" />
        </svg>
      );
    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="6" />
          <path d="m16 16 4 4" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="3" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a3 3 0 0 1 0 5.74" />
        </svg>
      );
    case "flow":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="6" height="6" rx="1" />
          <rect x="15" y="14" width="6" height="6" rx="1" />
          <path d="M9 7h4a2 2 0 0 1 2 2v5" />
        </svg>
      );
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3v4" />
          <path d="M12 17v4" />
          <path d="m5 5 2.5 2.5" />
          <path d="m16.5 16.5L19 19" />
          <path d="M3 12h4" />
          <path d="M17 12h4" />
          <path d="m5 19 2.5-2.5" />
          <path d="m16.5 7.5L19 5" />
        </svg>
      );
    case "platform":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="6" rx="1" />
          <rect x="3" y="14" width="18" height="6" rx="1" />
          <path d="M7 10v4" />
          <path d="M12 10v4" />
          <path d="M17 10v4" />
        </svg>
      );
    case "api":
      return (
        <svg {...common}>
          <path d="M8 8H4v8h4" />
          <path d="M16 8h4v8h-4" />
          <path d="M10 12h4" />
          <circle cx="9" cy="12" r="1" fill="currentColor" stroke="none" />
          <circle cx="15" cy="12" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...common}>
          <path d="M7 18h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 7.2 8.3 4 4 0 0 0 7 18Z" />
        </svg>
      );
    case "bolt":
      return (
        <svg {...common}>
          <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3 4 6v6c0 5 3.4 8.4 8 9.5 4.6-1.1 8-4.5 8-9.5V6l-8-3Z" />
        </svg>
      );
  }
}

function SectionLabel({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <p className="flex items-center gap-2 text-[0.7rem] font-semibold tracking-[0.14em] text-signal-bright uppercase">
      <span className="text-signal-bright">{icon}</span>
      {children}
    </p>
  );
}

const areaIcon = {
  layers: "layers",
  clock: "clock",
  chart: "chart",
  scale: "scale",
  bolt: "bolt",
  platform: "platform",
  flow: "flow",
  search: "search",
  api: "api",
  shield: "shield",
  users: "users",
} as const;

function ArchitectureBefore({
  label,
  badge,
  caption,
  source,
  layout,
  nodes,
  nodeCaption,
  friction,
  outcome,
}: {
  label: string;
  badge: string;
  caption: string;
  source: string;
  layout: "silos" | "chain";
  nodes: readonly string[];
  nodeCaption: string;
  friction: string;
  outcome: string;
}) {
  return (
    <div className="border border-dashed border-mist/25 bg-[repeating-linear-gradient(-45deg,transparent,transparent_8px,rgba(232,236,244,0.03)_8px,rgba(232,236,244,0.03)_16px)] p-5">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-mist/40 uppercase">
          {label}
        </p>
        <span className="border border-mist/15 px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide text-mist/40 uppercase">
          {badge}
        </span>
      </div>
      <p className="mt-2 text-[0.88rem] leading-relaxed text-fog">{caption}</p>

      <div className="mt-5 border border-dashed border-mist/20 bg-mist/5 px-3 py-2.5 text-center">
        <p className="text-[0.8rem] font-medium text-fog">{source}</p>
      </div>

      <div className="my-3 flex items-center justify-center gap-2 text-mist/25" aria-hidden>
        <span className="h-px w-6 border-t border-dashed border-mist/25" />
        <span className="text-[0.7rem]">{layout === "chain" ? "↓" : "✕"}</span>
        <span className="h-px w-6 border-t border-dashed border-mist/25" />
      </div>

      {layout === "silos" ? (
        <div className="grid grid-cols-2 gap-2">
          {nodes.map((node, i) => (
            <div
              key={node}
              className={`border border-dashed border-mist/20 bg-ink-elevated px-2.5 py-3 text-center ${
                i % 2 === 1 ? "translate-y-2" : ""
              }`}
            >
              <p className="text-[0.78rem] font-medium text-mist/60">{node}</p>
              <p className="mt-1 text-[0.65rem] text-mist/35">{nodeCaption}</p>
            </div>
          ))}
        </div>
      ) : (
        <ol className="space-y-2">
          {nodes.map((node) => (
            <li
              key={node}
              className="border border-dashed border-mist/20 bg-ink-elevated px-2.5 py-2.5 text-center"
            >
              <p className="text-[0.78rem] font-medium text-mist/60">{node}</p>
              <p className="mt-1 text-[0.65rem] text-mist/35">{nodeCaption}</p>
            </li>
          ))}
        </ol>
      )}

      <div className="my-3 flex items-center justify-center gap-2 text-mist/25" aria-hidden>
        <span className="h-px w-6 border-t border-dashed border-mist/25" />
        <span className="text-[0.7rem]">{layout === "chain" ? "↓" : "✕"}</span>
        <span className="h-px w-6 border-t border-dashed border-mist/25" />
      </div>

      <div className="border border-dashed border-mist/25 bg-mist/5 px-3 py-2.5 text-center">
        <p className="text-[0.78rem] font-medium text-fog">{friction}</p>
      </div>

      <div className="mt-3 border border-mist/12 bg-mist/5 px-3 py-2.5 text-center">
        <p className="text-[0.78rem] text-fog">{outcome}</p>
      </div>
    </div>
  );
}

function ArchitectureAfter({
  label,
  badge,
  caption,
  steps,
}: {
  label: string;
  badge: string;
  caption: string;
  steps: readonly { label: string; detail: string }[];
}) {
  return (
    <div className="border border-signal/35 bg-gradient-to-b from-signal/[0.12] to-ink-elevated/60 p-5 shadow-[inset_3px_0_0_0_var(--signal)]">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-signal-bright uppercase">
          {label}
        </p>
        <span className="bg-signal px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide text-paper uppercase">
          {badge}
        </span>
      </div>
      <p className="mt-2 text-[0.88rem] leading-relaxed text-fog">{caption}</p>

      <ol className="relative mt-5 space-y-0 pl-2">
        <span
          className="absolute top-3 bottom-3 left-[1.15rem] w-px bg-signal/35"
          aria-hidden
        />
        {steps.map((step, i) => (
          <li key={step.label} className="relative pb-4 last:pb-0">
            <div className="relative flex gap-3">
              <span className="relative z-10 mt-1 flex h-6 w-6 shrink-0 items-center justify-center bg-signal font-display text-[0.7rem] text-paper">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1 border border-signal/25 bg-ink-elevated px-3.5 py-3">
                <p className="font-medium text-mist">{step.label}</p>
                <p className="mt-0.5 text-[0.8rem] leading-snug text-fog">
                  {step.detail}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function CaseStudyCard({ item }: { item: CaseItem }) {
  const [isOpen, setIsOpen] = useState(false);
  const [panel, setPanel] = useState<PanelId>("challenge");

  return (
    <article className="border border-mist/12 border-l-[3px] border-l-signal bg-ink-elevated/60">
      <button
        type="button"
        onClick={() => {
          setIsOpen((open) => !open);
          setPanel("challenge");
        }}
        className="flex w-full items-start justify-between gap-6 px-6 py-6 text-left sm:px-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal-bright"
        aria-expanded={isOpen}
      >
        <div className="flex min-w-0 max-w-3xl gap-4 sm:gap-5">
          <div className="relative mt-0.5 h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-mist/10 p-2 ring-1 ring-mist/10 sm:h-14 sm:w-14">
            <Image
              src={item.logo}
              alt={item.logoAlt}
              width={56}
              height={56}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="text-[0.75rem] font-semibold tracking-[0.14em] text-signal-bright uppercase">
              {item.kicker}
            </p>
            <h3 className="font-display mt-2 text-[clamp(1.45rem,2.8vw,2.1rem)] leading-snug text-mist">
              {item.title}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <li
                  key={tag.label}
                  className="inline-flex items-center gap-1.5 bg-signal/8 px-2.5 py-1 text-[0.72rem] font-semibold tracking-wide text-signal-bright"
                >
                  <Icon name={tag.icon} className="h-3.5 w-3.5" />
                  {tag.label}
                </li>
              ))}
            </ul>
            <p className="mt-3 font-display text-[1.1rem] italic leading-snug text-fog">
              {item.hook}
            </p>
          </div>
        </div>
        <span className="mt-1 shrink-0 text-[0.8rem] font-medium text-signal-bright">
          {isOpen ? "Close" : "Open case study"}
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-mist/12 px-6 py-7 sm:px-8">
            <p className="max-w-3xl text-[0.98rem] leading-relaxed text-fog">
              {item.summary}
            </p>
            <p className="mt-3 text-[0.8rem] text-mist/50">{item.role}</p>

            <div
              role="tablist"
              aria-label="Case study sections"
              className="mt-7 flex flex-wrap gap-2 border-b border-mist/12 pb-3"
            >
              {panels.map((p) => {
                const active = panel === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPanel(p.id)}
                    className={`px-3 py-1.5 text-[0.8rem] font-semibold tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-bright ${
                      active
                        ? "bg-signal text-paper"
                        : "bg-mist/5 text-fog hover:bg-mist/10 hover:text-mist"
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            <div role="tabpanel" className="mt-7 min-h-[12rem]">
              {panel === "challenge" && (
                <div>
                  <SectionLabel icon={<Icon name="search" className="h-4 w-4" />}>
                    The challenge
                  </SectionLabel>
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {item.questions.map((q) => (
                      <li
                        key={q}
                        className="flex gap-3 border border-mist/12 bg-mist/5 px-3 py-2.5 text-[0.9rem] leading-snug text-mist/75"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                        {q}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 max-w-3xl text-[0.98rem] leading-relaxed text-fog">
                    {item.challenge}
                  </p>
                </div>
              )}

              {panel === "approach" && (
                <div className="space-y-6">
                  <SectionLabel icon={<Icon name="users" className="h-4 w-4" />}>
                    Approach
                  </SectionLabel>
                  <ul className="max-w-3xl space-y-5">
                    {item.approachSteps.map((step) => (
                      <li key={step.title}>
                        <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-signal-bright uppercase">
                          {step.title}
                        </p>
                        <p className="mt-1.5 text-[0.95rem] leading-relaxed text-fog">
                          {step.body}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {panel === "architecture" && (
                <div>
                  <SectionLabel icon={<Icon name="flow" className="h-4 w-4" />}>
                    Solution architecture
                  </SectionLabel>
                  <p className="mt-3 max-w-3xl text-[0.98rem] leading-relaxed text-fog">
                    {item.evolution}
                  </p>

                  <div className="mt-8 grid gap-6 lg:grid-cols-2">
                    <ArchitectureBefore
                      label={item.architectureBefore.label}
                      badge={item.architectureBefore.badge}
                      caption={item.architectureBefore.caption}
                      source={item.architectureBefore.source}
                      layout={item.architectureBefore.layout}
                      nodes={item.architectureBefore.nodes}
                      nodeCaption={item.architectureBefore.nodeCaption}
                      friction={item.architectureBefore.friction}
                      outcome={item.architectureBefore.outcome}
                    />
                    <ArchitectureAfter
                      label={item.architectureAfter.label}
                      badge={item.architectureAfter.badge}
                      caption={item.architectureAfter.caption}
                      steps={item.architectureAfter.steps}
                    />
                  </div>

                  <div className="mt-8">
                    <SectionLabel icon={<Icon name="layers" className="h-4 w-4" />}>
                      {item.productAreasHeading}
                    </SectionLabel>
                    <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                      {item.productAreas.map((area) => (
                        <li
                          key={area.title}
                          className="flex gap-3 border border-mist/12 bg-ink-elevated/60 p-4"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-signal text-paper">
                            <Icon
                              name={areaIcon[area.icon]}
                              className="h-4 w-4"
                            />
                          </span>
                          <div>
                            <p className="font-medium text-mist">{area.title}</p>
                            <p className="mt-1 text-[0.92rem] leading-relaxed text-fog">
                              {area.body}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {panel === "outcomes" && (
                <div className="space-y-8">
                  <div>
                    <SectionLabel icon={<Icon name="spark" className="h-4 w-4" />}>
                      What changed
                    </SectionLabel>
                    <div className="mt-5 grid gap-6 sm:grid-cols-2">
                      <div>
                        <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-fog uppercase">
                          Before
                        </p>
                        <ul className="mt-3 space-y-2">
                          {item.outcomesBefore.map((point) => (
                            <li
                              key={point}
                              className="flex gap-2 text-[0.95rem] leading-snug text-fog"
                            >
                              <span
                                className="mt-2 h-px w-2.5 shrink-0 bg-mist/40"
                                aria-hidden
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-signal-bright uppercase">
                          After
                        </p>
                        <ul className="mt-3 space-y-2">
                          {item.outcomesAfter.map((point) => (
                            <li
                              key={point}
                              className="flex gap-2 text-[0.95rem] leading-snug text-mist/80"
                            >
                              <span
                                className="mt-2 h-px w-2.5 shrink-0 bg-signal"
                                aria-hidden
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <p className="mt-6 max-w-3xl text-[0.98rem] leading-relaxed text-mist/80">
                      {item.outcomesClosing}
                    </p>
                  </div>
                  <div>
                    <SectionLabel icon={<Icon name="spark" className="h-4 w-4" />}>
                      What I learned
                    </SectionLabel>
                    <ul className="mt-3 max-w-2xl space-y-3">
                      {item.lessons.map((lesson) => (
                        <li
                          key={lesson}
                          className="font-display text-[1.05rem] leading-snug text-mist"
                        >
                          {lesson}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function CaseStudies() {
  const { caseStudies } = site;
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="snap-section grain relative flex flex-col justify-center overflow-hidden bg-ink text-mist"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 40% at 100% 0%, rgba(0, 40, 161, 0.22), transparent 55%)",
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
          {caseStudies.eyebrow}
        </motion.p>

        <div className="mt-4 max-w-2xl">
          <motion.h2
            id="work-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease }}
            className="font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.12] text-mist"
          >
            {caseStudies.headline}
          </motion.h2>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="mt-5 text-[1.05rem] leading-relaxed text-fog"
          >
            {caseStudies.intro}
          </motion.p>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.75, delay: 0.1, ease }}
          className="mt-12 space-y-4"
        >
          {caseStudies.items.map((item) => (
            <CaseStudyCard key={item.id} item={item} />
          ))}
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.05, ease }}
          className="mt-10 border-t border-mist/12 pt-6"
        >
          <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-signal-bright uppercase">
            {caseStudies.builds.label}
          </p>
          <p className="mt-2 max-w-2xl text-[0.92rem] leading-relaxed text-fog">
            {caseStudies.builds.body}{" "}
            <a
              href={site.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-signal-bright underline underline-offset-4 decoration-signal/40 transition-colors hover:text-paper hover:decoration-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal-bright"
            >
              {caseStudies.builds.ctaLabel}
            </a>
          </p>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[0.88rem]">
            {caseStudies.builds.items.map((build) => (
              <a
                key={build.href}
                href={build.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-signal-bright underline underline-offset-4 decoration-signal/40 transition-colors hover:text-paper hover:decoration-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal-bright"
              >
                {build.title}
              </a>
            ))}
          </p>

          <div className="mt-6">
            <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-signal-bright uppercase">
              {caseStudies.writing.label}
            </p>
            <p className="mt-2 max-w-2xl text-[0.92rem] leading-relaxed text-fog">
              {caseStudies.writing.body}{" "}
              <a
                href={caseStudies.writing.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-signal-bright underline underline-offset-4 decoration-signal/40 transition-colors hover:text-paper hover:decoration-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal-bright"
              >
                {caseStudies.writing.ctaLabel}
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
