import type { CrawlPage } from "@/lib/crawler/types";
import type { IndexedDocument } from "./types";
import { tokenize } from "./tokenize";

export function buildIndex(
  pages: CrawlPage[]
): IndexedDocument[] {
  return pages.map((page) => {
    const searchableText = [
      page.title,
      page.description,
      page.content,
    ].join(" ");

    return {
      id: page.url,
      url: page.url,
      title: page.title,
      description: page.description,
      content: page.content,
      tokens: tokenize(searchableText),
      indexedAt: new Date().toISOString(),
    };
  });
}