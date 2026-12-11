import { SOURCE_TYPES, type SearchKind, type SortOrder, type SourceType, type TimeRange } from '@/lib/types';
import { IMAGE_CATEGORIES, NEWS_CATEGORIES } from '@/lib/data/media';
import type { ImageCategory, NewsCategory } from '@/lib/types';

export function parseSourceType(value: string | undefined): SourceType | undefined {
  return SOURCE_TYPES.find((type) => type === value);
}

export function parseTimeRange(value: string | undefined): TimeRange {
  return value === 'day' || value === 'week' || value === 'year' ? value : 'any';
}

export function parseSortOrder(value: string | undefined): SortOrder {
  return value === 'recent' ? 'recent' : 'relevance';
}

export function parseMediaType(value: string | undefined): Extract<SearchKind, 'images' | 'news'> {
  return value === 'news' ? 'news' : 'images';
}

export function parseImageCategory(value: string | undefined): ImageCategory | undefined {
  return IMAGE_CATEGORIES.find((category) => category === value);
}

export function parseNewsCategory(value: string | undefined): NewsCategory | undefined {
  return NEWS_CATEGORIES.find((category) => category === value);
}
