"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Stat } from "@/content/stats";

function CountUp({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, stat.value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, stat.value]);

  return (
    <span ref={ref} className="tabular-nums">
      {stat.prefix}
      {(reduce ? stat.value : value).toLocaleString("en-IN")}
      {stat.suffix}
    </span>
  );
}

/** Count-up numbers band. Pass only real, verifiable stats; renders nothing when empty. */
export function NumbersBand({ stats }: { stats: Stat[] }) {
  if (stats.length === 0) return null;
  return (
    <section aria-label="Rubytes in numbers" className="border-y border-line-dark bg-onyx py-16 text-ivory">
      <ul className="mx-auto grid max-w-[1200px] grid-cols-2 gap-10 px-5 sm:px-8 lg:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label}>
            <p className="font-display text-display font-bold tracking-tightish">
              <CountUp stat={s} />
            </p>
            <p className="mt-2 font-mono text-eyebrow tracking-eyebrow text-gold uppercase">{s.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
