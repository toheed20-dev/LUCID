import { FilterChips } from '@/components/ui/filter-chips';
import { searchKindHref } from '@/lib/navigation';
import type { SearchKind } from '@/lib/types';

const TABS: { kind: SearchKind; label: string }[] = [
  { kind: 'web', label: 'Web' },
  { kind: 'ai', label: 'AI answer' },
  { kind: 'images', label: 'Images' },
  { kind: 'news', label: 'News' },
];

export function SearchTabs({ active, query }: { active: SearchKind; query: string }) {
  return (
    <FilterChips
      label="Search type"
      items={TABS.map((tab) => ({
        label: tab.label,
        href: searchKindHref(tab.kind, query),
        active: tab.kind === active,
      }))}
    />
  );
}
