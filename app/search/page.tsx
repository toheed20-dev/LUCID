import { Search } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Pagination } from '@/components/search/pagination';
import { ResultFilters } from '@/components/search/result-filters';
import { SearchBar } from '@/components/search/search-bar';
import { SearchTabs } from '@/components/search/search-tabs';
import { SourceSummary } from '@/components/search/source-summary';
import { SuggestionChips } from '@/components/search/suggestion-chips';
import { WebResultCard } from '@/components/search/web-result-card';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';
import { parseSortOrder, parseSourceType, parseTimeRange } from '@/lib/search/params';
import { buildHref, getParam, parsePositiveInt, tokenize, type SearchParamsInput } from '@/lib/search/query';
import { getSuggestedQueries, searchWeb } from '@/lib/search/service';

export const metadata: Metadata = {
  title: 'Search',
};

const RESULTS_PER_PAGE = 8;

export default async function SearchPage({ searchParams }: { searchParams: SearchParamsInput }) {
  const params = await searchParams;
  const query = (getParam(params, 'q') ?? '').trim();
  const sourceType = parseSourceType(getParam(params, 'sourceType'));
  const time = parseTimeRange(getParam(params, 'time'));
  const sort = parseSortOrder(getParam(params, 'sort'));
  const requestedPage = parsePositiveInt(getParam(params, 'page'), 1);

  const response = query
    ? await searchWeb({ query, page: requestedPage, perPage: RESULTS_PER_PAGE, sourceType, time, sort })
    : null;
  const suggestions = response ? [] : (await getSuggestedQueries()).slice(0, 4);
  const terms = tokenize(query);
  const filterParams = {
    q: query || undefined,
    sourceType,
    time: time === 'any' ? undefined : time,
    sort: sort === 'recent' ? 'recent' : undefined,
  };

  return (
    <Container className="space-y-8 py-8 sm:py-12">
      <h1 className="sr-only">{query ? `Results for ${query}` : 'Web search'}</h1>
      <SearchBar key={query} initialQuery={query} initialMode="web" />
      <SearchTabs active="web" query={query} />

      {!response && (
        <EmptyState
          icon={Search}
          title="Search the open web, ranked"
          description="Results are scored for relevance and labelled by source type, so you can judge where information comes from."
        >
          <SuggestionChips label="Suggested searches" queries={suggestions} pathname="/search" />
        </EmptyState>
      )}

      {response && response.total === 0 && (
        <EmptyState
          icon={Search}
          title={`No ranked results for “${query}”`}
          description="Try broader terms, remove a filter, or ask AI for a cited answer."
        >
          <Link href={buildHref('/ai', { q: query })} className={buttonVariants()}>
            Ask AI instead
          </Link>
        </EmptyState>
      )}

      {response && response.total > 0 && (
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12">
          <div className="min-w-0 space-y-6">
            <p className="text-base text-muted-foreground" aria-live="polite">
              About <span className="tabular-nums text-foreground">{response.total}</span> results for{' '}
              <span className="text-foreground">“{query}”</span>
            </p>
            <ResultFilters
              query={query}
              sourceType={sourceType}
              time={time}
              sort={sort}
              counts={response.facets.sourceTypes}
            />
            <ol className="space-y-4">
              {response.results.map((result, index) => (
                <li key={result.id}>
                  <WebResultCard
                    result={result}
                    rank={(response.page - 1) * response.perPage + index + 1}
                    terms={terms}
                  />
                </li>
              ))}
            </ol>
            <Pagination
              basePath="/search"
              params={filterParams}
              page={response.page}
              pageCount={response.pageCount}
            />
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <SourceSummary facets={response.facets} total={response.total} />
          </aside>
        </div>
      )}
    </Container>
  );
}
