'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { ExploreTopic } from '@/lib/types';

const RING_RADIUS = 32;

function nodePosition(index: number, count: number) {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
  return {
    x: 50 + RING_RADIUS * Math.cos(angle),
    y: 50 + RING_RADIUS * Math.sin(angle),
  };
}

interface TopicMapProps {
  center: ExploreTopic;
  related: ExploreTopic[];
  onPivot: (topicId: string) => void;
}

export function TopicMap({ center, related, onPivot }: TopicMapProps) {
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const nodes = related.map((topic, index) => ({ topic, ...nodePosition(index, related.length) }));

  return (
    <div
      role="group"
      aria-label={`Topics related to ${center.name}`}
      className="relative mx-auto aspect-square w-full max-w-[34rem]"
    >
      <svg key={center.id} viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
        <circle
          cx="50"
          cy="50"
          r={RING_RADIUS}
          fill="none"
          strokeWidth="0.2"
          strokeDasharray="0.6 1.4"
          style={{ stroke: 'var(--border)' }}
        />
        {nodes.map(({ topic, x, y }, index) => {
          const active = highlightedId === topic.id;
          return (
            <line
              key={topic.id}
              x1="50"
              y1="50"
              x2={x}
              y2={y}
              pathLength={1}
              strokeWidth={active ? 0.5 : 0.3}
              className="motion-draw"
              style={{
                stroke: active ? 'var(--accent)' : 'var(--primary)',
                opacity: active ? 1 : 0.5,
                animationDelay: `${index * 90}ms`,
                transition: 'stroke-width 300ms, opacity 300ms',
              }}
            />
          );
        })}
      </svg>

      <div className="motion-rise absolute top-1/2 left-1/2 flex aspect-square w-[42%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-accent/50 bg-surface-raised p-5 text-center shadow-[0_0_80px_-20px_var(--glow)]">
        <p className="font-display text-3xl leading-tight text-balance">{center.name}</p>
        <p className="mt-2 text-sm text-muted-foreground">{center.keyFacts.length} key facts</p>
      </div>

      {nodes.map(({ topic, x, y }) => {
        const active = highlightedId === topic.id;
        return (
          <button
            key={topic.id}
            type="button"
            onClick={() => onPivot(topic.id)}
            onPointerEnter={() => setHighlightedId(topic.id)}
            onPointerLeave={() => setHighlightedId(null)}
            onFocus={() => setHighlightedId(topic.id)}
            onBlur={() => setHighlightedId(null)}
            style={{ left: `${x}%`, top: `${y}%` }}
            className="group motion-fade absolute flex w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 rounded-2xl p-1 text-center"
          >
            <span
              aria-hidden="true"
              className={cn(
                'grid size-14 place-items-center rounded-full border bg-surface text-lg font-semibold transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_30px_-6px_var(--glow)]',
                active ? 'border-accent text-accent' : 'border-primary/50 text-primary',
              )}
            >
              {topic.name.charAt(0)}
            </span>
            <span
              className={cn(
                'text-sm leading-tight font-medium transition-colors',
                active ? 'text-accent' : 'text-foreground',
              )}
            >
              {topic.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
