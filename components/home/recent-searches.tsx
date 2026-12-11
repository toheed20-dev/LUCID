'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { SEARCH_KIND_LABELS, searchKindHref } from '@/lib/navigation';
import { formatDateTime } from '@/lib/format';
import { useLucidStore } from '@/lib/store/lucid-store';

const RECENT_LIMIT = 5;

export function RecentSearches() {
  const { state } = useLucidStore();
  const recent = state.history.slice(0, RECENT_LIMIT);

  if (!state.preferences.historyEnabled || recent.length === 0) return null;

  return (
    <section aria-labelledby="recent-searches-title" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="recent-searches-title" className="font-display text-3xl">
          Recent searches
        </h2>
        <Link href="/profile" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          View full history
        </Link>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {recent.map((entry) => (
          <li key={entry.id}>
            <Link
              href={searchKindHref(entry.mode, entry.query)}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface/50 px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
            >
              <span className="min-w-0">
                <span className="block truncate font-medium">{entry.query}</span>
                <span className="block text-sm text-muted-foreground">
                  {SEARCH_KIND_LABELS[entry.mode]} · {formatDateTime(entry.createdAt)}
                </span>
              </span>
              <ArrowUpRight
                className="size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
