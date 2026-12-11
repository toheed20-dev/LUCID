export type SearchParamsInput = Promise<Record<string, string | string[] | undefined>>;

const STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'at', 'be', 'by', 'do', 'does', 'for', 'from', 'how', 'i', 'in',
  'is', 'it', 'me', 'of', 'on', 'or', 'the', 'to', 'what', 'when', 'where', 'which', 'who',
  'why', 'with', 'you',
]);

export function normalizeText(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function tokenize(value: string): string[] {
  return Array.from(
    new Set(
      normalizeText(value)
        .split(/[^a-z0-9]+/)
        .filter((token) => token.length > 1 && !STOPWORDS.has(token)),
    ),
  );
}

/** Counts how many query tokens appear in the text, weighted by field importance. */
export function scoreText(tokens: readonly string[], text: string, weight = 1): number {
  const haystack = normalizeText(text);
  return tokens.reduce((score, token) => (haystack.includes(token) ? score + weight : score), 0);
}

export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function highlightPattern(terms: readonly string[]): RegExp | null {
  if (terms.length === 0) return null;
  const alternatives = [...terms].sort((a, b) => b.length - a.length).map(escapeRegExp);
  return new RegExp(`(${alternatives.join('|')})`, 'gi');
}

export function getParam(params: Record<string, string | string[] | undefined>, key: string): string | undefined {
  const value = params[key];
  return Array.isArray(value) ? value[0] : value;
}

export function parsePositiveInt(value: string | undefined, fallback: number): number {
  const parsed = Number.parseInt(value ?? '', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

type HrefParams = Record<string, string | number | undefined | null>;

/** Builds an internal href, skipping empty and default-valued params. */
export function buildHref(pathname: string, params: HrefParams = {}): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue;
    search.set(key, String(value));
  }
  const query = search.toString();
  return query ? `${pathname}?${query}` : pathname;
}
