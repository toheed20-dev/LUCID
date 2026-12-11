'use client';

import { Clock, X } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { formatDate, formatDateTime, getDateKey } from '@/lib/format';
import { SEARCH_KIND_LABELS, searchKindHref } from '@/lib/navigation';
import { useLucidStore } from '@/lib/store/lucid-store';
import type { HistoryEntry } from '@/lib/types';

interface HistoryGroup {
  key: string;
  label: string;
  entries: HistoryEntry[];
}

function groupByDay(entries: HistoryEntry[]): HistoryGroup[] {
  const groups = new Map<string, HistoryGroup>();
  for (const entry of entries) {
    const key = getDateKey(entry.createdAt);
    const group = groups.get(key) ?? { key, label: formatDate(entry.createdAt), entries: [] };
    group.entries.push(entry);
    groups.set(key, group);
  }
  return [...groups.values()];
}

export function HistoryPanel() {
  const { state, dispatch } = useLucidStore();
  const { history, preferences } = state;
  const groups = groupByDay(history);

  return (
    <section aria-labelledby="history-title" className="min-w-0 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 id="history-title" className="font-display text-3xl">
            Search history
          </h2>
          <p className="text-sm text-muted-foreground">{history.length} recent searches</p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={history.length === 0}
          onClick={() => dispatch({ type: 'clearHistory' })}
        >
          Clear history
        </Button>
      </div>

      {!preferences.historyEnabled && (
        <p role="status" className="rounded-2xl border border-border bg-surface/60 p-4 text-sm leading-relaxed text-muted-foreground">
          History is paused, so new searches are not recorded. Turn it back on in Settings.
        </p>
      )}

      {history.length === 0 ? (
        <EmptyState
          icon={Clock}
          title="No searches yet"
          description="Searches you run appear here so you can return to them in one tap."
        />
      ) : (
        <div className="space-y-8">
          {groups.map((group) => (
            <div key={group.key} className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground">{group.label}</h3>
              <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface/50">
                {group.entries.map((entry) => (
                  <li key={entry.id} className="flex items-center gap-4 px-5 py-4">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">
                      <Clock className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={searchKindHref(entry.mode, entry.query)}
                        className="block truncate font-medium transition-colors hover:text-accent"
                      >
                        {entry.query}
                      </Link>
                      <p className="text-sm text-muted-foreground">
                        {SEARCH_KIND_LABELS[entry.mode]} · {formatDateTime(entry.createdAt)}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label={`Remove ${entry.query} from history`}
                      onClick={() => dispatch({ type: 'removeHistoryEntry', id: entry.id })}
                    >
                      <X aria-hidden="true" />
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
