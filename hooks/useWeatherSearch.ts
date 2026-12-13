"use client";

import { useState, useSyncExternalStore } from "react";
import { searchLocations } from "@/lib/api/geocoding";
import { getWeather } from "@/lib/api/weather";
import {
  getSavedLocations,
  getSavedLocationsServerSnapshot,
  removeLocation,
  saveLocation,
  subscribeSavedLocations,
} from "@/lib/favorites";
import type { Location, WeatherData } from "@/lib/types";

export function useWeatherSearch() {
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

  const savedLocations = useSyncExternalStore(
    subscribeSavedLocations,
    getSavedLocations,
    getSavedLocationsServerSnapshot
  );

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
      saveLocation(location);
    } catch {
      setWeatherError(
        "Couldn't load weather for this location. Please try again."
      );
    } finally {
      setIsWeatherLoading(false);
    }
  }

  function handleRemove(id: number) {
    removeLocation(id);
  }

  return {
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
  };
}
