import type { GeocodingResponse, Location } from "@/lib/types";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

/**
 * Searches Open-Meteo's geocoding API for locations matching a query string.
 * Returns an empty array if there are no matches or the query is too short.
 */
export async function searchLocations(query: string): Promise<Location[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const url = new URL(GEOCODING_URL);
  url.searchParams.set("name", trimmed);
  url.searchParams.set("count", "5");
  url.searchParams.set("language", "en");
  url.searchParams.set("format", "json");

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Geocoding request failed: ${response.status}`);
  }

  const data: GeocodingResponse = await response.json();

  if (!data.results) return [];

  return data.results.map((result) => ({
    id: result.id,
    name: result.name,
    country: result.country,
    admin1: result.admin1,
    latitude: result.latitude,
    longitude: result.longitude,
    timezone: result.timezone,
  }));
}