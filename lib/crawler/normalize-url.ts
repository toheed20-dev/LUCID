
export function normalizeUrl(
  url: string,
  baseUrl?: string
): string | null {
  try {
    const parsedUrl = new URL(url, baseUrl);

    if (
      parsedUrl.protocol !== "http:" &&
      parsedUrl.protocol !== "https:"
    ) {
      return null;
    }

    parsedUrl.hash = "";

    parsedUrl.hostname = parsedUrl.hostname.toLowerCase();

    if (
      parsedUrl.pathname.length > 1 &&
      parsedUrl.pathname.endsWith("/")
    ) {
      parsedUrl.pathname = parsedUrl.pathname.slice(0, -1);
    }

    parsedUrl.searchParams.sort();

    return parsedUrl.toString();
  } catch {
    return null;
  }
}
