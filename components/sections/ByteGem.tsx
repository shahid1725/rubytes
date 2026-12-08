"use client";

import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect } from "react";

/**
 * Hero "Byte Gem": rounded squares fly in and assemble into a gem,
 * then the gold square (the spark) lifts off with a soft glow.
 * Decorative only. This is an illustration of the brand idea, not the logo.
 */

const SIZE = 22;
const PITCH = 28;
const OX = 74;
const OY = 132;

// Columns filled per row (9-column grid): crown → girdle → pavilion.
const ROWS: number[][] = [
  [2, 3, 4, 5, 6],
  [1, 2, 3, 4, 5, 6, 7],
  [0, 1, 2, 3, 4, 5, 6, 7, 8],
  [1, 2, 3, 4, 5, 6, 7],
  [2, 3, 4, 5, 6],
  [3, 4, 5],
  [4],
];

const RUBY = "#B0123B";
const MID = "#8F0F31";
const GARNET = "#6E0B26";

// Gold "spark" starts nestled on the gem's top-right shoulder, then lifts off.
const SPARK = { row: 0, col: 7 };

function facet(row: number, col: number) {
  if (row <= 1) return col <= 4 ? RUBY : MID;
  if (row === 2) return col % 2 === 0 ? RUBY : MID;
  if (col === 4) return RUBY;
  return col < 4 ? MID : GARNET;
}

/** Deterministic pseudo-random in [0, 1). */
function hash(n: number) {
  const s = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return s - Math.floor(s);
}

const BYTES = ROWS.flatMap((cols, row) => cols.map((col) => ({ row, col }))).map((b, i) => ({
  ...b,
  i,
  x: OX + b.col * PITCH,
  y: OY + b.row * PITCH,
  fill: facet(b.row, b.col),
  dx: (hash(i) - 0.5) * 340,
  dy: (hash(i + 101) - 0.5) * 340,
  rot: (hash(i + 202) - 0.5) * 180,
}));

const SPARK_X = OX + SPARK.col * PITCH;
const SPARK_Y = OY + SPARK.row * PITCH;
const LIFT = { x: 34, y: -78 };
const EASE = [0.22, 1, 0.36, 1] as const;
const ASSEMBLED = 0.018 * BYTES.length + 0.55;

export function ByteGem({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });

  // Gentle parallax tilt (max 6°) on desktop with a fine pointer.
  useEffect(() => {
    if (reduce) return;
    const mq = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    if (!mq.matches) return;
    const onMove = (e: PointerEvent) => {
      const px = e.clientX / window.innerWidth - 0.5;
      const py = e.clientY / window.innerHeight - 0.5;
      ry.set(px * 12);
      rx.set(-py * 12);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, rx, ry]);

  return (
    <div className={className} style={{ perspective: 900 }}>
      <m.div style={{ rotateX: rx, rotateY: ry }} className="relative will-change-transform">
        <svg
          viewBox="0 0 400 400"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Small rounded squares assembling into a ruby gem, with a gold square lifting off"
        >
          <defs>
            <pattern id="bg-grid" width="28" height="28" patternUnits="userSpaceOnUse" x="74" y="132">
              <path d="M28 0H0V28" fill="none" stroke="#FAF6F2" strokeOpacity="0.06" strokeWidth="1" />
            </pattern>
            <radialGradient id="bg-fade" cx="50%" cy="50%" r="50%">
              <stop offset="0.35" stopColor="#fff" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </radialGradient>
            <mask id="bg-mask">
              <rect width="400" height="400" fill="url(#bg-fade)" />
            </mask>
            <radialGradient id="spark-glow">
              <stop offset="0" stopColor="#C9A45C" stopOpacity="0.55" />
              <stop offset="1" stopColor="#C9A45C" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="400" height="400" fill="url(#bg-grid)" mask="url(#bg-mask)" />

          <m.g
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, delay: ASSEMBLED + 0.6 }}
          >
            {BYTES.map((b) => (
              <m.rect
                key={b.i}
                x={b.x}
                y={b.y}
                width={SIZE}
                height={SIZE}
                rx={5}
                fill={b.fill}
                initial={reduce ? false : { opacity: 0, x: b.dx, y: b.dy, rotate: b.rot, scale: 0.4 }}
                animate={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
                transition={{ duration: 0.55, ease: EASE, delay: b.i * 0.018 }}
              />
            ))}
          </m.g>

          {/* The spark */}
          <m.g
            initial={reduce ? false : { x: 0, y: 0, opacity: 0 }}
            animate={{ x: LIFT.x, y: LIFT.y, opacity: 1 }}
            transition={{
              opacity: { duration: 0.3, delay: ASSEMBLED - 0.3 },
              default: { duration: 0.7, ease: EASE, delay: ASSEMBLED },
            }}
          >
            <m.g
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 4, ease: "easeInOut", repeat: Infinity, delay: ASSEMBLED + 0.7 }}
            >
              <m.circle
                cx={SPARK_X + SIZE / 2}
                cy={SPARK_Y + SIZE / 2}
                r={44}
                fill="url(#spark-glow)"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: ASSEMBLED + 0.2 }}
              />
              <rect x={SPARK_X} y={SPARK_Y} width={SIZE} height={SIZE} rx={5} fill="#C9A45C" />
            </m.g>
          </m.g>

          {/* Fine annotation, tech detail */}
          <m.g
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: ASSEMBLED + 0.5 }}
            fontFamily="var(--font-jetbrains-mono), monospace"
            fontSize="9"
            letterSpacing="1.4"
          >
            <path
              d={`M${SPARK_X + LIFT.x - 8} ${SPARK_Y + SIZE / 2 + LIFT.y} h-22`}
              stroke="#C9A45C"
              strokeOpacity="0.6"
            />
            <text
              x={SPARK_X + LIFT.x - 36}
              y={SPARK_Y + SIZE / 2 + LIFT.y + 3}
              textAnchor="end"
              fill="#C9A45C"
            >
              THE SPARK
            </text>
            <text x={OX} y={OY + 7 * PITCH + 22} fill="#B7AEB4" fillOpacity="0.7">
              37 BYTES · 1 SPARK
            </text>
          </m.g>
        </svg>
      </m.div>
    </div>
  );
}
