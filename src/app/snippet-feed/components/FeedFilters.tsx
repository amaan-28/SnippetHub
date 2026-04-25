'use client';

import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { type Language } from '@/lib/snippetData';

interface FeedFiltersProps {
  searchQuery: string;
  onSearchChange: (v: string) => void;
  selectedLanguage: Language | 'All';
  onLanguageChange: (v: Language | 'All') => void;
  sortBy: 'votes' | 'newest';
  onSortChange: (v: 'votes' | 'newest') => void;
  languages: Language[];
  resultCount: number;
}

export default function FeedFilters({
  searchQuery,
  onSearchChange,
  selectedLanguage,
  onLanguageChange,
  sortBy,
  onSortChange,
  languages,
  resultCount,
}: FeedFiltersProps) {
  return (
    <div className="space-y-3">
      {/* Search + sort row */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search snippets, authors, code..."
            className="w-full rounded-xl border border-zinc-800/80 bg-[hsl(222,16%,8%)] py-2.5 pl-10 pr-4 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/15 transition-all duration-200"
          />
        </div>
        <div className="flex items-center gap-1 rounded-xl border border-zinc-800/80 bg-[hsl(222,16%,8%)] p-1">
          <SlidersHorizontal size={13} className="ml-1.5 text-zinc-600 shrink-0" />
          {(['votes', 'newest'] as const).map((opt) => (
            <button
              key={`sort-${opt}`}
              onClick={() => onSortChange(opt)}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-150 ${
                sortBy === opt
                  ? 'bg-zinc-700 text-zinc-100 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {opt === 'votes' ? '🔥 Top Voted' : '✨ Newest'}
            </button>
          ))}
        </div>
      </div>

      {/* Language filter chips */}
      <div className="flex flex-wrap gap-1.5 items-center">
        {(['All', ...languages] as (Language | 'All')[]).map((lang) => (
          <button
            key={`chip-${lang}`}
            onClick={() => onLanguageChange(lang)}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all duration-150 ${
              selectedLanguage === lang
                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/25 ring-1 ring-emerald-400/30'
                : 'bg-zinc-800/80 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200 ring-1 ring-zinc-700/50'
            }`}
          >
            {lang}
          </button>
        ))}
        <span className="ml-auto text-xs font-medium text-zinc-600 tabular-nums">
          {resultCount} snippet{resultCount !== 1 ? 's' : ''}
        </span>
      </div>
    </div>
  );
}