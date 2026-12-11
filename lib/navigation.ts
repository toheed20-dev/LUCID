import { Compass, Images, Library, Search, Sparkles, type LucideIcon } from 'lucide-react';
import { buildHref } from '@/lib/search/query';
import type { SearchKind } from '@/lib/types';

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Path prefixes that keep this item active. */
  match: string[];
}

export const primaryNavItems: NavItem[] = [
  { label: 'Search', href: '/search', icon: Search, match: ['/', '/search'] },
  { label: 'AI', href: '/ai', icon: Sparkles, match: ['/ai'] },
  { label: 'Explore', href: '/explore', icon: Compass, match: ['/explore'] },
  { label: 'Media', href: '/media', icon: Images, match: ['/media'] },
  { label: 'Research', href: '/workspace', icon: Library, match: ['/workspace'] },
];

export function isNavItemActive(item: NavItem, pathname: string): boolean {
  return item.match.some((prefix) => (prefix === '/' ? pathname === '/' : pathname.startsWith(prefix)));
}

export const SEARCH_KIND_LABELS: Record<SearchKind, string> = {
  web: 'Web',
  ai: 'AI answer',
  images: 'Images',
  news: 'News',
};

export function searchKindHref(kind: SearchKind, query: string): string {
  switch (kind) {
    case 'ai':
      return buildHref('/ai', { q: query });
    case 'images':
      return buildHref('/media', { type: 'images', q: query });
    case 'news':
      return buildHref('/media', { type: 'news', q: query });
    case 'web':
      return buildHref('/search', { q: query });
  }
}
