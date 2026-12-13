import { getUpcomingHours } from "@/lib/forecast";
import { formatHour } from "@/lib/format";
import { Card } from "@/components/ui/Card";
import type { HourlyForecastItem } from "@/lib/types";

interface TempTrendProps {
  hours: HourlyForecastItem[];
}

const WIDTH = 320;
const HEIGHT = 96;
const PADDING = 10;

export function TempTrend({ hours }: TempTrendProps) {
  const upcoming = getUpcomingHours(hours, 12);
  if (upcoming.length < 2) return null;

  const temps = upcoming.map((hour) => hour.temperature);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const range = max - min || 1;

  const points = upcoming.map((hour, index) => {
    const x =
      PADDING + (index / (upcoming.length - 1)) * (WIDTH - PADDING * 2);
    const y =
      HEIGHT -
      PADDING -
      ((hour.temperature - min) / range) * (HEIGHT - PADDING * 2);
    return { x, y };
  });

  const line = points
    .map((point, index) =>
      `${index === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`
    )
    .join(" ");
  const first = points[0];
  const last = points[points.length - 1];
  const area = `${line} L ${last.x.toFixed(1)} ${HEIGHT} L ${first.x.toFixed(1)} ${HEIGHT} Z`;

  return (
    <Card as="section" label="Temperature trend" className="px-4 py-4 sm:px-5">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-white/45">
          Next 12 hours
        </h3>
        <p className="text-xs text-white/55">
          {formatHour(upcoming[0].time)} – {formatHour(upcoming[upcoming.length - 1].time)}
        </p>
      </div>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-24 w-full"
        role="img"
        aria-label={`Temperature trend from ${Math.round(temps[0])}° to ${Math.round(temps[temps.length - 1])}° over the next 12 hours`}
      >
        <defs>
          <linearGradient id="temp-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#temp-area)" />
        <path
          d={line}
          fill="none"
          stroke="#e0f2fe"
          strokeWidth={2.25}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={first.x} cy={first.y} r={3.5} fill="#e0f2fe" />
        <circle cx={last.x} cy={last.y} r={3.5} fill="#fde68a" />
      </svg>
      <div className="mt-2 flex justify-between text-sm font-medium text-white">
        <span>{Math.round(temps[0])}°</span>
        <span className="text-white/45">
          {Math.round(min)}° – {Math.round(max)}°
        </span>
        <span>{Math.round(temps[temps.length - 1])}°</span>
      </div>
    </Card>
  );
}
