import { getSourceTypeLabel } from '@/components/search/source-type-badge';
import { Monogram } from '@/components/ui/monogram';
import { SOURCE_TYPES, type WebSearchResponse } from '@/lib/types';

interface SourceSummaryProps {
  facets: WebSearchResponse['facets'];
  total: number;
}

export function SourceSummary({ facets, total }: SourceSummaryProps) {
  const topDomains = facets.domains.slice(0, 5);

  return (
    <section aria-labelledby="source-summary-title" className="space-y-6 rounded-2xl border border-border bg-surface/60 p-5">
      <div className="space-y-1">
        <h2 id="source-summary-title" className="font-display text-2xl">
          Source information
        </h2>
        <p className="text-sm text-muted-foreground">Across {total} matching results</p>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Source mix</h3>
        <ul className="space-y-3">
          {SOURCE_TYPES.map((type) => {
            const count = facets.sourceTypes[type];
            const share = total > 0 ? Math.round((count / total) * 100) : 0;
            return (
              <li key={type} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span>{getSourceTypeLabel(type)}</span>
                  <span className="tabular-nums text-muted-foreground">{count}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                  <div className="h-full rounded-full bg-brand-gradient transition-all duration-700" style={{ width: `${share}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {topDomains.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Top domains</h3>
          <ul className="space-y-2">
            {topDomains.map((entry) => (
              <li key={entry.domain} className="flex items-center gap-3">
                <Monogram label={entry.domain} size="sm" />
                <span className="min-w-0 flex-1 truncate text-sm">{entry.domain}</span>
                <span className="tabular-nums text-sm text-muted-foreground">{entry.count}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
