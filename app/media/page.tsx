import { Images } from 'lucide-react';
import type { Metadata } from 'next';
import { ImageGrid } from '@/components/media/image-grid';
import { NewsFeed } from '@/components/media/news-feed';
import { SearchTabs } from '@/components/search/search-tabs';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';
import { FilterChips } from '@/components/ui/filter-chips';
import { SectionHeader } from '@/components/ui/section-header';
import { IMAGE_CATEGORIES, NEWS_CATEGORIES } from '@/lib/data/media';
import { parseImageCategory, parseMediaType, parseNewsCategory } from '@/lib/search/params';
import { buildHref, getParam, type SearchParamsInput } from '@/lib/search/query';
import { searchImages, searchNews } from '@/lib/search/service';

export const metadata: Metadata = {
  title: 'Images & news',
};

export default async function MediaPage({ searchParams }: { searchParams: SearchParamsInput }) {
  const params = await searchParams;
  const type = parseMediaType(getParam(params, 'type'));
  const query = (getParam(params, 'q') ?? '').trim();
  const imageCategory = type === 'images' ? parseImageCategory(getParam(params, 'category')) : undefined;
  const newsCategory = type === 'news' ? parseNewsCategory(getParam(params, 'category')) : undefined;
  const activeCategory = imageCategory ?? newsCategory;

  const [images, news] = await Promise.all([
    type === 'images' ? searchImages({ query, category: imageCategory }) : Promise.resolve([]),
    type === 'news' ? searchNews({ query, category: newsCategory }) : Promise.resolve([]),
  ]);

  const categories: readonly string[] = type === 'images' ? IMAGE_CATEGORIES : NEWS_CATEGORIES;
  const categoryHref = (category?: string) => buildHref('/media', { type, q: query || undefined, category });
  const categoryItems = [
    { label: 'All', href: categoryHref(), active: !activeCategory },
    ...categories.map((category) => ({
      label: category,
      href: categoryHref(category),
      active: category === activeCategory,
    })),
  ];

  return (
    <Container className="space-y-8 py-8 sm:py-12">
      <SectionHeader
        as="h1"
        eyebrow="Media"
        title="Images & news"
        description="Visual search across a curated photo library, and a categorized news desk. Sample content only."
      />

      <SearchTabs active={type} query={query} />

      <form
        key={`${type}-${query}-${activeCategory ?? ''}`}
        role="search"
        method="get"
        action="/media"
        className="flex flex-col gap-3 sm:flex-row"
      >
        <input type="hidden" name="type" value={type} />
        {activeCategory && <input type="hidden" name="category" value={activeCategory} />}
        <label htmlFor="media-search" className="sr-only">
          {type === 'images' ? 'Search images' : 'Search news'}
        </label>
        <input
          id="media-search"
          type="search"
          name="q"
          defaultValue={query}
          placeholder={type === 'images' ? 'Search by subject, place, or texture' : 'Search headlines by topic'}
          className="h-12 flex-1 rounded-xl border border-input bg-surface/60 px-4 text-base placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        />
        <Button type="submit" variant="secondary" size="lg">
          Search
        </Button>
      </form>

      <FilterChips label="Categories" items={categoryItems} />

      {type === 'images' ? (
        images.length > 0 ? (
          <ImageGrid images={images} />
        ) : (
          <EmptyState
            icon={Images}
            title="No images match"
            description="Try a broader subject, or clear the category filter."
          />
        )
      ) : (
        <NewsFeed items={news} grouped={!newsCategory} />
      )}
    </Container>
  );
}
