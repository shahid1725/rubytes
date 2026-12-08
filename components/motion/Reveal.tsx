"use client";

import { useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";

const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
const FROM: Keyframe = { opacity: 0, transform: "translateY(20px)" };
const TO: Keyframe = { opacity: 1, transform: "none" };

/**
 * Arms a scroll reveal for elements that start below the fold.
 * Content is always visible in the server HTML (good for LCP and no-JS);
 * only off-screen elements are hidden after hydration, then animate in when scrolled into view.
 * Uses the native Web Animations API (no animation library needed).
 */
function useReveal(getTargets: (root: HTMLElement) => HTMLElement[], delay = 0, stagger = 0) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (root.getBoundingClientRect().top < window.innerHeight * 0.92) return; // already on screen

    const targets = getTargets(root);
    for (const el of targets) Object.assign(el.style, { opacity: "0", transform: "translateY(20px)" });

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        targets.forEach((el, i) => {
          const anim = el.animate([FROM, TO], {
            duration: 600,
            delay: (delay + i * stagger) * 1000,
            easing: EASING,
            fill: "both",
          });
          anim.onfinish = () => {
            el.style.opacity = "";
            el.style.transform = "";
            anim.cancel();
          };
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(root);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}

const self = (root: HTMLElement) => [root];
const children = (root: HTMLElement) => Array.from(root.children) as HTMLElement[];

/** Fades and slides content up 20px when it scrolls into view. */
export function Reveal({
  children: content,
  delay = 0,
  className,
  as: Comp = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}) {
  const ref = useReveal(self, delay);
  const Tag = Comp as ElementType;
  return (
    <Tag ref={ref} className={className}>
      {content}
    </Tag>
  );
}

/** Parent for staggered reveals: direct children animate in 70ms apart. */
export function Stagger({
  children: content,
  className,
  as: Comp = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
}) {
  const ref = useReveal(children, 0, 0.07);
  const Tag = Comp as ElementType;
  return (
    <Tag ref={ref} className={className}>
      {content}
    </Tag>
  );
}

/** Child of <Stagger>. Kept as a component so markup stays explicit. */
export function StaggerItem({
  children: content,
  className,
  as: Comp = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Tag = Comp as ElementType;
  return <Tag className={className}>{content}</Tag>;
}
