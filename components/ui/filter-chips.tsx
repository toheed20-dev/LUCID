import Link from 'next/link';
import { cn } from '@/lib/utils';

export interface FilterChipItem {
  label: string;
  href: string;
  active: boolean;
  count?: number;
}

interface FilterChipsProps {
  label: string;
  items: FilterChipItem[];
  className?: string;
}

export function FilterChips({ label, items, className }: FilterChipsProps) {
  return (
    <nav aria-label={label} className={cn('flex flex-wrap gap-2', className)}>
      {items.map((item) => (
        <Link
          key={`${item.label}-${item.href}`}
          href={item.href}
          aria-current={item.active ? 'page' : undefined}
          className={cn(
            'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all duration-300 hover:-translate-y-px',
            item.active
              ? 'border-transparent bg-primary text-primary-foreground shadow-[0_0_30px_-8px_var(--glow)]'
              : 'border-border bg-surface/50 text-muted-foreground hover:border-primary/40 hover:text-foreground',
          )}
        >
          {item.label}
          {typeof item.count === 'number' && (
            <span className={cn('text-sm tabular-nums', item.active ? 'opacity-80' : 'text-muted-foreground')}>
              {item.count}
            </span>
          )}
        </Link>
      ))}
    </nav>
  );
}
