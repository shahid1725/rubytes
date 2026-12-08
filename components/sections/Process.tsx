"use client";

import { m, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Step = { title: string; description: string };

/**
 * Process steps that light up one by one as the user scrolls,
 * with a scroll-linked Gold progress line (horizontal on desktop, vertical on mobile).
 */
export function ProcessSteps({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const [active, setActive] = useState(reduce ? steps.length - 1 : -1);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduce) return;
    setActive(v <= 0.02 ? -1 : Math.min(steps.length - 1, Math.floor(v * steps.length)));
  });

  return (
    <ol ref={ref} className="relative grid gap-10 pl-10 lg:grid-cols-5 lg:gap-6 lg:pt-12 lg:pl-0">
      {/* Track + progress: vertical (mobile) */}
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[5px] w-px bg-line-dark lg:hidden" />
      <m.span
        aria-hidden="true"
        style={{ scaleY: reduce ? 1 : progress }}
        className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-gold lg:hidden"
      />
      {/* Track + progress: horizontal (desktop) */}
      <span
        aria-hidden="true"
        className="absolute top-[5px] right-0 left-0 hidden h-px bg-line-dark lg:block"
      />
      <m.span
        aria-hidden="true"
        style={{ scaleX: reduce ? 1 : progress }}
        className="absolute top-[5px] right-0 left-0 hidden h-px origin-left bg-gold lg:block"
      />

      {steps.map((step, i) => {
        const on = i <= active;
        return (
          <li key={step.title} className="relative">
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-1.5 -left-10 size-[11px] rounded-[3px] border transition-colors duration-500 lg:-top-12 lg:left-0",
                on ? "border-gold bg-gold shadow-[0_0_14px_rgb(201_164_92/0.5)]" : "border-line-dark bg-onyx",
              )}
            />
            <p
              className={cn(
                "font-mono text-eyebrow tracking-eyebrow transition-colors duration-500",
                on ? "text-gold" : "text-mist",
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3
              className={cn(
                "mt-3 text-h3 transition-colors duration-500 sm:text-[1.5rem]",
                on ? "text-ivory" : "text-ivory/55",
              )}
            >
              {step.title}
            </h3>
            <p
              className={cn(
                "mt-2 max-w-[34ch] text-[0.9375rem] transition-colors duration-500",
                on ? "text-mist" : "text-mist/70",
              )}
            >
              {step.description}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
