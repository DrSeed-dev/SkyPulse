# SkyPulse

SkyPulse is a weather site for looking up any city and reading the forecast in one pass: what it feels like now, the next 24 hours, then the week ahead.

Live conditions come from [Open-Meteo](https://open-meteo.com/). There is no API key. Places you open are saved in this browser so you can jump back to them.

## What you see

1. Search a city, or pick a saved place.
2. The hero shows the current temperature, condition, and “feels like.”
3. Humidity, wind, and precipitation sit directly under that.
4. The next 24 hours scroll sideways.
5. The 7-day outlook and a 12-hour temperature trend sit side by side on a wide screen.

The page background shifts with the weather: clear, cloud, fog, rain, snow, or storm.

## Stack

- [Next.js](https://nextjs.org/) App Router
- React
- TypeScript
- Tailwind CSS
- Open-Meteo geocoding and forecast APIs

## How the code is organized

```
app/                  page, layout, and global styles
components/search/    city search
components/weather/   current conditions, hourly, daily, trend
components/favorites/ saved places
components/ui/        shared card and loading skeleton
hooks/                search, selection, and fetch state
lib/api/              Open-Meteo calls, kept out of the UI
lib/                  types, formatting, favorites, weather codes
```

`lib/api/weather.ts` turns the raw forecast into the shapes the UI uses. `lib/weatherCodes.ts` is the only place that maps a weather code to a description and icon. Saved places live in `localStorage` under `skypulse:recent-locations` (five most recent).

## Run it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run lint    # ESLint
npm run build   # production build
npm run start   # serve the production build
```

## Deploy

The app is a standard Next.js project and deploys on [Vercel](https://vercel.com/new) with no environment variables.

From a machine that already has the Vercel CLI and is logged in:

```bash
npm run build
npx vercel
```

Use `npx vercel --prod` when you want the production deployment.

## Sensible next steps

- Pull a fresh forecast for the last saved place when the page loads, so a refresh does not start empty.
- Add unit tests around `transformForecast` and the date helpers.
- Swap the emoji icons in `lib/weatherCodes.ts` for an icon set when you want a more custom look.
