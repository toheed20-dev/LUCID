import { NextRequest, NextResponse } from "next/server";
import { crawlWebsite } from "@/lib/crawler/crawler";
import {
  createSearchIndex,
  searchDocuments,
} from "@/lib/indexer/indexer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return new NextResponse("Not Found", { status: 404 });
  }

  try {
    const query = request.nextUrl.searchParams.get("query") || "domains";

    const crawl = await crawlWebsite("https://www.iana.org", {
      maxPages: 3,
      maxDepth: 1,
      allowedDomains: ["iana.org"],
    });

    const documents = createSearchIndex(crawl.pages);
    const matches = searchDocuments(query, documents);

    return NextResponse.json({
      success: true,
      query,
      totalCrawled: crawl.pages.length,
      totalIndexed: documents.length,
      totalMatches: matches.length,
      failed: crawl.failed,
      results: matches.map(({ document, score }) => ({
        title: document.title,
        url: document.url,
        score,
      })),
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Pipeline test failed",
      },
      { status: 500 }
    );
  }
}