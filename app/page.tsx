import { LensGrid } from '@/components/home/lens-grid';
import { RecentSearches } from '@/components/home/recent-searches';
import { SearchBar } from '@/components/search/search-bar';
import { SuggestionChips } from '@/components/search/suggestion-chips';
import { Container } from '@/components/ui/container';
import { SectionHeader } from '@/components/ui/section-header';
import { getSuggestedQueries } from '@/lib/search/service';

export default async function HomePage() {
  const suggestions = (await getSuggestedQueries()).slice(0, 4);

  return (
    <>
      <section className="isolate">
        <Container className="flex flex-col items-center pt-12 pb-16 text-center sm:pt-20">
          <p className="motion-fade text-sm font-medium tracking-[0.24em] text-muted-foreground uppercase">
            Knowledge, made legible
          </p>
          <h1 className="motion-rise mt-5 font-sans text-6xl font-semibold tracking-[0.3em] text-foreground sm:text-8xl">
            LUCID
          </h1>
          <p
            className="motion-rise mt-5 font-display text-3xl leading-tight text-balance sm:text-4xl"
            style={{ animationDelay: '120ms' }}
          >
            Turning Information into <em className="text-brand-gradient">Clarity</em>
          </p>
          <p
            className="motion-rise mt-4 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground"
            style={{ animationDelay: '200ms' }}
          >
            Ranked sources, cited answers, and a map of ideas, in one calm place.
          </p>

          <div className="motion-rise mt-10 w-full" style={{ animationDelay: '280ms' }}>
            <SearchBar variant="hero" />
          </div>

          <p className="mt-4 hidden text-sm text-muted-foreground sm:block">
            Press <kbd className="rounded-md border border-border px-1.5 py-0.5 font-mono">/</kbd> anywhere to focus search.
          </p>

          <div className="mt-6">
            <SuggestionChips label="Suggested searches" queries={suggestions} pathname="/search" />
          </div>
        </Container>
      </section>

      <Container className="space-y-20 pb-24">
        <RecentSearches />
        <section className="space-y-8">
          <SectionHeader eyebrow="Five lenses" title="One question, five ways in" />
          <LensGrid />
        </section>
      </Container>
    </>
  );
}
