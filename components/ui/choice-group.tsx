'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface ChoiceOption<T extends string> {
  value: T;
  label: string;
  description?: string;
  preview?: ReactNode;
}

interface ChoiceGroupProps<T extends string> {
  legend: string;
  name: string;
  value: T;
  options: ChoiceOption<T>[];
  onChange: (value: T) => void;
  className?: string;
}

export function ChoiceGroup<T extends string>({ legend, name, value, options, onChange, className }: ChoiceGroupProps<T>) {
  return (
    <fieldset className={cn('space-y-3', className)}>
      <legend className="mb-3 font-medium">{legend}</legend>
      <div className="grid gap-3 sm:grid-cols-3">
        {options.map((option) => {
          const checked = option.value === value;
          return (
            <label
              key={option.value}
              className={cn(
                'group relative flex cursor-pointer flex-col gap-3 rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                checked ? 'border-primary bg-primary/10' : 'border-border bg-surface/60 hover:border-primary/40',
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              {option.preview}
              <span className="font-medium">{option.label}</span>
              {option.description && (
                <span className="text-sm leading-relaxed text-muted-foreground">{option.description}</span>
              )}
              <span
                aria-hidden="true"
                className={cn(
                  'absolute top-4 right-4 size-3 rounded-full border transition-colors',
                  checked ? 'border-primary bg-primary' : 'border-border',
                )}
              />
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
