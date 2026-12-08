/** Tiny className joiner (avoids an extra dependency). Falsy values are ignored. */
export function cn(...classes: unknown[]) {
  return classes.filter((c): c is string => typeof c === "string" && c.length > 0).join(" ");
}
