"use client";

import { useState, type FormEvent } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [value, setValue] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed.length < 2) return;
    onSearch(trimmed);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full" role="search">
      <label htmlFor="city-search" className="sr-only">
        Search for a city
      </label>
      <div className="flex items-center gap-2 bg-white border border-neutral-200 rounded-xl px-4 py-2.5 shadow-sm focus-within:ring-2 focus-within:ring-neutral-900 transition">
        <input
          id="city-search"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search for a city..."
          className="flex-1 outline-none bg-transparent text-neutral-900 placeholder:text-neutral-400"
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={isLoading || value.trim().length < 2}
          className="text-sm font-medium px-3 py-1.5 rounded-lg bg-neutral-900 text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-800 transition"
        >
          {isLoading ? "Searching…" : "Search"}
        </button>
      </div>
    </form>
  );
}