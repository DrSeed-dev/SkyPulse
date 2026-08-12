import { getWeatherInfo } from "@/lib/weatherCodes";
import type { CurrentWeather as CurrentWeatherData, Location } from "@/lib/types";

interface CurrentWeatherProps {
  location: Location;
  current: CurrentWeatherData;
}

export function CurrentWeather({ location, current }: CurrentWeatherProps) {
  const info = getWeatherInfo(current.weatherCode);

  return (
    <section
      aria-label="Current weather"
      className="w-full bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm flex flex-col items-center text-center"
    >
      <h2 className="text-lg font-medium text-neutral-900">
        {location.name}
        <span className="text-neutral-400 font-normal">
          , {location.country}
        </span>
      </h2>

      <div className="flex items-center gap-3 mt-4">
        <span className="text-5xl" aria-hidden="true">
          {info.icon}
        </span>
        <span className="text-6xl font-semibold tracking-tight">
          {Math.round(current.temperature)}°C
        </span>
      </div>

      <p className="text-neutral-600 mt-2">{info.description}</p>
      <p className="text-sm text-neutral-400 mt-1">
        Feels like {Math.round(current.feelsLike)}°C
      </p>
    </section>
  );
}