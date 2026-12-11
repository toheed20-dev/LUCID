import { SaveButton } from '@/components/search/save-button';
import type { WebResult } from '@/lib/types';

export function AiSourceList({ sources }: { sources: WebResult[] }) {
  return (
    <section aria-labelledby="ai-sources-title" className="space-y-4">
      <h2 id="ai-sources-title" className="font-display text-2xl">
        Sources
      </h2>
      <ol className="space-y-3">
        {sources.map((source, index) => (
          <li
            key={source.id}
            id={`source-${source.id}`}
            className="scroll-mt-28 rounded-2xl border border-border bg-surface/60 p-4 transition-colors duration-300 hover:border-accent/40"
          >
            <div className="flex items-start gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-md bg-accent/15 text-sm font-semibold text-accent">
                {index + 1}
              </span>
              <div className="min-w-0 flex-1 space-y-1">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium leading-snug underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {source.title}
                </a>
                <p className="text-sm text-muted-foreground">{source.domain}</p>
              </div>
            </div>
            <div className="mt-3 flex justify-end">
              <SaveButton
                item={{
                  kind: 'source',
                  refId: source.id,
                  title: source.title,
                  url: source.url,
                  domain: source.domain,
                }}
              />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
