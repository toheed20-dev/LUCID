import { getDomainHue } from '@/lib/format';
import { cn } from '@/lib/utils';

type MonogramSize = 'sm' | 'md' | 'lg';

interface MonogramProps {
  /** Domain or name. Its first letter is shown, and its hash picks a stable hue. */
  label: string;
  size?: MonogramSize;
  className?: string;
}

const sizeClasses: Record<MonogramSize, string> = {
  sm: 'size-6 text-sm',
  md: 'size-9 text-base',
  lg: 'size-14 text-xl',
};

export function Monogram({ label, size = 'md', className }: MonogramProps) {
  const hue = getDomainHue(label);
  const letter = label.replace(/^www\./, '').charAt(0).toUpperCase();

  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-xl font-semibold',
        sizeClasses[size],
        className,
      )}
      style={{
        backgroundColor: `hsl(${hue} 80% 60% / 0.16)`,
        color: `hsl(${hue} 90% 78%)`,
        boxShadow: `inset 0 0 0 1px hsl(${hue} 80% 60% / 0.35)`,
      }}
    >
      {letter}
    </span>
  );
}
