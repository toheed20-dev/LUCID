import { SearchX, Sparkles } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { AiAnswerView } from '@/components/ai/ai-answer';
import { AiSourceList } from '@/components/ai/ai-source-list';
import { FollowUpQuestions } from '@/components/ai/follow-up-questions';
import { SearchBar } from '@/components/search/search-bar';
import { SearchTabs } from '@/components/search/search-tabs';
import { SuggestionChips } from '@/components/search/suggestion-chips';
import { buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';
import { SectionHeader } from '@/components/ui/section-header';
import { buildHref, getParam, type SearchParamsInput } from '@/lib/search/query';
import { getAiAnswer, getSuggestedQueries } from '@/lib/search/service';

export const metadata: Metadata = {
  title: 'AI search',
};

export default async function AiPage({ searchParams }: { searchParams: SearchParamsInput }) {
  const params = await searchParams;
  const query = (getParam(params, 'q') ?? '').trim();
  const answer = query ? await getAiAnswer(query) : null;
  const suggestions = query ? [] : (await getSuggestedQueries()).slice(0, 4);

  return (
    <Container className="space-y-10 py-8 sm:py-12">
      <SectionHeader
        as="h1"
        eyebrow="AI search"
        title="Answers you can trace"
        description="Every claim is linked to a source you can open, save, or challenge with a follow-up question."
      />
      <SearchBar key={query} initialQuery={query} initialMode="ai" />
      <SearchTabs active="ai" query={query} />

      {!query && (
        <EmptyState icon={Sparkles} title="Ask a question" description="Try one of these, or type your own.">
          <SuggestionChips label="Suggested questions" queries={suggestions} pathname="/ai" />
        </EmptyState>
      )}

      {query && !answer && (
        <EmptyState
          icon={SearchX}
          title="No cited answer yet"
          description={`LUCID could not find sources for “${query}”. Try a broader question, or search the web instead.`}
        >
          <Link href={buildHref('/search', { q: query })} className={buttonVariants({ variant: 'outline' })}>
            Search the web
          </Link>
        </EmptyState>
      )}

      {answer && (
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
          <div className="min-w-0 space-y-12">
            <AiAnswerView answer={answer} />
            <FollowUpQuestions questions={answer.followUps} />
          </div>
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <AiSourceList sources={answer.sources} />
          </aside>
        </div>
      )}
    </Container>
  );
}
