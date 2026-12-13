import type { HourlyForecastItem } from "@/lib/types";

/** Hours from the current local time forward, not the full multi-day array. */
export function getUpcomingHours(
  hours: HourlyForecastItem[],
  count: number
): HourlyForecastItem[] {
  const now = new Date();
  const startIndex = hours.findIndex((hour) => new Date(hour.time) >= now);
  const from = startIndex === -1 ? 0 : startIndex;
  return hours.slice(from, from + count);
}
