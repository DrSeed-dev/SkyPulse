import { getWeatherInfo } from "@/lib/weatherCodes";
import { formatDayLabel } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import type { DailyForecastItem } from "@/lib/types";

interface DailyForecastProps {
  days: DailyForecastItem[];
}

export function DailyForecast({ days }: DailyForecastProps) {
  if (days.length === 0) return null;

  const globalMin = Math.min(...days.map((day) => day.tempMin));
  const globalMax = Math.max(...days.map((day) => day.tempMax));
  const span = globalMax - globalMin || 1;

  return (
    <Card as="section" label="7-day forecast" className="px-4 py-4 sm:px-5">
      <h3 className="mb-1 text-xs font-medium uppercase tracking-[0.22em] text-white/45">
        This week
      </h3>
      <ul className="divide-y divide-white/10">
        {days.map((day, index) => {
          const info = getWeatherInfo(day.weatherCode);
          const left = ((day.tempMin - globalMin) / span) * 100;
          const width = Math.max(((day.tempMax - day.tempMin) / span) * 100, 12);

          return (
            <li
              key={day.date}
              className="grid grid-cols-[4.5rem_1.75rem_1fr_auto] items-center gap-3 py-3"
            >
              <span
                className={`text-sm ${
                  index === 0 ? "font-semibold text-white" : "text-white/75"
                }`}
              >
                {formatDayLabel(day.date, index)}
              </span>
              <span className="text-xl" aria-hidden="true" title={info.description}>
                {info.icon}
              </span>
              <span className="relative h-1.5 rounded-full bg-white/10">
                <span
                  className="absolute inset-y-0 rounded-full bg-gradient-to-r from-sky-300 to-amber-200"
                  style={{ left: `${left}%`, width: `${width}%` }}
                />
              </span>
              <span className="text-sm tabular-nums text-white">
                {Math.round(day.tempMax)}°
                <span className="text-white/40"> {Math.round(day.tempMin)}°</span>
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
