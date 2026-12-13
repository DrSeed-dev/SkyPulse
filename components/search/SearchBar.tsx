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
      <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3 py-2 shadow-sm backdrop-blur-xl transition focus-within:border-sky-300/60 focus-within:ring-2 focus-within:ring-sky-300/40">
        <svg
          viewBox="0 0 20 20"
          aria-hidden="true"
          className="ml-1 h-4 w-4 shrink-0 text-sky-100/70"
        >
          <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12.5 12.5 17 17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <input
          id="city-search"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search any city"
          className="flex-1 bg-transparent py-1.5 text-sm text-white outline-none placeholder:text-white/40"
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={isLoading || value.trim().length < 2}
          className="rounded-xl bg-white px-3.5 py-1.5 text-sm font-medium text-slate-950 transition hover:bg-sky-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isLoading ? "Searching…" : "Search"}
        </button>
      </div>
    </form>
  );
}
