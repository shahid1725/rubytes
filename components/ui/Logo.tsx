import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Renders the official logo files from /public/brand/.
 * Never redraw the logo here; replace the files in /public/brand/ instead.
 */
const LOGOS = {
  horizontal: { width: 1502, height: 400, className: "h-9 w-auto" },
  stacked: { width: 1000, height: 881, className: "h-24 w-auto" },
} as const;

export function Logo({
  variant = "dark",
  layout = "horizontal",
  className,
  priority = false,
}: {
  /** "dark" = for dark backgrounds, "light" = for light backgrounds. */
  variant?: "dark" | "light";
  layout?: keyof typeof LOGOS;
  className?: string;
  priority?: boolean;
}) {
  const { width, height, className: base } = LOGOS[layout];
  return (
    <Image
      src={`/brand/rubytes-logo-${layout}-${variant}.png`}
      alt="Rubytes"
      width={width}
      height={height}
      sizes="240px"
      priority={priority}
      className={cn(base, className)}
    />
  );
}

export function LogoMark({
  variant = "dark",
  className,
  alt = "",
}: {
  variant?: "dark" | "light";
  className?: string;
  alt?: string;
}) {
  return (
    <Image
      src={`/brand/rubytes-mark-${variant}.png`}
      alt={alt}
      width={606}
      height={512}
      sizes="(min-width: 1024px) 240px, 50vw"
      className={cn("h-12 w-auto", className)}
    />
  );
}
