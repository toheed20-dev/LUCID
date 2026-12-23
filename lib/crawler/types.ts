
export interface CrawlPage {
  url: string;
  title: string;
  description: string;
  content: string;
  links: string[];
  statusCode: number;
  crawledAt: string;
}

export interface CrawlOptions {
  maxPages?: number;
  maxDepth?: number;
  allowedDomains?: string[];
}

export interface CrawlResult {
  pages: CrawlPage[];
  visited: string[];
  failed: string[];
}
