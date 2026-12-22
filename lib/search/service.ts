import { aiAnswers } from '@/lib/data/ai-answers';
import { exploreTopics } from '@/lib/data/explore-topics';
import { imageItems, newsItems } from '@/lib/data/media';
import { webResults } from '@/lib/data/web-results';
import type {
  AiAnswer,
  ExploreTopic,
  ImageItem,
  NewsItem,
  WebResult,
  WebSearchParams,
  WebSearchResponse,
} from '@/lib/types';
import { scoreText, tokenize } from './query';

const DEFAULT_PER_PAGE = 8;
const MAX_PER_PAGE = 20;

export async function searchWeb({
  query,
  page = 1,
  perPage = DEFAULT_PER_PAGE,
  sourceType,
  time = 'any',
  sort = 'relevance',
}: WebSearchParams): Promise<WebSearchResponse> {
  const trimmed = query.trim();

  const params = new URLSearchParams({
    query: trimmed,
    page: String(page),
    perPage: String(Math.min(Math.max(perPage, 1), MAX_PER_PAGE)),
    time,
    sort,
  });

  if (sourceType) {
    params.set('sourceType', sourceType);
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const response = await fetch(`${baseUrl}/api/search?${params.toString()}`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('LUCID live search failed. Please try again.');
  }

  return (await response.json()) as WebSearchResponse;
}

function matchesQuery(
  query: string,
  tokens: string[],
  fields: string
): boolean {
  return query.trim() === '' || scoreText(tokens, fields) > 0;
}

export async function searchImages({
  query,
  category,
}: {
  query: string;
  category?: ImageItem['category'];
}): Promise<ImageItem[]> {
  const tokens = tokenize(query);

  return imageItems
    .filter((item) => !category || item.category === category)
    .filter((item) =>
      matchesQuery(
        query,
        tokens,
        `${item.title} ${item.caption} ${item.tags.join(' ')}`
      )
    )
    .filter((item) => query.trim() === '' || tokens.length > 0);
}

export async function searchNews({
  query,
  category,
}: {
  query: string;
  category?: NewsItem['category'];
}): Promise<NewsItem[]> {
  const tokens = tokenize(query);

  return newsItems
    .filter((item) => !category || item.category === category)
    .filter((item) =>
      matchesQuery(
        query,
        tokens,
        `${item.title} ${item.summary} ${item.tags.join(' ')}`
      )
    )
    .filter((item) => query.trim() === '' || tokens.length > 0)
    .sort(
      (a, b) =>
        Date.parse(b.publishedAt) - Date.parse(a.publishedAt)
    );
}

export async function getAiAnswer(
  query: string
): Promise<AiAnswer | null> {
  const tokens = tokenize(query);
  if (tokens.length === 0) return null;

  const best = aiAnswers
    .map((answer) => ({
      answer,
      score:
        scoreText(tokens, answer.tags.join(' '), 2) +
        scoreText(tokens, answer.title, 3),
    }))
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

export async function getExploreTopic(
  id: string | undefined
): Promise<ExploreTopic | null> {
  return exploreTopics.find((topic) => topic.id === id)
    ?? exploreTopics[0]
    ?? null;
}

export async function getRelatedTopics(
  topic: ExploreTopic
): Promise<ExploreTopic[]> {
  return topic.relatedIds
    .map((id) => exploreTopics.find((candidate) => candidate.id === id))
    .filter((candidate): candidate is ExploreTopic => Boolean(candidate));
}

export async function getTopicSources(
  topic: ExploreTopic
): Promise<WebResult[]> {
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