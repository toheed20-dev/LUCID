import { Sparkles } from 'lucide-react';
import type { AiAnswer } from '@/lib/types';

export function AiAnswerView({ answer }: { answer: AiAnswer }) {
  return (
    <article aria-labelledby="ai-answer-title" className="space-y-8">
      <div className="space-y-4">
        <p className="inline-flex items-center gap-2 text-sm font-medium tracking-[0.2em] text-accent uppercase">
          <Sparkles className="size-4" aria-hidden="true" />
          LUCID answer
        </p>
        <h2 id="ai-answer-title" className="font-display text-4xl leading-tight text-balance sm:text-5xl">
          {answer.title}
        </h2>
      </div>

      <div className="space-y-6">
        {answer.paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="motion-rise text-lg leading-relaxed text-pretty text-foreground/90"
            style={{ animationDelay: `${index * 120 + 80}ms` }}
          >
            {paragraph.text}
            {paragraph.citations.map((citation) => {
              const source = answer.sources[citation - 1];
              if (!source) return null;
              return (
                <a
                  key={citation}
                  href={`#source-${source.id}`}
                  aria-label={`Source ${citation}: ${source.title}`}
                  title={source.title}
                  className="ml-1 inline-flex size-6 -translate-y-0.5 items-center justify-center rounded-md bg-accent/15 align-middle text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {citation}
                </a>
              );
            })}
          </p>
        ))}
      </div>
    </article>
  );
}
