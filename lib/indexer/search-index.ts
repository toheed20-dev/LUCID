import type {
  IndexedDocument,
  SearchMatch,
} from "./types";

import { tokenize } from "./tokenize";

export function searchIndex(
  query: string,
  documents: IndexedDocument[]
): SearchMatch[] {
  const queryTokens = tokenize(query);

  if (queryTokens.length === 0) {
    return [];
  }

  const matches: SearchMatch[] = [];

  for (const document of documents) {
    let score = 0;

    for (const token of queryTokens) {
      const occurrences = document.tokens.filter(
        (word) => word === token
      ).length;

      score += occurrences;
    }

    if (score > 0) {
      matches.push({
        document,
        score,
      });
    }
  }

  return matches.sort((a, b) => b.score - a.score);
}