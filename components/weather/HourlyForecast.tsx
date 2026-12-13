import { getWeatherInfo } from "@/lib/weatherCodes";
import { formatHour } from "@/lib/format";
import { getUpcomingHours } from "@/lib/forecast";
import { Card } from "@/components/ui/Card";
import type { HourlyForecastItem } from "@/lib/types";

interface HourlyForecastProps {
  hours: HourlyForecastItem[];
}

export function HourlyForecast({ hours }: HourlyForecastProps) {
  const upcoming = getUpcomingHours(hours, 24);

  if (upcoming.length === 0) return null;

  return (
    <Card as="section" label="Hourly forecast" className="px-4 py-4 sm:px-5">
      <h3 className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-white/45">
        Next 24 hours
      </h3>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {upcoming.map((hour) => {
          const info = getWeatherInfo(hour.weatherCode);
          return (
            <div
              key={hour.time}
              className="flex min-w-[72px] shrink-0 flex-col items-center gap-1 rounded-2xl bg-white/10 px-2 py-3"
            >
              <span className="text-xs text-white/55">{formatHour(hour.time)}</span>
              <span className="text-2xl" aria-hidden="true">
                {info.icon}
              </span>
              <span className="text-sm font-semibold text-white">
                {Math.round(hour.temperature)}°
              </span>
              <span className="text-[11px] text-sky-200/80">
                {hour.precipitationProbability > 0
                  ? `${hour.precipitationProbability}%`
                  : "—"}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
