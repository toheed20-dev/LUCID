'use client';

import { useRouter } from 'next/navigation';
import { getSourceTypeLabel } from '@/components/search/source-type-badge';
import { buildHref } from '@/lib/search/query';
import { SOURCE_TYPES, type SortOrder, type SourceType, type TimeRange } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ResultFiltersProps {
  query: string;
  sourceType?: SourceType;
  time: TimeRange;
  sort: SortOrder;
  counts: Record<SourceType, number>;
}

const TIME_OPTIONS: { value: TimeRange; label: string }[] = [
  { value: 'any', label: 'Any time' },
  { value: 'day', label: 'Past 24 hours' },
  { value: 'week', label: 'Past week' },
  { value: 'year', label: 'Past year' },
];

const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: 'relevance', label: 'Best match' },
  { value: 'recent', label: 'Most recent' },
];

export function ResultFilters({ query, sourceType, time, sort, counts }: ResultFiltersProps) {
  const router = useRouter();

  function navigate(next: { sourceType?: SourceType; time: TimeRange; sort: SortOrder }) {
    router.push(
      buildHref('/search', {
        q: query,
        sourceType: next.sourceType,
        time: next.time === 'any' ? undefined : next.time,
        sort: next.sort === 'recent' ? 'recent' : undefined,
      }),
    );
  }

  const selectClass =
    'h-11 rounded-xl border border-input bg-surface/60 px-3 text-base text-foreground transition-colors hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none';

  return (
    <div className="flex flex-col gap-4">
      <div role="group" aria-label="Filter by source type" className="flex flex-wrap gap-2">
        <FilterButton
          label="All sources"
          pressed={!sourceType}
          onClick={() => navigate({ time, sort })}
        />
        {SOURCE_TYPES.map((type) => (
          <FilterButton
            key={type}
            label={`${getSourceTypeLabel(type)}`}
            count={counts[type]}
            pressed={sourceType === type}
            onClick={() => navigate({ sourceType: type, time, sort })}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          Time
          <select
            className={selectClass}
            value={time}
            onChange={(event) => navigate({ sourceType, time: event.target.value as TimeRange, sort })}
          >
            {TIME_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          Sort
          <select
            className={selectClass}
            value={sort}
            onChange={(event) => navigate({ sourceType, time, sort: event.target.value as SortOrder })}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}

function FilterButton({
  label,
  count,
  pressed,
  onClick,
}: {
  label: string;
  count?: number;
  pressed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all duration-300',
        pressed
          ? 'border-transparent bg-accent text-accent-foreground shadow-[0_0_30px_-8px_var(--glow)]'
          : 'border-border bg-surface/50 text-muted-foreground hover:border-accent/50 hover:text-foreground',
      )}
    >
      {label}
      {typeof count === 'number' && <span className="tabular-nums opacity-80">{count}</span>}
    </button>
  );
}
