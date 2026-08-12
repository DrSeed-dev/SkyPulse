import { getWeatherInfo } from "@/lib/weatherCodes";
import { formatHour } from "@/lib/format";
import type { HourlyForecastItem } from "@/lib/types";

interface HourlyForecastProps {
  hours: HourlyForecastItem[];
}

// Show the next 24 hours from now onward, not the whole 7-day hourly array
function getUpcomingHours(hours: HourlyForecastItem[]): HourlyForecastItem[] {
  const now = new Date();
  const startIndex = hours.findIndex((h) => new Date(h.time) >= now);
  const from = startIndex === -1 ? 0 : startIndex;
  return hours.slice(from, from + 24);
}

export function HourlyForecast({ hours }: HourlyForecastProps) {
  const upcoming = getUpcomingHours(hours);

  if (upcoming.length === 0) return null;

  return (
    <section aria-label="Hourly forecast" className="w-full">
      <h3 className="text-sm font-medium text-neutral-500 mb-2">
        Hourly forecast
      </h3>
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1">
        {upcoming.map((hour) => {
          const info = getWeatherInfo(hour.weatherCode);
          return (
            <div
              key={hour.time}
              className="flex flex-col items-center gap-1 bg-white border border-neutral-200 rounded-xl px-3 py-3 min-w-[64px] shrink-0"
            >
              <span className="text-xs text-neutral-500">
                {formatHour(hour.time)}
              </span>
              <span className="text-xl" aria-hidden="true">
                {info.icon}
              </span>
              <span className="text-sm font-medium text-neutral-900">
                {Math.round(hour.temperature)}°
              </span>
              {hour.precipitationProbability > 0 && (
                <span className="text-xs text-blue-500">
                  {hour.precipitationProbability}%
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}