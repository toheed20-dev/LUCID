 import { NextResponse } from "next/server";
import { crawlWebsite } from "@/lib/crawler/crawler";
import type { CrawlPage } from "@/lib/crawler/types";

export async function GET() {
  if (process.env.NODE_ENV === "production") {
    return new NextResponse("Not Found", {
      status: 404,
    });
  }

  try {
    const result = await crawlWebsite(
      "https://www.iana.org",
      {
        maxPages: 3,
        maxDepth: 1,
        allowedDomains: ["iana.org"],
      }
    );

    return NextResponse.json({
      success: true,
      totalPages: result.pages.length,
      visited: result.visited,
      failed: result.failed,

      pages: result.pages.map((page: CrawlPage) => ({
        url: page.url,
        title: page.title,
        description: page.description,
        linksFound: page.links.length,
      })),
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Crawler test failed",
      },
      { status: 500 }
    );
  }
}
