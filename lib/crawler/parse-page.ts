
import type { CrawlPage } from "./types";

export function parsePage(
  html: string,
  url: string,
  statusCode: number
): CrawlPage {
  const titleMatch = html.match(
    /<title[^>]*>([\s\S]*?)<\/title>/i
  );

  const descriptionMatch = html.match(
    /<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i
  );

  const title = titleMatch?.[1]?.trim() || "";

  const description =
    descriptionMatch?.[1]?.trim() || "";

  const content = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const links = Array.from(
    html.matchAll(/<a[^>]+href=["']([^"']+)["']/gi)
  ).map((match) => match[1]);

  return {
    url,
    title,
    description,
    content,
    links,
    statusCode,
    crawledAt: new Date().toISOString(),
  };
}
