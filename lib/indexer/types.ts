
export interface IndexedDocument {
  id: string;
  url: string;
  title: string;
  description: string;
  content: string;
  tokens: string[];
  indexedAt: string;
}

export interface SearchMatch {
  document: IndexedDocument;
  score: number;
}
