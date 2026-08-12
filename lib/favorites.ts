import type { Location } from "@/lib/types";

const STORAGE_KEY = "skypulse:recent-locations";
const MAX_LOCATIONS = 5;

export function getSavedLocations(): Location[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Location[];
  } catch {
    return [];
  }
}

export function saveLocation(location: Location): Location[] {
  const existing = getSavedLocations().filter((l) => l.id !== location.id);
  const updated = [location, ...existing].slice(0, MAX_LOCATIONS);

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // localStorage unavailable (private browsing, quota, etc.) — fail silently
  }

  return updated;
}