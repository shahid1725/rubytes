import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Renders the official logo files from /public/brand/.
 * Never redraw the logo here; replace the files in /public/brand/ instead.
 */
export function Logo({
  variant = "dark",
  className,
  priority = false,
}: {
  /** "dark" = for dark backgrounds, "light" = for light backgrounds. */
  variant?: "dark" | "light";
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={`/brand/rubytes-logo-horizontal-${variant}.svg`}
      alt="Rubytes"
      width={160}
      height={40}
      priority={priority}
      unoptimized
      className={cn("h-8 w-auto", className)}
    />
  );
}

export function LogoMark({ className, alt = "" }: { className?: string; alt?: string }) {
  return (
    <Image
      src="/brand/rubytes-mark.svg"
      alt={alt}
      width={64}
      height={64}
      unoptimized
      className={cn("size-12", className)}
    />
  );
}
