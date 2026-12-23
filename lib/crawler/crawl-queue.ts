
export class CrawlQueue {
  private queue: string[] = [];
  private queued = new Set<string>();
  private visited = new Set<string>();

  add(url: string): void {
    if (this.queued.has(url) || this.visited.has(url)) {
      return;
    }

    this.queue.push(url);
    this.queued.add(url);
  }

  next(): string | null {
    const url = this.queue.shift();

    if (!url) {
      return null;
    }

    this.queued.delete(url);
    this.visited.add(url);

    return url;
  }

  hasVisited(url: string): boolean {
    return this.visited.has(url);
  }

  get size(): number {
    return this.queue.length;
  }
}
