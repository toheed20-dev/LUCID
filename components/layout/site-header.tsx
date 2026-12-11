'use client';

import { Settings, UserRound, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/brand/logo';
import { buttonVariants } from '@/components/ui/button';
import { isNavItemActive, primaryNavItems } from '@/lib/navigation';
import { cn } from '@/lib/utils';

const utilityItems: { label: string; href: string; icon: LucideIcon }[] = [
  { label: 'Profile', href: '/profile', icon: UserRound },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="glass-panel sticky top-0 z-40 border-b border-border">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {primaryNavItems.map((item) => {
              const active = isNavItemActive(item, pathname);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative inline-flex items-center rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:text-foreground',
                      active ? 'text-foreground' : 'text-muted-foreground',
                    )}
                  >
                    {item.label}
                    {active && <span aria-hidden="true" className="absolute inset-x-3.5 bottom-0 h-0.5 rounded-full bg-brand-gradient" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          {utilityItems.map(({ label, href, icon: Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-label={label}
                title={label}
                aria-current={active ? 'page' : undefined}
                className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), active && 'bg-muted text-foreground')}
              >
                <Icon aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
