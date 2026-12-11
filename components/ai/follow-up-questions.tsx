import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { buildHref } from '@/lib/search/query';

export function FollowUpQuestions({ questions }: { questions: string[] }) {
  if (questions.length === 0) return null;

  return (
    <section aria-labelledby="follow-ups-title" className="space-y-4">
      <h2 id="follow-ups-title" className="font-display text-2xl">
        Ask next
      </h2>
      <ul className="grid gap-2">
        {questions.map((question) => (
          <li key={question}>
            <Link
              href={buildHref('/ai', { q: question })}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface/50 px-5 py-4 text-base transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-foreground"
            >
              <span>{question}</span>
              <ArrowUpRight
                className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
