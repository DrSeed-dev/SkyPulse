"use client";

import type { Location } from "@/lib/types";

interface FavoritesListProps {
  locations: Location[];
  onSelect: (location: Location) => void;
}

export function FavoritesList({ locations, onSelect }: FavoritesListProps) {
  if (locations.length === 0) return null;

  return (
    <section aria-label="Recent locations" className="w-full max-w-md">
      <h3 className="text-sm font-medium text-neutral-500 mb-2">
        My Locations
      </h3>
      <div className="flex flex-wrap gap-2">
        {locations.map((location) => (
          <button
            key={location.id}
            type="button"
            onClick={() => onSelect(location)}
            className="text-sm px-3 py-1.5 rounded-full bg-white border border-neutral-200 hover:bg-neutral-50 transition text-neutral-700"
          >
            {location.name}
          </button>
        ))}
      </div>
    </section>
  );
}