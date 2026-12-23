
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEFAULT_PER_PAGE = 8;
const MAX_PER_PAGE = 20;

const VALID_SOURCE_TYPES = [
  "all",
  "editorial",
  "academic",
  "community",
  "commerce",
  "documentation",
] as const;

type SourceType = (typeof VALID_SOURCE_TYPES)[number];

interface TavilyResult {
  title?: string;
  url?: string;
  content?: string;
  published_date?: string;
}

interface SearchResult {
  id: string;
  title: string;
  url: string;
  domain: string;
  snippet: string;
  tags: string[];
  sourceType: SourceType;
  updatedAt: string;
  readingMinutes: number;
}

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function getDomain(value: string): string {
  try {
    return new URL(value).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function classifySource(url: string): SourceType {
  const domain = getDomain(url).toLowerCase();

  if (
    domain.endsWith(".edu") ||
    domain.includes("arxiv.org") ||
    domain.includes("pubmed") ||
    domain.includes("researchgate")
  ) {
    return "academic";
  }

  if (
    domain.includes("github.com") ||
    domain.includes("stackoverflow.com") ||
    domain.includes("reddit.com")
  ) {
    return "community";
  }

  if (
    domain.includes("amazon.") ||
    domain.includes("flipkart.com") ||
    domain.includes("ebay.com")
  ) {
    return "commerce";
  }

  if (
    domain.includes("developer.") ||
    domain.includes("docs.") ||
    domain.includes("w3schools.com") ||
    domain.includes("developer.mozilla.org")
  ) {
    return "documentation";
  }

  return "editorial";
}

export async function GET(request: NextRequest) {
  try {
    const apiKey = process.env.TAVILY_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Tavily API key is not configured." },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(request.url);

    const query = searchParams.get("query")?.trim() || "";

    const page = Math.max(
      1,
      Number(searchParams.get("page")) || 1
    );

    const perPage = Math.min(
      MAX_PER_PAGE,
      Math.max(
        1,
        Number(searchParams.get("perPage")) || DEFAULT_PER_PAGE
      )
    );

    const time = searchParams.get("time") || "any";
    const sort = searchParams.get("sort") || "relevance";
    const requestedSource = searchParams.get("sourceType") || "all";

    if (!query) {
      return NextResponse.json(
        { error: "Please enter a search query." },
        { status: 400 }
      );
    }

    const sourceType: SourceType =
      VALID_SOURCE_TYPES.includes(requestedSource as SourceType)
        ? (requestedSource as SourceType)
        : "all";

    const response = await fetch(
      "https://api.tavily.com/search",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          api_key: apiKey,
          query,
          search_depth: "basic",
          max_results: 20,
          include_answer: false,
          include_raw_content: false,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(20000),
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Tavily search request failed." },
        { status: 502 }
      );
    }

    const data = await response.json();

    const rawResults: TavilyResult[] = Array.isArray(data.results)
      ? data.results
      : [];

    let results: SearchResult[] = rawResults
      .filter(
        (item) =>
          typeof item.url === "string" &&
          isValidUrl(item.url)
      )
      .map((item, index) => ({
        id: `${page}-${index}-${item.url}`,
        title: item.title?.trim() || "Untitled result",
        url: item.url!,
        domain: getDomain(item.url!),
        snippet: item.content?.trim() || "",
        tags: [],
        sourceType: classifySource(item.url!),
        updatedAt: item.published_date || "",
        readingMinutes: Math.max(
          1,
          Math.ceil((item.content?.length || 300) / 1000)
        ),
      }));

    if (sourceType !== "all") {
      results = results.filter(
        (item) => item.sourceType === sourceType
      );
    }

    if (sort === "newest") {
      results.sort(
        (a, b) =>
          Date.parse(b.updatedAt || "1970-01-01") -
          Date.parse(a.updatedAt || "1970-01-01")
      );
    }

    const totalResults = results.length;
    const startIndex = (page - 1) * perPage;

    const paginatedResults = results.slice(
      startIndex,
      startIndex + perPage
    );

    const facets = {
      all: rawResults.length,
      editorial: rawResults.filter(
        (item) => classifySource(item.url || "") === "editorial"
      ).length,
      academic: rawResults.filter(
        (item) => classifySource(item.url || "") === "academic"
      ).length,
      community: rawResults.filter(
        (item) => classifySource(item.url || "") === "community"
      ).length,
      commerce: rawResults.filter(
        (item) => classifySource(item.url || "") === "commerce"
      ).length,
      documentation: rawResults.filter(
        (item) => classifySource(item.url || "") === "documentation"
      ).length,
    };

    return NextResponse.json({
      query,
      page,
      perPage,
      totalResults,
      totalPages: Math.ceil(totalResults / perPage),
      results: paginatedResults,
      facets,
    });
  } catch (error) {
    console.error("LUCID search error:", error);

    return NextResponse.json(
      { error: "Unable to complete search. Please try again." },
      { status: 500 }
    );
  }
}
