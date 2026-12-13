"use client";

import type { Location } from "@/lib/types";

interface FavoritesListProps {
  locations: Location[];
  onSelect: (location: Location) => void;
  onRemove: (id: number) => void;
}

export function FavoritesList({
  locations,
  onSelect,
  onRemove,
}: FavoritesListProps) {
  if (locations.length === 0) return null;

  return (
    <section aria-label="Recent locations" className="w-full">
      <h2 className="mb-2 text-xs font-medium uppercase tracking-[0.22em] text-white/45">
        Saved places
      </h2>
      <div className="flex flex-wrap gap-2">
        {locations.map((location) => (
          <div
            key={location.id}
            className="inline-flex items-center rounded-full border border-white/15 bg-white/10"
          >
            <button
              type="button"
              onClick={() => onSelect(location)}
              className="py-1.5 pl-3 pr-1 text-sm text-white/90 transition hover:text-white"
            >
              {location.name}
            </button>
            <button
              type="button"
              onClick={() => onRemove(location.id)}
              aria-label={`Remove ${location.name}`}
              className="px-2 py-1.5 text-sm leading-none text-white/45 transition hover:text-white"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
