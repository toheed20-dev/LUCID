import { NextRequest, NextResponse } from "next/server";

import {
  createSearchIndex,
  searchDocuments,
} from "@/lib/indexer/indexer";

import type { CrawlPage } from "@/lib/crawler/types";

export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV === "production") {
    return new NextResponse("Not Found", { status: 404 });
  }

  const samplePages: CrawlPage[] = [
    {
      url: "https://example.com/python",
      title: "Python Programming Guide",
      description: "Learn Python programming",
      content:
        "Python is a powerful programming language. Python is used in AI, machine learning and web development.",
      links: [],
      statusCode: 200,
      crawledAt: new Date().toISOString(),
    },
    {
      url: "https://example.com/javascript",
      title: "JavaScript Development Guide",
      description: "Learn JavaScript development",
      content:
        "JavaScript is used for web development. It helps developers build interactive websites.",
      links: [],
      statusCode: 200,
      crawledAt: new Date().toISOString(),
    },
  ];

  const query = request.nextUrl.searchParams.get("query") || "Python";

  const indexedDocuments = createSearchIndex(samplePages);

  const results = searchDocuments(query, indexedDocuments);

  return NextResponse.json({
    success: true,
    query,
    totalIndexed: indexedDocuments.length,
    totalMatches: results.length,
    indexedDocuments,
    results,
  });
}