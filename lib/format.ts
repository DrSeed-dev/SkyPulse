// Open-Meteo returns time strings already localized to the requested timezone
// (e.g. "2026-08-12T14:00"), so we parse them as local time — no extra
// timezone conversion needed here.

export function formatHour(isoTime: string): string {
  const date = new Date(isoTime);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    hour12: true,
  });
}

export function formatDayLabel(isoDate: string, index: number): string {
  if (index === 0) return "Today";
  const date = new Date(isoDate);
  return date.toLocaleDateString("en-US", { weekday: "short" });
}

export function formatDateShort(isoDate: string): string {
  const date = new Date(isoDate);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}