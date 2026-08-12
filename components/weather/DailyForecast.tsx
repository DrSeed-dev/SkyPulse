import { getWeatherInfo } from "@/lib/weatherCodes";
import { formatDayLabel } from "@/lib/format";
import type { DailyForecastItem } from "@/lib/types";

interface DailyForecastProps {
  days: DailyForecastItem[];
}

export function DailyForecast({ days }: DailyForecastProps) {
  if (days.length === 0) return null;

  return (
    <section aria-label="7-day forecast" className="w-full">
      <h3 className="text-sm font-medium text-neutral-500 mb-2">
        7-day forecast
      </h3>
      <div className="bg-white border border-neutral-200 rounded-xl divide-y divide-neutral-100">
        {days.map((day, index) => {
          const info = getWeatherInfo(day.weatherCode);
          return (
            <div
              key={day.date}
              className="flex items-center justify-between px-4 py-3"
            >
              <span className="text-sm font-medium text-neutral-900 w-16">
                {formatDayLabel(day.date, index)}
              </span>
              <span className="text-xl" aria-hidden="true">
                {info.icon}
              </span>
              <span className="text-sm text-neutral-500 flex-1 text-center">
                {info.description}
              </span>
              <span className="text-sm text-neutral-900 font-medium">
                {Math.round(day.tempMax)}°
                <span className="text-neutral-400 font-normal">
                  {" "}
                  / {Math.round(day.tempMin)}°
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}