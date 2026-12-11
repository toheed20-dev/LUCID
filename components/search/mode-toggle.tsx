'use client';

import { Globe, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SearchMode } from '@/lib/types';

const options = [
  { value: 'web', label: 'Web', icon: Globe },
  { value: 'ai', label: 'AI', icon: Sparkles },
] as const satisfies readonly { value: SearchMode; label: string; icon: typeof Globe }[];

interface ModeToggleProps {
  value: SearchMode;
  onChange: (mode: SearchMode) => void;
}

export function ModeToggle({ value, onChange }: ModeToggleProps) {
  return (
    <div role="group" aria-label="Search mode" className="inline-flex rounded-full border border-border bg-background/60 p-1">
      {options.map((option) => {
        const active = option.value === value;
        const Icon = option.icon;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-300',
              active
                ? 'bg-primary text-primary-foreground shadow-[0_0_24px_-6px_var(--glow)]'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
