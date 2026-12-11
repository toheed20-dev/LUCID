export type SearchMode = 'web' | 'ai';
export type SearchKind = 'web' | 'ai' | 'images' | 'news';

export type SourceType = 'academic' | 'editorial' | 'documentation' | 'community';
export const SOURCE_TYPES: readonly SourceType[] = ['academic', 'editorial', 'documentation', 'community'];

export type TimeRange = 'any' | 'day' | 'week' | 'year';
export type SortOrder = 'relevance' | 'recent';

export interface WebResult {
  id: string;
  title: string;
  url: string;
  domain: string;
  snippet: string;
  tags: string[];
  sourceType: SourceType;
  updatedAt: string;
  readingMinutes: number;
}

export interface WebSearchParams {
  query: string;
  page?: number;
  perPage?: number;
  sourceType?: SourceType;
  time?: TimeRange;
  sort?: SortOrder;
}

export interface DomainFacet {
  domain: string;
  count: number;
}

export interface WebSearchResponse {
  query: string;
  results: WebResult[];
  total: number;
  page: number;
  pageCount: number;
  perPage: number;
  facets: {
    sourceTypes: Record<SourceType, number>;
    domains: DomainFacet[];
  };
}

export type ImageCategory = 'Nature' | 'Architecture' | 'Space' | 'Science' | 'Culture' | 'Design';

export interface ImageItem {
  id: string;
  title: string;
  caption: string;
  alt: string;
  category: ImageCategory;
  src: string;
  credit: string;
  sourceDomain: string;
  sourceUrl: string;
  tags: string[];
}

export type NewsCategory = 'Technology' | 'Science' | 'Climate' | 'Culture';

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  category: NewsCategory;
  source: string;
  sourceUrl: string;
  publishedAt: string;
  tags: string[];
}

export interface AiAnswerParagraph {
  text: string;
  /** 1-based indexes into the answer's sourceIds, rendered as citation chips. */
  citations: number[];
}

export interface AiAnswerRecord {
  id: string;
  title: string;
  tags: string[];
  paragraphs: AiAnswerParagraph[];
  sourceIds: string[];
  followUps: string[];
}

export interface AiAnswer {
  id: string;
  title: string;
  paragraphs: AiAnswerParagraph[];
  sources: WebResult[];
  followUps: string[];
}

export interface ExploreTopic {
  id: string;
  name: string;
  summary: string;
  keyFacts: string[];
  tags: string[];
  relatedIds: string[];
  sourceIds: string[];
}

export type SavedKind = 'source' | 'image' | 'news' | 'answer' | 'topic';

export interface SavedItem {
  id: string;
  kind: SavedKind;
  refId: string;
  title: string;
  url: string;
  domain: string;
  note: string;
  bookmarked: boolean;
  collectionIds: string[];
  savedAt: string;
}

export type SavedItemInput = Pick<SavedItem, 'kind' | 'refId' | 'title' | 'url' | 'domain'>;

export interface Collection {
  id: string;
  name: string;
  description: string;
}

export interface HistoryEntry {
  id: string;
  query: string;
  mode: SearchKind;
  createdAt: string;
}

export type ThemeName = 'midnight' | 'aurora' | 'daylight';
export type AccentName = 'violet' | 'cyan';
export type Density = 'comfortable' | 'compact';

export interface Preferences {
  theme: ThemeName;
  accent: AccentName;
  density: Density;
  reduceMotion: boolean;
  defaultMode: SearchMode;
  historyEnabled: boolean;
  showSourceDetails: boolean;
}

export interface UserProfile {
  name: string;
  handle: string;
  role: string;
  location: string;
  bio: string;
}
