import Link from 'next/link';
import { cn } from '@/lib/utils';

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={cn('size-7 shrink-0', className)}>
      <circle cx="16" cy="16" r="13" strokeWidth="1.75" style={{ stroke: 'var(--primary)' }} />
      <path d="M16 7.5 23 20.5H9Z" style={{ fill: 'var(--accent)' }} />
      <path
        d="M3.5 16H7.5M24.5 16H28.5"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.5"
        style={{ stroke: 'var(--foreground)' }}
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="LUCID home"
      className={cn('group inline-flex items-center gap-2.5 rounded-lg', className)}
    >
      <LogoMark className="transition-transform duration-500 group-hover:rotate-12" />
      <span className="text-sm font-semibold tracking-[0.34em] text-foreground">LUCID</span>
    </Link>
  );
}
