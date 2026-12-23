
import type {
  CrawlOptions,
  CrawlResult,
} from "./types";

import { normalizeUrl } from "./normalize-url";
import { canCrawl } from "./robots";
import { fetchPage } from "./fetch-page";
import { parsePage } from "./parse-page";
import { extractLinks } from "./extract-links";
import { CrawlQueue } from "./crawl-queue";

function isAllowedDomain(
  url: string,
  allowedDomains: string[]
): boolean {
  try {
    const hostname = new URL(url).hostname.toLowerCase();

    return allowedDomains.some((domain) => {
      const allowed = domain.toLowerCase();

      return (
        hostname === allowed ||
        hostname.endsWith(`.${allowed}`)
      );
    });
  } catch {
    return false;
  }
}

export async function crawlWebsite(
  startUrl: string,
  options: CrawlOptions = {}
): Promise<CrawlResult> {
  const maxPages = options.maxPages ?? 20;
  const maxDepth = options.maxDepth ?? 2;

  const normalizedStartUrl = normalizeUrl(startUrl);

  if (!normalizedStartUrl) {
    throw new Error("Invalid starting URL");
  }

  const startDomain = new URL(normalizedStartUrl).hostname;

  const allowedDomains = options.allowedDomains?.length
    ? options.allowedDomains
    : [startDomain];

  if (!isAllowedDomain(normalizedStartUrl, allowedDomains)) {
    throw new Error("Starting URL is not an allowed domain");
  }

  const queue = new CrawlQueue();

  const depthMap = new Map<string, number>();

  const pages = [];
  const failed: string[] = [];

  queue.add(normalizedStartUrl);
  depthMap.set(normalizedStartUrl, 0);

  while (queue.size > 0 && pages.length < maxPages) {
    const currentUrl = queue.next();

    if (!currentUrl) continue;

    const currentDepth = depthMap.get(currentUrl) ?? 0;

    try {
      const permission = await canCrawl(currentUrl);

      if (!permission) {
        failed.push(currentUrl);
        continue;
      }

      const result = await fetchPage(currentUrl);

      if (!result) {
        failed.push(currentUrl);
        continue;
      }

      const finalUrl = normalizeUrl(result.finalUrl);

      if (
        !finalUrl ||
        !isAllowedDomain(finalUrl, allowedDomains)
      ) {
        failed.push(currentUrl);
        continue;
      }

      const page = parsePage(
        result.html,
        finalUrl,
        result.statusCode
      );

      pages.push(page);

      if (currentDepth >= maxDepth) continue;

      const discoveredLinks = extractLinks(
        page.links,
        finalUrl
      );

      for (const link of discoveredLinks) {
        if (
          !isAllowedDomain(link, allowedDomains) ||
          queue.hasVisited(link)
        ) {
          continue;
        }

        queue.add(link);
        depthMap.set(link, currentDepth + 1);
      }
    } catch {
      failed.push(currentUrl);
    }
  }

  return {
    pages,
    visited: pages.map((page) => page.url),
    failed,
  };
}
