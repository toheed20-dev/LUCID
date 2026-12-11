import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

export function EmptyState({ icon: Icon, title, description, children, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'motion-fade flex flex-col items-center gap-5 rounded-3xl border border-dashed border-border bg-surface/40 px-6 py-12 text-center',
        className,
      )}
    >
      {Icon && (
        <span className="grid size-12 place-items-center rounded-2xl bg-primary/15 text-primary">
          <Icon className="size-6" aria-hidden="true" />
        </span>
      )}
      <div className="max-w-md space-y-2">
        <h3 className="font-display text-2xl">{title}</h3>
        {description && <p className="text-base leading-relaxed text-muted-foreground">{description}</p>}
      </div>
      {children && <div className="flex flex-wrap justify-center gap-2">{children}</div>}
    </div>
  );
}
