import type { Experience } from "@/types/types";

/** Earliest start month ("YYYY-MM") across all jobs. */
export function careerStart(items: Experience[]): string {
  return items.map((e) => e.start_date).sort()[0];
}

/**
 * Years since the first job, rounded to the nearest half: "6.5 yrs".
 * Reads the clock, so call it from a server component and pass it down.
 */
export function tenure(items: Experience[], now = new Date()): string {
  const [year, month] = careerStart(items).split("-").map(Number);
  const months = (now.getUTCFullYear() - year) * 12 + now.getUTCMonth() + 1 - month;
  return `${Math.round(months / 6) / 2} yrs`;
}
