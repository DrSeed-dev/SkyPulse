import type { Location } from "@/lib/types";

const STORAGE_KEY = "skypulse:recent-locations";
const MAX_LOCATIONS = 5;
const EMPTY_LOCATIONS: Location[] = [];

let cached: Location[] | null = null;
const listeners = new Set<() => void>();

function readFromStorage(): Location[] {
  if (typeof window === "undefined") return EMPTY_LOCATIONS;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_LOCATIONS;
    const parsed = JSON.parse(raw) as Location[];
    return parsed.length === 0 ? EMPTY_LOCATIONS : parsed;
  } catch {
    return EMPTY_LOCATIONS;
  }
}

function persist(next: Location[]): Location[] {
  cached = next;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // localStorage unavailable (private browsing, quota, etc.) — fail silently
  }

  listeners.forEach((listener) => listener());
  return next;
}

export function getSavedLocations(): Location[] {
  if (cached !== null) return cached;
  cached = readFromStorage();
  return cached;
}

export function getSavedLocationsServerSnapshot(): Location[] {
  return EMPTY_LOCATIONS;
}

export function subscribeSavedLocations(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function saveLocation(location: Location): Location[] {
  const existing = getSavedLocations().filter((item) => item.id !== location.id);
  const updated = [location, ...existing].slice(0, MAX_LOCATIONS);
  return persist(updated);
}

export function removeLocation(id: number): Location[] {
  const updated = getSavedLocations().filter((location) => location.id !== id);
  return persist(updated.length === 0 ? EMPTY_LOCATIONS : updated);
}
