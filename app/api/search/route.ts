
import { NextRequest, NextResponse } from "next/server";
import type { SourceType, WebResult } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DEFAULT_PER_PAGE = 8;
const MAX_PER_PAGE = 20;

const VALID_SOURCE_TYPES: SourceType[] = [
  "academic",
  "editorial",
  "documentation",
  "community",
];

interface TavilyResult {
  title?: string;
  url?: string;
  content?: string;
  published_date?: string;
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
    domain.includes("developer.") ||
    domain.includes("docs.") ||
    domain.includes("developer.mozilla.org") ||
    domain.includes("w3schools.com")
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

    const requestedSource = searchParams.get("sourceType");

    const sourceType = VALID_SOURCE_TYPES.includes(
      requestedSource as SourceType
    )
      ? (requestedSource as SourceType)
      : undefined;

    const sort = searchParams.get("sort") || "relevance";

    if (!query) {
      return NextResponse.json(
        { error: "Please enter a search query." },
        { status: 400 }
      );
    }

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

    const allResults: WebResult[] = rawResults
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

    const sourceTypes: Record<SourceType, number> = {
      academic: 0,
      editorial: 0,
      documentation: 0,
      community: 0,
    };

    const domainCounts = new Map<string, number>();

    for (const result of allResults) {
      sourceTypes[result.sourceType]++;

      domainCounts.set(
        result.domain,
        (domainCounts.get(result.domain) || 0) + 1
      );
    }

    let filteredResults = allResults;

    if (sourceType) {
      filteredResults = filteredResults.filter(
        (result) => result.sourceType === sourceType
      );
    }

    if (sort === "recent") {
      filteredResults = [...filteredResults].sort(
        (a, b) =>
          Date.parse(b.updatedAt || "1970-01-01") -
          Date.parse(a.updatedAt || "1970-01-01")
      );
    }

    const total = filteredResults.length;
    const startIndex = (page - 1) * perPage;

    const results = filteredResults.slice(
      startIndex,
      startIndex + perPage
    );

    return NextResponse.json({
      query,
      results,
      total,
      page,
      pageCount: Math.ceil(total / perPage),
      perPage,
      facets: {
        sourceTypes,
        domains: Array.from(domainCounts.entries()).map(
          ([domain, count]) => ({ domain, count })
        ),
      },
    });
  } catch (error) {
    console.error("LUCID search error:", error);

    return NextResponse.json(
      { error: "Unable to complete search. Please try again." },
      { status: 500 }
    );
  }
}
