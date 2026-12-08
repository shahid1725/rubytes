"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { WorkCard, type WorkCardData } from "./WorkCard";

type Filter = { key: string; label: string };

/** Filterable case-study grid. Filters are buttons with aria-pressed (keyboard accessible). */
export function WorkGrid({
  items,
  filters,
}: {
  items: (WorkCardData & { category: string })[];
  filters: Filter[];
}) {
  const [active, setActive] = useState("all");
  const visible = active === "all" ? items : items.filter((w) => w.category === active);

  return (
    <>
      <div
        role="group"
        aria-label="Filter case studies"
        className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0"
      >
        <ul className="flex w-max gap-2">
          {filters.map((f) => {
            const count = f.key === "all" ? items.length : items.filter((w) => w.category === f.key).length;
            const on = active === f.key;
            return (
              <li key={f.key}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(f.key)}
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-full border px-4 text-[0.9375rem] font-medium transition-colors duration-200",
                    on
                      ? "border-onyx bg-onyx text-ivory"
                      : "border-line bg-white text-onyx hover:border-onyx/40",
                  )}
                >
                  {f.label}
                  <span className={cn("font-mono text-xs", on ? "text-gold" : "text-stone")}>{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <p aria-live="polite" className="sr-only">
        Showing {visible.length} case {visible.length === 1 ? "study" : "studies"}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2">
          {visible.map((w) => (
            <li key={w.slug} className="animate-page-in">
              <WorkCard work={w} tone="light" headingLevel="h2" sizes="(min-width: 768px) 50vw, 100vw" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-12 rounded-card border border-dashed border-line p-10 text-center">
          <p className="font-display text-h3 font-bold">New case studies coming soon.</p>
          <p className="mt-2 text-stone">
            We&apos;re writing these up. Ask us for examples in this area and we&apos;ll share them directly.
          </p>
        </div>
      )}
    </>
  );
}
