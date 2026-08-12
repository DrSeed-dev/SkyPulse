"use client";

import { useEffect, useState } from "react";
import { SearchBar } from "@/components/search/SearchBar";
import { SearchResults } from "@/components/search/SearchResults";
import { CurrentWeather } from "@/components/weather/CurrentWeather";
import { WeatherDetails } from "@/components/weather/WeatherDetails";
import { HourlyForecast } from "@/components/weather/HourlyForecast";
import { DailyForecast } from "@/components/weather/DailyForecast";
import { TempTrend } from "@/components/weather/TempTrend";
import { FavoritesList } from "@/components/favorites/FavoritesList";
import { Skeleton } from "@/components/ui/Skeleton";
import { searchLocations } from "@/lib/api/geocoding";
import { getWeather } from "@/lib/api/weather";
import { getSavedLocations, saveLocation } from "@/lib/favorites";
import type { Location, WeatherData } from "@/lib/types";

export default function Home() {
  const [results, setResults] = useState<Location[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const [selectedLocation, setSelectedLocation] = useState<Location | null>(
    null
  );
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isWeatherLoading, setIsWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState<string | null>(null);

  const [savedLocations, setSavedLocations] = useState<Location[]>([]);

  useEffect(() => {
    setSavedLocations(getSavedLocations());
  }, []);

  async function handleSearch(query: string) {
    setIsSearching(true);
    setSearchError(null);
    setHasSearched(true);

    try {
      const locations = await searchLocations(query);
      setResults(locations);
    } catch {
      setSearchError("Something went wrong while searching. Please try again.");
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  }

  async function handleSelect(location: Location) {
    setSelectedLocation(location);
    setResults([]);
    setHasSearched(false);

    setIsWeatherLoading(true);
    setWeatherError(null);
    setWeather(null);

    try {
      const data = await getWeather(location);
      setWeather(data);
      setSavedLocations(saveLocation(location));
    } catch {
      setWeatherError("Couldn't load weather for this location. Please try again.");
    } finally {
      setIsWeatherLoading(false);
    }
  }

  return (
    <main className="flex-1 flex flex-col items-center px-4 sm:px-6 py-10 max-w-5xl mx-auto w-full gap-8">
      <div className="text-center">
        <h1 className="text-2xl font-semibold tracking-tight">SkyPulse</h1>
        <p className="text-neutral-500 mt-1">
          Real-time weather, beautifully presented.
        </p>
      </div>

      <div className="w-full max-w-md flex flex-col gap-4 items-center">
        <div className="w-full">
          <SearchBar onSearch={handleSearch} isLoading={isSearching} />
          <SearchResults
            results={results}
            onSelect={handleSelect}
            isLoading={isSearching}
            error={searchError}
            hasSearched={hasSearched}
          />
        </div>

        <FavoritesList locations={savedLocations} onSelect={handleSelect} />
      </div>

      {isWeatherLoading && (
        <div className="w-full max-w-md flex flex-col gap-4">
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      )}

      {weatherError && (
        <p className="text-sm text-red-600" role="alert">
          {weatherError}
        </p>
      )}

      {weather && selectedLocation && !isWeatherLoading && (
        <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Main column: current conditions, trend, hourly */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <CurrentWeather location={selectedLocation} current={weather.current} />
            <TempTrend hours={weather.hourly} />
            <HourlyForecast hours={weather.hourly} />
          </div>

          {/* Sidebar column: details + 7-day, stacks below on mobile/tablet */}
          <div className="flex flex-col gap-6">
            <WeatherDetails current={weather.current} />
            <DailyForecast days={weather.daily} />
          </div>
        </div>
      )}
    </main>
  );
}