
import { Clock } from 'lucide-react';
import { HighlightText } from '@/components/search/highlight-text';
import { SaveButton } from '@/components/search/save-button';
import { SourceTypeBadge } from '@/components/search/source-type-badge';
import { Monogram } from '@/components/ui/monogram';
import { formatDate, formatReadingTime } from '@/lib/format';
import { buildHref } from '@/lib/search/query';
import type { WebResult } from '@/lib/types';
import Link from 'next/link';

interface WebResultCardProps {
  result: WebResult;
  rank: number;
  terms: string[];
}

export function WebResultCard({ result, rank, terms }: WebResultCardProps) {
  const path = new URL(result.url).pathname
    .split('/')
    .filter(Boolean)
    .slice(0, 3)
    .join(' › ');

  return (
    <article className="lucid-card-pad motion-rise group rounded-2xl border border-border bg-surface/70 transition-all duration-500 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface-raised/70 hover:shadow-[0_24px_60px_-40px_var(--glow)]">
      <div className="flex items-start gap-4">
        <Monogram label={result.domain} size="md" className="hidden sm:inline-flex" />

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm text-muted-foreground">
            <span className="font-medium text-foreground/90">
              {result.domain}
            </span>

            {path && (
              <span className="source-details min-w-0 truncate">
                <span aria-hidden="true">› </span>
                {path}
              </span>
            )}

            <SourceTypeBadge type={result.sourceType} />
            <span className="ml-auto text-sm tabular-nums">#{rank}</span>
          </div>

          <h3 className="font-display text-2xl leading-snug text-pretty">
            <a
              href={result.url}
              className="rounded-sm underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {result.title}
            </a>
          </h3>

          <p className="text-base leading-relaxed text-pretty text-muted-foreground">
            <HighlightText text={result.snippet} terms={terms} />
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <ul className="flex flex-wrap gap-2">
              {result.tags.slice(0, 3).map((tag) => (
                <li key={tag}>
                  <Link
                    href={buildHref('/search', { q: tag })}
                    className="rounded-full border border-border px-2.5 py-0.5 text-sm text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    #{tag}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4" aria-hidden="true" />
                {formatReadingTime(result.readingMinutes)}
              </span>

              <span className="source-details">
                Updated {formatDate(result.updatedAt)}
              </span>

              <SaveButton
                item={{
                  kind: 'source',
                  refId: result.id,
                  title: result.title,
                  url: result.url,
                  domain: result.domain,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
