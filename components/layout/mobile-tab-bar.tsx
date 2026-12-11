'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { isNavItemActive, primaryNavItems } from '@/lib/navigation';
import { cn } from '@/lib/utils';

export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary mobile" className="glass-panel fixed inset-x-0 bottom-0 z-40 border-t border-border md:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-5 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {primaryNavItems.map((item) => {
          const active = isNavItemActive(item, pathname);
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex flex-col items-center gap-1 rounded-xl py-1 text-sm font-medium transition-colors',
                  active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <span
                  className={cn(
                    'grid h-7 w-14 place-items-center rounded-full transition-colors',
                    active && 'bg-primary/20 text-primary',
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
