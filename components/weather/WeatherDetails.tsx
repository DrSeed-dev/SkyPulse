import { windDirectionLabel } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import type { CurrentWeather } from "@/lib/types";

interface WeatherDetailsProps {
  current: CurrentWeather;
}

export function WeatherDetails({ current }: WeatherDetailsProps) {
  const items: { label: string; value: string; detail?: string }[] = [
    { label: "Humidity", value: `${Math.round(current.humidity)}%` },
    {
      label: "Wind",
      value: `${Math.round(current.windSpeed)} km/h`,
      detail: windDirectionLabel(current.windDirection),
    },
    {
      label: "Precipitation",
      value: `${current.precipitation.toFixed(1)} mm`,
    },
  ];

  return (
    <Card
      as="section"
      label="Weather details"
      className="grid grid-cols-3 divide-x divide-white/10"
    >
      {items.map((item) => (
        <div key={item.label} className="px-3 py-4 text-center sm:px-5 sm:py-5">
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/45">
            {item.label}
          </span>
          <span className="mt-1 block text-lg font-semibold text-white sm:text-xl">
            {item.value}
          </span>
          {item.detail && (
            <span className="mt-0.5 block text-xs text-sky-100/70">{item.detail}</span>
          )}
        </div>
      ))}
    </Card>
  );
}
