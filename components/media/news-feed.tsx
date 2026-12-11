import { Newspaper } from 'lucide-react';
import { SaveButton } from '@/components/search/save-button';
import { EmptyState } from '@/components/ui/empty-state';
import { NEWS_CATEGORIES } from '@/lib/data/media';
import { formatDateTime } from '@/lib/format';
import { cn } from '@/lib/utils';
import type { NewsItem } from '@/lib/types';

interface NewsFeedProps {
  items: NewsItem[];
  grouped: boolean;
}

export function NewsFeed({ items, grouped }: NewsFeedProps) {
  if (items.length === 0) {
    return (
      <EmptyState
        icon={Newspaper}
        title="No stories match"
        description="Try a different keyword, or clear the category filter."
      />
    );
  }

  if (!grouped) {
    return <NewsGrid items={items} featuredFirst={false} />;
  }

  return (
    <div className="space-y-14">
      {NEWS_CATEGORIES.map((category) => {
        const stories = items.filter((item) => item.category === category);
        if (stories.length === 0) return null;
        const headingId = `news-${category.toLowerCase()}`;
        return (
          <section key={category} aria-labelledby={headingId} className="space-y-6">
            <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
              <h2 id={headingId} className="font-display text-3xl">
                {category}
              </h2>
              <span className="text-sm text-muted-foreground">{stories.length} stories</span>
            </div>
            <NewsGrid items={stories} featuredFirst />
          </section>
        );
      })}
    </div>
  );
}

function NewsGrid({ items, featuredFirst }: { items: NewsItem[]; featuredFirst: boolean }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((item, index) => (
        <li key={item.id} className={cn(featuredFirst && index === 0 && 'sm:col-span-2')}>
          <NewsCard item={item} featured={featuredFirst && index === 0} />
        </li>
      ))}
    </ul>
  );
}

function NewsCard({ item, featured }: { item: NewsItem; featured: boolean }) {
  return (
    <article
      className={cn(
        'lucid-card-pad motion-rise group flex h-full flex-col gap-4 rounded-2xl border border-border bg-surface/60 transition-all duration-500 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_24px_60px_-40px_var(--glow)]',
        featured && 'bg-surface-raised/70',
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="rounded-full bg-accent/15 px-2.5 py-0.5 font-medium text-accent">{item.category}</span>
        <time dateTime={item.publishedAt} className="text-muted-foreground">
          {formatDateTime(item.publishedAt)}
        </time>
      </div>
      <h3 className={cn('font-display leading-snug text-balance', featured ? 'text-3xl' : 'text-2xl')}>
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
        >
          {item.title}
        </a>
      </h3>
      <p className="text-base leading-relaxed text-pretty text-muted-foreground">{item.summary}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2 text-sm text-muted-foreground">
        <span>{item.source}</span>
        <SaveButton
          item={{
            kind: 'news',
            refId: item.id,
            title: item.title,
            url: item.sourceUrl,
            domain: item.source,
          }}
        />
      </div>
    </article>
  );
}
