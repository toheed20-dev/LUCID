
export interface FetchPageResult {
  html: string;
  statusCode: number;
  finalUrl: string;
}

export async function fetchPage(
  url: string
): Promise<FetchPageResult | null> {
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "LUCIDBot/1.0",
        Accept: "text/html",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
    });

    const contentType =
      response.headers.get("content-type") || "";

    if (!response.ok || !contentType.includes("text/html")) {
      return null;
    }

    const html = await response.text();

    return {
      html,
      statusCode: response.status,
      finalUrl: response.url,
    };
  } catch {
    return null;
  }
}
