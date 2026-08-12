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
      <div className="mt-2 text-sm text-neutral-500 px-1">
        Searching locations…
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-2 text-sm text-red-600 px-1" role="alert">
        {error}
      </div>
    );
  }

  if (hasSearched && results.length === 0) {
    return (
      <div className="mt-2 text-sm text-neutral-500 px-1">
        No locations found. Try a different search.
      </div>
    );
  }

  if (results.length === 0) return null;

  return (
    <ul className="mt-2 bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-sm divide-y divide-neutral-100">
      {results.map((location) => (
        <li key={location.id}>
          <button
            type="button"
            onClick={() => onSelect(location)}
            className="w-full text-left px-4 py-3 hover:bg-neutral-50 transition flex flex-col"
          >
            <span className="font-medium text-neutral-900">
              {location.name}
            </span>
            <span className="text-sm text-neutral-500">
              {[location.admin1, location.country].filter(Boolean).join(", ")}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}