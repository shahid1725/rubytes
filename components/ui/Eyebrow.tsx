import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Small mono uppercase label, e.g. "01 — SERVICES".
 * Gold on dark backgrounds; Ruby on light (gold small text fails contrast on Ivory).
 */
export function Eyebrow({
  children,
  index,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  index?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-eyebrow font-medium tracking-eyebrow uppercase",
        tone === "dark" ? "text-gold" : "text-ruby",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("inline-block size-2 rounded-[2px]", tone === "dark" ? "bg-gold" : "bg-ruby")}
      />
      {index && (
        <>
          <span>{index}</span>
          <span aria-hidden="true">—</span>
        </>
      )}
      <span>{children}</span>
    </p>
  );
}
