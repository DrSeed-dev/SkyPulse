import { getWeatherInfo } from "@/lib/weatherCodes";
import { formatObservationTime } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import type { CurrentWeather as CurrentWeatherData, Location } from "@/lib/types";

interface CurrentWeatherProps {
  location: Location;
  current: CurrentWeatherData;
}

export function CurrentWeather({ location, current }: CurrentWeatherProps) {
  const info = getWeatherInfo(current.weatherCode);
  const place = [location.admin1, location.country].filter(Boolean).join(", ");

  return (
    <Card
      as="section"
      label="Current weather"
      className="relative overflow-hidden px-6 py-7 sm:px-8 sm:py-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-8 text-[8rem] leading-none opacity-25 select-none"
      >
        {info.icon}
      </div>

      <p className="text-xs font-medium uppercase tracking-[0.22em] text-sky-100/70">
        Right now
      </p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {location.name}
      </h2>
      <p className="mt-1 text-sm text-white/55">{place}</p>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
        <div className="flex items-center gap-4">
          <span className="text-6xl leading-none" aria-hidden="true">
            {info.icon}
          </span>
          <span className="text-7xl font-semibold tracking-tighter text-white sm:text-8xl">
            {Math.round(current.temperature)}
            <span className="align-top text-3xl font-medium text-white/70">°</span>
          </span>
        </div>
        <div className="pb-1 text-right">
          <p className="text-lg text-white">{info.description}</p>
          <p className="mt-1 text-sm text-white/55">
            Feels like {Math.round(current.feelsLike)}° · Updated{" "}
            {formatObservationTime(current.time)}
          </p>
        </div>
      </div>
    </Card>
  );
}
