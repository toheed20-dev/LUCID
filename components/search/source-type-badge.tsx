import { cn } from '@/lib/utils';
import type { SourceType } from '@/lib/types';

const SOURCE_LABELS: Record<SourceType, string> = {
  academic: 'Academic',
  editorial: 'Editorial',
  documentation: 'Documentation',
  community: 'Community',
};

const SOURCE_STYLES: Record<SourceType, string> = {
  academic: 'bg-accent/15 text-accent',
  editorial: 'bg-primary/15 text-primary',
  documentation: 'bg-foreground/10 text-foreground',
  community: 'bg-muted text-muted-foreground',
};

export function SourceTypeBadge({ type, className }: { type: SourceType; className?: string }) {
  return (
    <span
      className={cn(
        'source-details inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-medium',
        SOURCE_STYLES[type],
        className,
      )}
    >
      {SOURCE_LABELS[type]}
    </span>
  );
}

export function getSourceTypeLabel(type: SourceType): string {
  return SOURCE_LABELS[type];
}
