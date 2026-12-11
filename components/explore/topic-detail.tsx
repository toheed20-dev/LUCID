import Link from 'next/link';
import { SaveButton } from '@/components/search/save-button';
import { buttonVariants } from '@/components/ui/button';
import { buildHref } from '@/lib/search/query';
import type { ExploreTopic, WebResult } from '@/lib/types';

interface TopicDetailProps {
  topic: ExploreTopic;
  sources: WebResult[];
}

export function TopicDetail({ topic, sources }: TopicDetailProps) {
  return (
    <article
      aria-labelledby="topic-title"
      className="motion-rise space-y-8 rounded-3xl border border-border bg-surface/60 p-6 sm:p-8"
    >
      <header className="space-y-4">
        <ul className="flex flex-wrap gap-2">
          {topic.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">
              {tag}
            </li>
          ))}
        </ul>
        <h2 id="topic-title" className="font-display text-4xl leading-tight text-balance">
          {topic.name}
        </h2>
        <p className="text-lg leading-relaxed text-pretty text-muted-foreground">{topic.summary}</p>
        <div className="flex flex-wrap gap-2 pt-2">
          <Link href={buildHref('/search', { q: topic.name })} className={buttonVariants({ size: 'lg' })}>
            Search the web
          </Link>
          <Link
            href={buildHref('/ai', { q: `What is ${topic.name}?` })}
            className={buttonVariants({ variant: 'outline', size: 'lg' })}
          >
            Ask AI
          </Link>
          <SaveButton
            item={{
              kind: 'topic',
              refId: topic.id,
              title: topic.name,
              url: buildHref('/explore', { topic: topic.id }),
              domain: 'LUCID Explore',
            }}
          />
        </div>
      </header>

      <section aria-labelledby="facts-title" className="space-y-4">
        <h3 id="facts-title" className="font-display text-2xl">
          Key facts
        </h3>
        <ul className="space-y-3">
          {topic.keyFacts.map((fact) => (
            <li key={fact} className="flex gap-3 text-base leading-relaxed">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="topic-sources-title" className="space-y-4">
        <h3 id="topic-sources-title" className="font-display text-2xl">
          Sources
        </h3>
        <ul className="divide-y divide-border">
          {sources.map((source) => (
            <li key={source.id} className="py-3">
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {source.title}
              </a>
              <p className="text-sm text-muted-foreground">{source.domain}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
