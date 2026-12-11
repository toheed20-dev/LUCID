import Link from 'next/link';
import { buildHref } from '@/lib/search/query';

interface SuggestionChipsProps {
  label: string;
  queries: string[];
  pathname: '/search' | '/ai';
}

export function SuggestionChips({ label, queries, pathname }: SuggestionChipsProps) {
  if (queries.length === 0) return null;

  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap justify-center gap-2">
        {queries.map((query) => (
          <li key={query}>
            <Link
              href={buildHref(pathname, { q: query })}
              className="rounded-full border border-border bg-surface/40 px-4 py-2 text-sm text-muted-foreground transition-colors duration-300 hover:border-accent/50 hover:text-foreground"
            >
              {query}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
