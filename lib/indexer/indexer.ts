import type { CrawlPage } from "@/lib/crawler/types";
import type { IndexedDocument, SearchMatch } from "./types";

import { buildIndex } from "./build-index";
import { searchIndex } from "./search-index";

export function createSearchIndex(
  pages: CrawlPage[]
): IndexedDocument[] {
  return buildIndex(pages);
}

export function searchDocuments(
  query: string,
  documents: IndexedDocument[]
): SearchMatch[] {
  return searchIndex(query, documents);
}