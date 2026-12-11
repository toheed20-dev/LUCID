import type { Collection, HistoryEntry, Preferences, SavedItem, UserProfile } from '@/lib/types';

export const sampleUser: UserProfile = {
  name: 'Maya Lindqvist',
  handle: '@maya.lindqvist',
  role: 'Science writer and researcher',
  location: 'Lisbon, Portugal',
  bio: 'Following climate, ocean, and typography research for long-form features. Keeps a shared library of sources for every story.',
};

export const seedCollections: Collection[] = [
  {
    id: 'collection-climate',
    name: 'Climate briefing',
    description: 'Sources on carbon removal, grid storage, and temperature records.',
  },
  {
    id: 'collection-language',
    name: 'Language models',
    description: 'Primers, calibration essays, and retrieval guides for AI features.',
  },
  {
    id: 'collection-type',
    name: 'Type & craft',
    description: 'Typefaces, spacing, and the history of printed letters.',
  },
];

export const seedSavedItems: SavedItem[] = [
  {
    id: 'source:llm-primer',
    kind: 'source',
    refId: 'llm-primer',
    title: 'A practical primer on how large language models work',
    url: 'https://attentionlab.org/primers/large-language-models',
    domain: 'attentionlab.org',
    note: 'Good plain-language explanation of tokenization. Use for the explainer intro.',
    bookmarked: true,
    collectionIds: ['collection-language'],
    savedAt: '2026-12-02T10:15:00Z',
  },
  {
    id: 'source:carbon-capture-status',
    kind: 'source',
    refId: 'carbon-capture-status',
    title: 'Carbon capture: where the technology actually stands',
    url: 'https://greenledger.org/analysis/carbon-capture-status',
    domain: 'greenledger.org',
    note: '',
    bookmarked: false,
    collectionIds: ['collection-climate'],
    savedAt: '2026-12-04T16:40:00Z',
  },
  {
    id: 'source:typeface-history',
    kind: 'source',
    refId: 'typeface-history',
    title: 'A short history of the typeface',
    url: 'https://letterform.studio/essays/short-history-of-the-typeface',
    domain: 'letterform.studio',
    note: 'Quote on foundries for the type feature. Check the 1960s section again.',
    bookmarked: true,
    collectionIds: ['collection-type'],
    savedAt: '2026-12-05T08:05:00Z',
  },
  {
    id: 'image:aurora-ridge',
    kind: 'image',
    refId: 'aurora-ridge',
    title: 'Aurora over the high ridge',
    url: 'https://polarframe.org/series/aurora-ridge',
    domain: 'polarframe.org',
    note: '',
    bookmarked: false,
    collectionIds: ['collection-climate'],
    savedAt: '2026-12-06T13:30:00Z',
  },
  {
    id: 'news:news-model-calibration',
    kind: 'news',
    refId: 'news-model-calibration',
    title: 'Researchers propose a shared benchmark for answer calibration',
    url: 'https://signalmonthly.com/news/calibration-benchmark',
    domain: 'signalmonthly.com',
    note: '',
    bookmarked: false,
    collectionIds: ['collection-language'],
    savedAt: '2026-12-10T19:00:00Z',
  },
  {
    id: 'topic:deep-ocean',
    kind: 'topic',
    refId: 'deep-ocean',
    title: 'Deep ocean',
    url: '/explore?topic=deep-ocean',
    domain: 'lucid',
    note: 'Possible feature angle: bioluminescence and pollution in the same piece.',
    bookmarked: false,
    collectionIds: [],
    savedAt: '2026-12-08T09:20:00Z',
  },
];

export const seedHistory: HistoryEntry[] = [
  { id: 'h-1', query: 'how do transformers use attention', mode: 'ai', createdAt: '2026-12-11T08:42:00Z' },
  { id: 'h-2', query: 'carbon capture cost per tonne', mode: 'web', createdAt: '2026-12-10T17:18:00Z' },
  { id: 'h-3', query: 'bioluminescence deep sea', mode: 'images', createdAt: '2026-12-10T11:05:00Z' },
  { id: 'h-4', query: 'variable fonts css', mode: 'web', createdAt: '2026-12-09T20:36:00Z' },
  { id: 'h-5', query: 'saturn rings origin', mode: 'ai', createdAt: '2026-12-09T08:12:00Z' },
  { id: 'h-6', query: 'coffee roast first crack', mode: 'web', createdAt: '2026-12-08T15:50:00Z' },
  { id: 'h-7', query: 'stairs natural light architecture', mode: 'images', createdAt: '2026-12-07T10:24:00Z' },
  { id: 'h-8', query: 'battery storage news', mode: 'news', createdAt: '2026-12-06T19:02:00Z' },
];

export const defaultPreferences: Preferences = {
  theme: 'midnight',
  accent: 'violet',
  density: 'comfortable',
  reduceMotion: false,
  defaultMode: 'web',
  historyEnabled: true,
  showSourceDetails: true,
};
