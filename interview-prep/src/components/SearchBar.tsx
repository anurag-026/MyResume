import { Search, X, Filter } from 'lucide-react';
import type { FilterType } from '../types';

interface SearchBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  resultCount: number;
  totalCount: number;
}

const filters: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'starred', label: '★ Frequent' },
  { id: 'trap', label: 'Trap' },
  { id: 'no-answer', label: 'No answer' },
];

export function SearchBar({
  query,
  onQueryChange,
  filter,
  onFilterChange,
  resultCount,
  totalCount,
}: SearchBarProps) {
  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search questions, answers, topics..."
          className="w-full pl-10 pr-10 py-2.5 bg-surface-raised border border-border rounded-xl text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
        />
        {query && (
          <button
            onClick={() => onQueryChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-md text-text-muted hover:text-text hover:bg-surface-overlay transition-colors"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Filter className="w-3.5 h-3.5 text-text-muted shrink-0" />
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => onFilterChange(f.id)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
              filter === f.id
                ? 'bg-accent text-white shadow-sm shadow-accent/30'
                : 'bg-surface-overlay text-text-muted hover:text-text hover:bg-border/50'
            }`}
          >
            {f.label}
          </button>
        ))}
        <span className="ml-auto text-xs text-text-muted tabular-nums">
          {resultCount === totalCount
            ? `${totalCount} questions`
            : `${resultCount} of ${totalCount}`}
        </span>
      </div>
    </div>
  );
}
