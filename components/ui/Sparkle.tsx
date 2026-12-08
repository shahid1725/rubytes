import { cn } from "@/lib/cn";

/**
 * The gold "sparkle" byte: one per section, pointing at the key idea.
 * Purely decorative.
 */
export function Sparkle({ className, glow = false }: { className?: string; glow?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-block size-2.5 shrink-0 rounded-[3px] bg-gold align-middle",
        glow && "shadow-[0_0_18px_2px_rgb(201_164_92/0.45)]",
        className,
      )}
    />
  );
}

/** A row of small bytes used as a section divider. */
export function ByteDivider({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <div aria-hidden="true" className={cn("flex items-center gap-1.5", className)}>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={cn("size-1.5 rounded-[2px]", tone === "light" ? "bg-onyx/15" : "bg-ivory/15")}
        />
      ))}
      <span className="size-1.5 rounded-[2px] bg-gold" />
    </div>
  );
}

/** Three-byte loader used in buttons and pending states. */
export function ByteLoader({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("inline-flex items-center gap-1", className)}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-1.5 animate-pulse rounded-[2px] bg-current"
          style={{ animationDelay: `${i * 150}ms` }}
        />
      ))}
    </span>
  );
}
