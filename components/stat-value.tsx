"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

type ParsedStat =
  | { kind: "number"; prefix: string; value: number; suffix: string }
  | { kind: "text"; raw: string };

function parseStat(value: string): ParsedStat {
  const match = value.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { kind: "text", raw: value };
  return {
    kind: "number",
    prefix: match[1] ?? "",
    value: Number(match[2]),
    suffix: match[3] ?? "",
  };
}

function AnimatedNumber({
  value,
  prefix,
  suffix,
  active,
}: {
  value: number;
  prefix: string;
  suffix: string;
  active: boolean;
}) {
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, {
    stiffness: 60,
    damping: 22,
    mass: 0.9,
  });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const unsub = spring.on("change", (v) => {
      const rounded = Number.isInteger(value)
        ? Math.round(v).toString()
        : v.toFixed(1);
      setDisplay(rounded);
    });
    return unsub;
  }, [spring, value]);

  useEffect(() => {
    if (active) motionValue.set(value);
    else motionValue.set(0);
  }, [active, motionValue, value]);

  return (
    <span className="font-display tabular-nums tracking-tight text-current">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function StatValue({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const parsed = parseStat(value);

  if (reduceMotion || parsed.kind === "text") {
    return (
      <span
        ref={ref}
        className={`font-display tracking-tight text-current ${className}`}
      >
        {value}
      </span>
    );
  }

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`inline-block text-current ${className}`}
      aria-label={value}
    >
      <AnimatedNumber
        value={parsed.value}
        prefix={parsed.prefix}
        suffix={parsed.suffix}
        active={inView}
      />
    </motion.span>
  );
}
