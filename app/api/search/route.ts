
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
    return new URL(value).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
}

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function isHomepage(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      (url.pathname === "/" || url.pathname === "") &&
      !url.search
    );
  } catch {
    return false;
  }
}

function getQueryWords(query: string): string[] {
  return normalizeText(query)
    .split(/\s+/)
    .filter((word) => word.length > 1);
}

function matchesQueryDomain(query: string, domain: string): boolean {
  const queryName = normalizeText(query).replace(/\s+/g, "");
  const hostname = domain.toLowerCase().replace(/^www\./, "");
  const domainName = hostname.split(".")[0];

  return queryName.length > 1 && domainName === queryName;
}

function getOfficialDomainScore(
  query: string,
  result: WebResult
): number {
  if (!matchesQueryDomain(query, result.domain)) return 0;

  let score = 100;

  if (isHomepage(result.url)) {
    score += 100;
  } else {
    score += 40;
  }

  const title = normalizeText(result.title);

  if (getQueryWords(query).every((word) => title.includes(word))) {
    score += 20;
  }

  return score;
}

function classifySource(url: string): SourceType {
  const domain = getDomain(url);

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

async function searchTavily(
  apiKey: string,
  searchQuery: string,
  maxResults: number
): Promise<TavilyResult[]> {
  const response = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      api_key: apiKey,
      query: searchQuery,
      search_depth: "basic",
      max_results: maxResults,
      include_answer: false,
      include_raw_content: false,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(20000),
  });

  if (!response.ok) {
    throw new Error("Tavily search request failed.");
  }

  const data = await response.json();

  return Array.isArray(data.results) ? data.results : [];
}

function toWebResult(
  item: TavilyResult,
  index: number,
  page: number
): WebResult | null {
  if (typeof item.url !== "string" || !isValidUrl(item.url)) {
    return null;
  }

  return {
    id: `${page}-${index}-${item.url}`,
    title: item.title?.trim() || "Untitled result",
    url: item.url,
    domain: getDomain(item.url),
    snippet: item.content?.trim() || "",
    tags: [],
    sourceType: classifySource(item.url),
    updatedAt: item.published_date || "",
    readingMinutes: Math.max(
      1,
      Math.ceil((item.content?.length || 300) / 1000)
    ),
  };
}

async function verifyHomepage(domain: string): Promise<TavilyResult | null> {
  try {
    const homepageUrl = `https://${domain}/`;

    const response = await fetch(homepageUrl, {
      method: "GET",
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    const finalUrl = new URL(response.url);
    const finalDomain = getDomain(finalUrl.href);

    const sameDomain =
      finalDomain === domain ||
      finalDomain === `www.${domain}`;

    if (!response.ok || !sameDomain) {
      return null;
    }

    return {
      title: domain,
      url: finalUrl.href,
      content: `Reachable homepage for ${domain}.`,
    };
  } catch (error) {
    console.error(`Homepage verification failed for ${domain}:`, error);
    return null;
  }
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

    // 1. Perform normal web search.
    const rawResults = await searchTavily(apiKey, query, 20);

    // 2. Discover candidate domains matching the exact query.
    const candidateDomains = [
      ...new Set(
        rawResults
          .filter(
            (item) =>
              typeof item.url === "string" &&
              isValidUrl(item.url)
          )
          .map((item) => getDomain(item.url!))
          .filter((domain) => matchesQueryDomain(query, domain))
      ),
    ].slice(0, 3);

    // 3. Verify candidate homepages.
    const verifiedHomepages = await Promise.all(
      candidateDomains.map((domain) => verifyHomepage(domain))
    );

    const officialResults = verifiedHomepages.filter(
      (item): item is TavilyResult => item !== null
    );

    // 4. Combine results and remove duplicate URLs.
    const combinedResults = [...officialResults, ...rawResults];
    const seenUrls = new Set<string>();

    const allResults: WebResult[] = combinedResults
      .filter((item) => {
        if (typeof item.url !== "string") return false;

        const normalizedUrl = item.url.replace(/\/+$/, "").toLowerCase();

        if (seenUrls.has(normalizedUrl)) return false;

        seenUrls.add(normalizedUrl);
        return true;
      })
      .map((item, index) => toWebResult(item, index, page))
      .filter((item): item is WebResult => item !== null);

    // 5. Calculate result facets.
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

    // 6. Apply filters.
    let filteredResults = allResults;

    if (sourceType) {
      filteredResults = filteredResults.filter(
        (result) => result.sourceType === sourceType
      );
    }

    // 7. Sort results.
    if (sort === "recent") {
      filteredResults = [...filteredResults].sort(
        (a, b) =>
          Date.parse(b.updatedAt || "1970-01-01") -
          Date.parse(a.updatedAt || "1970-01-01")
      );
    } else {
      filteredResults = [...filteredResults].sort((a, b) => {
        const scoreDifference =
          getOfficialDomainScore(query, b) -
          getOfficialDomainScore(query, a);

        return scoreDifference !== 0
          ? scoreDifference
          : allResults.indexOf(a) - allResults.indexOf(b);
      });
    }

    // 8. Paginate results.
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
