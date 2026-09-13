"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * scatter → align → regress → cluster → system (hold) → ease back to scatter
 * Last keyframe matches first so the loop has no jump.
 */
const LOOP = {
  duration: 12,
  ease: "easeInOut" as const,
  repeat: Infinity,
  times: [0, 0.12, 0.26, 0.4, 0.56, 0.7, 0.82, 1],
};

type Pt = {
  s: [number, number];
  a: [number, number];
  r: [number, number];
  c: [number, number];
  f: [number, number];
  g: 0 | 1 | 2;
};

const POINTS: Pt[] = [
  { s: [72, 58], a: [90, 70], r: [100, 86], c: [120, 90], f: [130, 95], g: 0 },
  { s: [210, 40], a: [200, 70], r: [180, 118], c: [155, 120], f: [165, 125], g: 0 },
  { s: [340, 90], a: [310, 70], r: [260, 150], c: [190, 100], f: [195, 110], g: 0 },
  { s: [480, 55], a: [420, 70], r: [340, 182], c: [150, 150], f: [155, 145], g: 0 },
  { s: [560, 120], a: [530, 70], r: [420, 214], c: [480, 95], f: [470, 105], g: 1 },
  { s: [90, 180], a: [90, 180], r: [140, 102], c: [500, 130], f: [495, 130], g: 1 },
  { s: [250, 220], a: [200, 180], r: [220, 134], c: [520, 155], f: [515, 150], g: 1 },
  { s: [400, 160], a: [310, 180], r: [300, 166], c: [545, 115], f: [540, 120], g: 1 },
  { s: [520, 250], a: [420, 180], r: [380, 198], c: [300, 250], f: [290, 240], g: 2 },
  { s: [140, 300], a: [530, 180], r: [460, 230], c: [340, 270], f: [330, 265], g: 2 },
  { s: [300, 280], a: [200, 290], r: [200, 126], c: [280, 290], f: [310, 285], g: 2 },
  { s: [450, 310], a: [420, 290], r: [500, 246], c: [360, 300], f: [350, 290], g: 2 },
];

const CLUSTER_COLORS = ["#8b97b0", "#2f5fd0", "#e8ecf4"] as const;
const DOT = "#e8ecf4";
const DOT_MID = "#c9d2e3";

const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [4, 5],
  [5, 6],
  [6, 7],
  [8, 9],
  [9, 10],
  [10, 11],
  [1, 5],
  [6, 9],
  [2, 10],
];

/** s hold → a → r → c → f hold → return to s */
function xs(p: Pt) {
  return [p.s[0], p.s[0], p.a[0], p.r[0], p.c[0], p.f[0], p.f[0], p.s[0]];
}
function ys(p: Pt) {
  return [p.s[1], p.s[1], p.a[1], p.r[1], p.c[1], p.f[1], p.f[1], p.s[1]];
}

export function ConnectTheDots() {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <svg viewBox="0 0 640 360" className="h-auto w-full" aria-hidden>
        {EDGES.map(([i, j]) => (
          <line
            key={`${i}-${j}`}
            x1={POINTS[i].f[0]}
            y1={POINTS[i].f[1]}
            x2={POINTS[j].f[0]}
            y2={POINTS[j].f[1]}
            stroke="#2f5fd0"
            strokeWidth="1.25"
            opacity="0.55"
          />
        ))}
        {POINTS.map((p, i) => (
          <circle
            key={i}
            cx={p.f[0]}
            cy={p.f[1]}
            r="5"
            fill={CLUSTER_COLORS[p.g]}
          />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 360" className="h-auto w-full overflow-visible" aria-hidden>
      <motion.line
        x1="80"
        y1="78"
        x2="560"
        y2="270"
        stroke="#2f5fd0"
        strokeWidth="1.5"
        strokeLinecap="round"
        animate={{ opacity: [0, 0, 0, 1, 0.2, 0, 0, 0] }}
        transition={LOOP}
      />

      {(
        [
          { cx: 160, cy: 120, rx: 70, ry: 55 },
          { cx: 510, cy: 130, rx: 65, ry: 50 },
          { cx: 320, cy: 275, rx: 75, ry: 45 },
        ] as const
      ).map((b, i) => (
        <motion.ellipse
          key={i}
          cx={b.cx}
          cy={b.cy}
          rx={b.rx}
          ry={b.ry}
          fill={CLUSTER_COLORS[i]}
          animate={{ opacity: [0, 0, 0, 0, 0.12, 0.1, 0.04, 0] }}
          transition={LOOP}
        />
      ))}

      {EDGES.map(([i, j]) => (
        <motion.line
          key={`${i}-${j}`}
          stroke="#2f5fd0"
          strokeWidth="1.25"
          strokeLinecap="round"
          animate={{
            x1: xs(POINTS[i]),
            y1: ys(POINTS[i]),
            x2: xs(POINTS[j]),
            y2: ys(POINTS[j]),
            opacity: [0, 0, 0, 0, 0, 0.55, 0.25, 0],
          }}
          transition={LOOP}
        />
      ))}

      {POINTS.map((p, i) => (
        <motion.circle
          key={i}
          r="5"
          animate={{
            cx: xs(p),
            cy: ys(p),
            fill: [
              DOT,
              DOT,
              DOT,
              DOT_MID,
              CLUSTER_COLORS[p.g],
              CLUSTER_COLORS[p.g],
              DOT_MID,
              DOT,
            ],
          }}
          transition={LOOP}
        />
      ))}
    </svg>
  );
}
