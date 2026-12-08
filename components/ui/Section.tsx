import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

type Tone = "dark" | "light" | "ruby" | "garnet";

const tones: Record<Tone, string> = {
  dark: "bg-onyx text-ivory",
  light: "bg-ivory text-onyx",
  ruby: "bg-ruby text-white",
  garnet: "bg-garnet text-ivory",
};

/**
 * Page section with the brand's generous vertical rhythm.
 * `tone` controls the background; sections alternate dark / light.
 */
export function Section({
  children,
  tone = "light",
  className,
  containerClassName,
  id,
  pattern = false,
  bare = false,
  ...rest
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  containerClassName?: string;
  id?: string;
  /** Faint byte-dot pattern in the background. */
  pattern?: boolean;
  /** Skip the inner Container (for full-bleed layouts). */
  bare?: boolean;
  "aria-labelledby"?: string;
  "aria-label"?: string;
}) {
  return (
    <section
      id={id}
      data-tone={tone}
      className={cn("relative isolate overflow-hidden py-18 sm:py-24 lg:py-32", tones[tone], className)}
      {...rest}
    >
      {pattern && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]",
            tone === "light" ? "byte-pattern-light" : "byte-pattern",
          )}
        />
      )}
      {bare ? children : <Container className={containerClassName}>{children}</Container>}
    </section>
  );
}

/** Standard section heading block: eyebrow + title + optional lead. */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  id,
  align = "left",
  tone = "light",
  className,
  as: Heading = "h2",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-[44rem]", align === "center" && "mx-auto text-center", className)}>
      {eyebrow}
      <Heading id={id} className={cn("mt-4 text-display", Heading === "h1" && "text-h1 sm:text-display")}>
        {title}
      </Heading>
      {lead && (
        <p
          className={cn(
            "mt-5 max-w-[60ch] text-lg/7",
            tone === "dark" ? "text-mist" : "text-stone",
            align === "center" && "mx-auto",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
