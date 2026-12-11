import { Compass, Images, Library, Search, Sparkles, type LucideIcon } from 'lucide-react';
import Link from 'next/link';

interface Lens {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const LENSES: Lens[] = [
  {
    href: '/search',
    title: 'Ranked web',
    description: 'Relevance-scored sources with snippets, source types, and time filters.',
    icon: Search,
  },
  {
    href: '/ai',
    title: 'Cited answers',
    description: 'Clear answers where every claim links back to a source you can open.',
    icon: Sparkles,
  },
  {
    href: '/explore',
    title: 'Explore',
    description: 'Walk a knowledge map from one idea to the next and keep your trail.',
    icon: Compass,
  },
  {
    href: '/media',
    title: 'Images & news',
    description: 'Visual grids for photography and a categorized news desk.',
    icon: Images,
  },
  {
    href: '/workspace',
    title: 'Research',
    description: 'Saved sources, bookmarks, notes, and collections in one workspace.',
    icon: Library,
  },
];

export function LensGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {LENSES.map(({ href, title, description, icon: Icon }) => (
        <li key={href}>
          <Link
            href={href}
            className="group flex h-full flex-col gap-5 rounded-3xl border border-border bg-surface/50 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:bg-surface-raised/60 hover:shadow-[0_30px_70px_-40px_var(--glow)]"
          >
            <span className="grid size-12 place-items-center rounded-2xl bg-primary/15 text-primary transition-colors duration-300 group-hover:bg-accent/15 group-hover:text-accent">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <span className="space-y-2">
              <span className="block font-display text-2xl">{title}</span>
              <span className="block text-base leading-relaxed text-muted-foreground">{description}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
