import { NextResponse } from 'next/server';
import type {
  SourceType,
  WebResult,
  WebSearchResponse,
} from '@/lib/types';
import { SOURCE_TYPES } from '@/lib/types';

export const runtime = 'nodejs';

type TavilyResult = {
  title: string;
  url: string;
  content: string;
};

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const query = (params.get('query') ?? '').trim();

  const readNumber = (name: string, fallback: number) => {
    const value = Number(params.get(name));
    return Number.isFinite(value) && value >= 1
      ? Math.floor(value)
      : fallback;
  };

  const page = readNumber('page', 1);
  const perPage = Math.min(readNumber('perPage', 8), 20);

  const facets: WebSearchResponse['facets'] = {
    sourceTypes: {
      academic: 0,
      editorial: 0,
      documentation: 0,
      community: 0,
    },
    domains: [],
  };

  if (!query) {
    return NextResponse.json({
      query,
      results: [],
      total: 0,
      page: 1,
      pageCount: 1,
      perPage,
      facets,
    });
  }

  const apiKey = process.env.TAVILY_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: 'Search API key is missing.' },
      { status: 500 }
    );
  }

  try {
    const response = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        query,
        search_depth: 'basic',
        max_results: 20,
      }),
      cache: 'no-store',
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Live search failed. Try again.' },
        { status: 502 }
      );
    }

    const data: { results: TavilyResult[] } =
      await response.json();

    const results: WebResult[] = [];

    for (const item of data.results ?? []) {
      try {
        const url = new URL(item.url);
        if (!['http:', 'https:'].includes(url.protocol)) continue;

        results.push({
          id: item.url,
          title: item.title,
          url: item.url,
          domain: url.hostname,
          snippet: item.content,
          tags: [],
          sourceType: 'editorial',
          updatedAt: '',
          readingMinutes: 1,
        });
      } catch {
        continue;
      }
    }

    const requestedType = params.get('sourceType');
    const sourceType = SOURCE_TYPES.find(
      (type: SourceType) => type === requestedType
    );

    const filtered = sourceType
      ? results.filter((item) => item.sourceType === sourceType)
      : results;

    const domains = new Map<string, number>();

    for (const item of results) {
      facets.sourceTypes[item.sourceType] += 1;
      domains.set(item.domain, (domains.get(item.domain) ?? 0) + 1);
    }

    facets.domains = [...domains.entries()]
      .map(([domain, count]) => ({ domain, count }))
      .sort((a, b) => b.count - a.count);

    const total = filtered.length;
    const pageCount = Math.max(1, Math.ceil(total / perPage));
    const safePage = Math.min(page, pageCount);
    const start = (safePage - 1) * perPage;

    return NextResponse.json({
      query,
      results: filtered.slice(start, start + perPage),
      total,
      page: safePage,
      pageCount,
      perPage,
      facets,
    });
  } catch {
    return NextResponse.json(
      { error: 'Could not connect to live search.' },
      { status: 502 }
    );
  }
}