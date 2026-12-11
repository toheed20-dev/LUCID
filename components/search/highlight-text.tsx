import { highlightPattern } from '@/lib/search/query';

interface HighlightTextProps {
  text: string;
  terms: string[];
}

export function HighlightText({ text, terms }: HighlightTextProps) {
  const pattern = highlightPattern(terms);
  if (!pattern) return <>{text}</>;

  const lowerTerms = new Set(terms.map((term) => term.toLowerCase()));

  return (
    <>
      {text.split(pattern).map((part, index) =>
        lowerTerms.has(part.toLowerCase()) ? (
          <mark key={`${part}-${index}`} className="rounded-sm bg-accent/20 px-0.5 text-foreground">
            {part}
          </mark>
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        ),
      )}
    </>
  );
}
