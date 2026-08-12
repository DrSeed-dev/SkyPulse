import type { CurrentWeather } from "@/lib/types";

interface WeatherDetailsProps {
  current: CurrentWeather;
}

function windDirectionLabel(degrees: number): string {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
}

export function WeatherDetails({ current }: WeatherDetailsProps) {
  const items = [
    { label: "Humidity", value: `${Math.round(current.humidity)}%` },
    {
      label: "Wind",
      value: `${Math.round(current.windSpeed)} km/h ${windDirectionLabel(
        current.windDirection
      )}`,
    },
    {
      label: "Precipitation",
      value: `${current.precipitation.toFixed(1)} mm`,
    },
  ];

  return (
    <section
      aria-label="Weather details"
      className="w-full grid grid-cols-3 gap-3"
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="bg-white border border-neutral-200 rounded-xl p-4 flex flex-col items-center text-center"
        >
          <span className="text-xs text-neutral-400 uppercase tracking-wide">
            {item.label}
          </span>
          <span className="text-base font-medium text-neutral-900 mt-1">
            {item.value}
          </span>
        </div>
      ))}
    </section>
  );
}