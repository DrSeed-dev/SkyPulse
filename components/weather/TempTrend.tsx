import type { HourlyForecastItem } from "@/lib/types";

interface TempTrendProps {
  hours: HourlyForecastItem[];
}

const WIDTH = 320;
const HEIGHT = 60;
const PADDING = 8;

export function TempTrend({ hours }: TempTrendProps) {
  const upcoming = hours.slice(0, 12);
  if (upcoming.length < 2) return null;

  const temps = upcoming.map((h) => h.temperature);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const range = max - min || 1; // avoid divide-by-zero on flat temps

  const points = upcoming.map((h, i) => {
    const x = PADDING + (i / (upcoming.length - 1)) * (WIDTH - PADDING * 2);
    const y =
      HEIGHT -
      PADDING -
      ((h.temperature - min) / range) * (HEIGHT - PADDING * 2);
    return { x, y };
  });

  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  return (
    <section aria-label="Temperature trend" className="w-full">
      <h3 className="text-sm font-medium text-neutral-500 mb-2">
        Next 12 hours
      </h3>
      <div className="bg-white border border-neutral-200 rounded-xl p-4">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="w-full h-auto"
          role="img"
          aria-label={`Temperature trend from ${Math.round(
            temps[0]
          )}° to ${Math.round(temps[temps.length - 1])}° over the next 12 hours`}
        >
          <path
            d={pathD}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="text-neutral-900"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {points.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={2}
              className="fill-neutral-900"
            />
          ))}
        </svg>
      </div>
    </section>
  );
}