"use client";

import type { Location } from "@/lib/types";

interface SearchResultsProps {
  results: Location[];
  onSelect: (location: Location) => void;
  isLoading: boolean;
  error: string | null;
  hasSearched: boolean;
}

export function SearchResults({
  results,
  onSelect,
  isLoading,
  error,
  hasSearched,
}: SearchResultsProps) {
  if (isLoading) {
    return (
      <p className="mt-2 px-1 text-sm text-sky-100/70">Searching locations…</p>
    );
  }

  if (error) {
    return (
      <p className="mt-2 px-1 text-sm text-rose-200" role="alert">
        {error}
      </p>
    );
  }

  if (hasSearched && results.length === 0) {
    return (
      <p className="mt-2 px-1 text-sm text-sky-100/70">
        No locations found. Try a different search.
      </p>
    );
  }

  if (results.length === 0) return null;

  return (
    <ul className="absolute left-0 right-0 z-40 mt-2 overflow-hidden rounded-2xl border border-white/15 bg-slate-950/90 shadow-2xl backdrop-blur-xl divide-y divide-white/10">
      {results.map((location) => (
        <li key={location.id}>
          <button
            type="button"
            onClick={() => onSelect(location)}
            className="flex w-full flex-col px-4 py-3 text-left transition hover:bg-white/10"
          >
            <span className="font-medium text-white">{location.name}</span>
            <span className="text-sm text-white/55">
              {[location.admin1, location.country].filter(Boolean).join(", ")}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
