"use client";

import { SearchBar } from "@/components/search/SearchBar";
import { SearchResults } from "@/components/search/SearchResults";
import { CurrentWeather } from "@/components/weather/CurrentWeather";
import { WeatherDetails } from "@/components/weather/WeatherDetails";
import { HourlyForecast } from "@/components/weather/HourlyForecast";
import { DailyForecast } from "@/components/weather/DailyForecast";
import { TempTrend } from "@/components/weather/TempTrend";
import { FavoritesList } from "@/components/favorites/FavoritesList";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { useWeatherSearch } from "@/hooks/useWeatherSearch";
import { getSkyMood } from "@/lib/sky";

export default function Home() {
  const {
    results,
    isSearching,
    searchError,
    hasSearched,
    selectedLocation,
    weather,
    isWeatherLoading,
    weatherError,
    savedLocations,
    handleSearch,
    handleSelect,
    handleRemove,
  } = useWeatherSearch();

  const mood = weather ? getSkyMood(weather.current.weatherCode) : "idle";
  const showForecast = Boolean(weather && selectedLocation && !isWeatherLoading);

  return (
    <div data-mood={mood} className="sky-shell flex min-h-full flex-1 flex-col">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/35 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="shrink-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-sky-100/70">
              Live forecast
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-white">
              SkyPulse
            </h1>
          </div>
          <div className="relative w-full lg:ml-auto lg:max-w-xl">
            <SearchBar onSearch={handleSearch} isLoading={isSearching} />
            <SearchResults
              results={results}
              onSelect={handleSelect}
              isLoading={isSearching}
              error={searchError}
              hasSearched={hasSearched}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-4 py-6 sm:px-6 sm:py-8">
        <FavoritesList
          locations={savedLocations}
          onSelect={handleSelect}
          onRemove={handleRemove}
        />

        {isWeatherLoading && (
          <div className="flex flex-col gap-5" aria-busy="true" aria-live="polite">
            <Skeleton className="h-56 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
        )}

        {weatherError && (
          <p
            className="rounded-2xl border border-rose-300/30 bg-rose-500/15 px-4 py-3 text-sm text-rose-100"
            role="alert"
          >
            {weatherError}
          </p>
        )}

        {!showForecast && !isWeatherLoading && !weatherError && (
          <Card className="px-6 py-16 text-center sm:px-10">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-sky-100/70">
              Open sky
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Look up any city.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-white/60">
              Current conditions come first, then the next 24 hours, then the
              week. Search above, or reopen a saved place.
            </p>
          </Card>
        )}

        {showForecast && weather && selectedLocation && (
          <>
            <CurrentWeather location={selectedLocation} current={weather.current} />
            <WeatherDetails current={weather.current} />
            <HourlyForecast hours={weather.hourly} />
            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <DailyForecast days={weather.daily} />
              </div>
              <div className="lg:col-span-2">
                <TempTrend hours={weather.hourly} />
              </div>
            </div>
          </>
        )}
      </main>

      <footer className="mx-auto w-full max-w-6xl px-4 py-6 text-xs text-white/40 sm:px-6">
        Conditions from Open-Meteo. Saved places stay in this browser.
      </footer>
    </div>
  );
}
