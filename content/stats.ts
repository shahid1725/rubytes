/**
 * Real, verifiable numbers ONLY. The numbers band stays hidden while this list is empty.
 *
 * Example: { value: 40, suffix: "+", label: "Projects delivered" }
 */

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export const stats: Stat[] = [];
