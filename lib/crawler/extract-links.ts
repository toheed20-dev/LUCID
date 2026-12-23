
import { normalizeUrl } from "./normalize-url";

export function extractLinks(
  links: string[],
  baseUrl: string
): string[] {
  const discoveredLinks = new Set<string>();

  for (const link of links) {
    const normalizedUrl = normalizeUrl(link, baseUrl);

    if (normalizedUrl) {
      discoveredLinks.add(normalizedUrl);
    }
  }

  return Array.from(discoveredLinks);
}
