'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { TopicDetail } from '@/components/explore/topic-detail';
import { TopicMap } from '@/components/explore/topic-map';
import { buildHref } from '@/lib/search/query';
import { cn } from '@/lib/utils';
import type { ExploreTopic, WebResult } from '@/lib/types';

const MAX_TRAIL_LENGTH = 6;

interface ExploreViewProps {
  topics: ExploreTopic[];
  topic: ExploreTopic;
  related: ExploreTopic[];
  sources: WebResult[];
}

export function ExploreView({ topics, topic, related, sources }: ExploreViewProps) {
  const router = useRouter();
  const [trail, setTrail] = useState<string[]>([]);
  const topicsById = useMemo(() => new Map(topics.map((item) => [item.id, item])), [topics]);

  function navigateTo(topicId: string, nextTrail: string[]) {
    setTrail(nextTrail);
    router.push(buildHref('/explore', { topic: topicId }), { scroll: false });
  }

  function pivot(topicId: string) {
    if (topicId === topic.id) return;
    navigateTo(topicId, [...trail.filter((id) => id !== topic.id), topic.id].slice(-MAX_TRAIL_LENGTH));
  }

  function jumpBack(index: number) {
    navigateTo(trail[index], trail.slice(0, index));
  }

  return (
    <div className="space-y-12">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
        <div className="min-w-0 space-y-6">
          <nav aria-label="Exploration trail">
            <ol className="flex flex-wrap items-center gap-2 text-sm">
              {trail.map((id, index) => (
                <li key={`${id}-${index}`} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => jumpBack(index)}
                    className="rounded-full border border-border px-3 py-1 text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
                  >
                    {topicsById.get(id)?.name ?? id}
                  </button>
                  <span aria-hidden="true" className="text-muted-foreground">
                    /
                  </span>
                </li>
              ))}
              <li aria-current="step" className="rounded-full bg-primary/15 px-3 py-1 font-medium text-primary">
                {topic.name}
              </li>
            </ol>
          </nav>

          <TopicMap center={topic} related={related} onPivot={pivot} />
          <p className="text-center text-sm text-muted-foreground">
            Select a node to pivot the map. Your trail stays above.
          </p>
        </div>

        <TopicDetail topic={topic} sources={sources} />
      </div>

      <section aria-labelledby="all-topics-title" className="space-y-4">
        <h2 id="all-topics-title" className="font-display text-3xl">
          All topics
        </h2>
        <ul className="flex flex-wrap gap-2">
          {topics.map((item) => {
            const current = item.id === topic.id;
            return (
              <li key={item.id}>
                <Link
                  href={buildHref('/explore', { topic: item.id })}
                  scroll={false}
                  aria-current={current ? 'page' : undefined}
                  className={cn(
                    'inline-flex rounded-full border px-4 py-2 text-sm transition-all duration-300 hover:-translate-y-px',
                    current
                      ? 'border-transparent bg-primary text-primary-foreground'
                      : 'border-border bg-surface/50 text-muted-foreground hover:border-primary/40 hover:text-foreground',
                  )}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
