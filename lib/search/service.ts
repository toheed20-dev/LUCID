import { aiAnswers } from '@/lib/data/ai-answers';
import { exploreTopics } from '@/lib/data/explore-topics';
import { imageItems, newsItems } from '@/lib/data/media';
import { webResults } from '@/lib/data/web-results';
import type {
  AiAnswer,
  DomainFacet,
  ExploreTopic,
  ImageItem,
  NewsItem,
  SourceType,
  TimeRange,
  WebResult,
  WebSearchParams,
  WebSearchResponse,
} from '@/lib/types';
import { SOURCE_TYPES } from '@/lib/types';
import { scoreText, tokenize } from './query';

/*
 * Service layer for LUCID. Every export is async and returns plain data so that
 * swapping the sample index for a real search, AI, or media API only touches this file.
 */

const DEFAULT_PER_PAGE = 8;
const MAX_PER_PAGE = 20;
const DAY_MS = 24 * 60 * 60 * 1000;

const TIME_WINDOWS: Record<Exclude<TimeRange, 'any'>, number> = {
  day: DAY_MS,
  week: 7 * DAY_MS,
  year: 365 * DAY_MS,
};

function scoreWebResult(result: WebResult, tokens: string[]): number {
  return (
    scoreText(tokens, result.title, 3) +
    scoreText(tokens, result.tags.join(' '), 2) +
    scoreText(tokens, result.snippet, 1)
  );
}

function withinTimeRange(result: WebResult, time: TimeRange, now: number): boolean {
  if (time === 'any') return true;
  return now - Date.parse(result.updatedAt) <= TIME_WINDOWS[time];
}

function buildFacets(results: WebResult[]): WebSearchResponse['facets'] {
  const sourceTypes = Object.fromEntries(SOURCE_TYPES.map((type) => [type, 0])) as Record<SourceType, number>;
  const domainCounts = new Map<string, number>();

  for (const result of results) {
    sourceTypes[result.sourceType] += 1;
    domainCounts.set(result.domain, (domainCounts.get(result.domain) ?? 0) + 1);
  }

  const domains: DomainFacet[] = [...domainCounts.entries()]
    .map(([domain, count]) => ({ domain, count }))
    .sort((a, b) => b.count - a.count || a.domain.localeCompare(b.domain));

  return { sourceTypes, domains };
}

export async function searchWeb({
  query,
  page = 1,
  perPage = DEFAULT_PER_PAGE,
  sourceType,
  time = 'any',
  sort = 'relevance',
}: WebSearchParams): Promise<WebSearchResponse> {
  const trimmed = query.trim();
  const size = Math.min(Math.max(perPage, 1), MAX_PER_PAGE);
  const now = Date.now();
  const tokens = tokenize(trimmed);

  const matches = trimmed
    ? webResults
        .map((result) => ({ result, score: scoreWebResult(result, tokens) }))
        .filter(({ result, score }) => score > 0 && withinTimeRange(result, time, now))
    : [];

  const facets = buildFacets(matches.map((match) => match.result));
  const filtered = sourceType ? matches.filter(({ result }) => result.sourceType === sourceType) : matches;

  const ordered = [...filtered].sort((a, b) => {
    if (sort === 'recent') return Date.parse(b.result.updatedAt) - Date.parse(a.result.updatedAt);
    return b.score - a.score || Date.parse(b.result.updatedAt) - Date.parse(a.result.updatedAt);
  });

  const total = ordered.length;
  const pageCount = Math.max(1, Math.ceil(total / size));
  const safePage = Math.min(Math.max(page, 1), pageCount);
  const start = (safePage - 1) * size;

  return {
    query: trimmed,
    results: ordered.slice(start, start + size).map(({ result }) => result),
    total,
    page: safePage,
    pageCount,
    perPage: size,
    facets,
  };
}

function matchesQuery(query: string, tokens: string[], fields: string): boolean {
  return query.trim() === '' || scoreText(tokens, fields) > 0;
}

export async function searchImages({ query, category }: { query: string; category?: ImageItem['category'] }): Promise<ImageItem[]> {
  const tokens = tokenize(query);
  return imageItems
    .filter((item) => !category || item.category === category)
    .filter((item) => matchesQuery(query, tokens, `${item.title} ${item.caption} ${item.tags.join(' ')}`))
    .filter((item) => query.trim() === '' || tokens.length > 0);
}

export async function searchNews({ query, category }: { query: string; category?: NewsItem['category'] }): Promise<NewsItem[]> {
  const tokens = tokenize(query);
  return newsItems
    .filter((item) => !category || item.category === category)
    .filter((item) => matchesQuery(query, tokens, `${item.title} ${item.summary} ${item.tags.join(' ')}`))
    .filter((item) => query.trim() === '' || tokens.length > 0)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export async function getAiAnswer(query: string): Promise<AiAnswer | null> {
  const tokens = tokenize(query);
  if (tokens.length === 0) return null;

  const best = aiAnswers
    .map((answer) => ({ answer, score: scoreText(tokens, answer.tags.join(' '), 2) + scoreText(tokens, answer.title, 3) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)[0];

  if (!best) return null;

  const { answer } = best;
  const sources = answer.sourceIds
    .map((id) => webResults.find((result) => result.id === id))
    .filter((result): result is WebResult => Boolean(result));

  return {
    id: answer.id,
    title: answer.title,
    paragraphs: answer.paragraphs,
    sources,
    followUps: answer.followUps,
  };
}

export async function listExploreTopics(): Promise<ExploreTopic[]> {
  return exploreTopics;
}

export async function getExploreTopic(id: string | undefined): Promise<ExploreTopic | null> {
  return exploreTopics.find((topic) => topic.id === id) ?? exploreTopics[0] ?? null;
}

export async function getRelatedTopics(topic: ExploreTopic): Promise<ExploreTopic[]> {
  return topic.relatedIds
    .map((id) => exploreTopics.find((candidate) => candidate.id === id))
    .filter((candidate): candidate is ExploreTopic => Boolean(candidate));
}

export async function getTopicSources(topic: ExploreTopic): Promise<WebResult[]> {
  return topic.sourceIds
    .map((id) => webResults.find((result) => result.id === id))
    .filter((result): result is WebResult => Boolean(result));
}

export async function getSuggestedQueries(): Promise<string[]> {
  return [
    'how do transformers use attention',
    'deep sea bioluminescence',
    'carbon capture cost',
    'variable fonts css',
    'saturn rings origin',
    'coffee roast first crack',
  ];
}
