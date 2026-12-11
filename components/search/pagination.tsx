import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { buildHref } from '@/lib/search/query';
import { cn } from '@/lib/utils';

interface PaginationProps {
  basePath: string;
  params: Record<string, string | undefined>;
  page: number;
  pageCount: number;
}

const WINDOW_SIZE = 5;

export function Pagination({ basePath, params, page, pageCount }: PaginationProps) {
  if (pageCount <= 1) return null;

  const hrefFor = (target: number) => buildHref(basePath, { ...params, page: target > 1 ? target : undefined });
  const start = Math.max(1, Math.min(page - Math.floor(WINDOW_SIZE / 2), pageCount - WINDOW_SIZE + 1));
  const end = Math.min(pageCount, start + WINDOW_SIZE - 1);
  const pages = Array.from({ length: end - start + 1 }, (_, index) => start + index);

  const navButton =
    'inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface/60 transition-colors hover:border-primary/50 hover:text-foreground';

  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-2 pt-4">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} rel="prev" aria-label="Previous page" className={navButton}>
          <ChevronLeft className="size-5" aria-hidden="true" />
        </Link>
      ) : (
        <span aria-hidden="true" className={cn(navButton, 'opacity-40')}>
          <ChevronLeft className="size-5" />
        </span>
      )}

      {pages.map((target) => {
        const current = target === page;
        return (
          <Link
            key={target}
            href={hrefFor(target)}
            aria-current={current ? 'page' : undefined}
            aria-label={`Page ${target}`}
            className={cn(
              'inline-flex size-11 items-center justify-center rounded-xl text-base tabular-nums transition-colors',
              current
                ? 'bg-primary text-primary-foreground shadow-[0_0_24px_-6px_var(--glow)]'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            {target}
          </Link>
        );
      })}

      {page < pageCount ? (
        <Link href={hrefFor(page + 1)} rel="next" aria-label="Next page" className={navButton}>
          <ChevronRight className="size-5" aria-hidden="true" />
        </Link>
      ) : (
        <span aria-hidden="true" className={cn(navButton, 'opacity-40')}>
          <ChevronRight className="size-5" />
        </span>
      )}
    </nav>
  );
}
