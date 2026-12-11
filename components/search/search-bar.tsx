'use client';

import { ArrowRight, ImageUp, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ImageSearchModal } from '@/components/search/image-search-modal';
import { ModeToggle } from '@/components/search/mode-toggle';
import { VoiceSearchButton } from '@/components/search/voice-search-button';
import { Button } from '@/components/ui/button';
import { createId } from '@/lib/ids';
import { buildHref } from '@/lib/search/query';
import { useLucidStore } from '@/lib/store/lucid-store';
import { cn } from '@/lib/utils';
import type { SearchMode } from '@/lib/types';

const MODE_HINTS: Record<SearchMode, string> = {
  web: 'Ranked sources with snippets and filters',
  ai: 'A cited answer with follow-up questions',
};

interface SearchBarProps {
  initialQuery?: string;
  /** Defaults to the mode saved in Settings. */
  initialMode?: SearchMode;
  variant?: 'hero' | 'compact';
}

export function SearchBar({ initialQuery = '', initialMode, variant = 'compact' }: SearchBarProps) {
  const router = useRouter();
  const { state, dispatch } = useLucidStore();
  const [query, setQuery] = useState(initialQuery);
  const [mode, setMode] = useState<SearchMode>(initialMode ?? state.preferences.defaultMode);
  const [imageOpen, setImageOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const hero = variant === 'hero';

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return;
      event.preventDefault();
      inputRef.current?.focus();
    }
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  function runSearch(nextQuery: string, nextMode: SearchMode) {
    const trimmed = nextQuery.trim();
    if (!trimmed) return;
    dispatch({
      type: 'recordSearch',
      query: trimmed,
      mode: nextMode,
      id: createId('history'),
      createdAt: new Date().toISOString(),
    });
    router.push(buildHref(nextMode === 'ai' ? '/ai' : '/search', { q: trimmed }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runSearch(query, mode);
  }

  function handleModeChange(nextMode: SearchMode) {
    setMode(nextMode);
    if (!hero && query.trim()) runSearch(query, nextMode);
  }

  function handleTranscript(transcript: string) {
    setQuery(transcript);
    runSearch(transcript, mode);
  }

  return (
    <div className={cn('w-full', hero && 'mx-auto max-w-3xl')}>
      <form
        role="search"
        onSubmit={handleSubmit}
        className={cn(
          'group rounded-[1.4rem] bg-brand-gradient p-px transition-opacity duration-500',
          'opacity-80 shadow-[0_30px_80px_-40px_var(--glow)] focus-within:opacity-100',
        )}
      >
        <div className="rounded-[1.35rem] bg-surface/95 p-2 backdrop-blur-xl sm:p-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1">
            <ModeToggle value={mode} onChange={handleModeChange} />
            <p className="hidden text-sm text-muted-foreground md:block">{MODE_HINTS[mode]}</p>
          </div>

          <div className="mt-2 flex items-center gap-1 sm:gap-2">
            <label htmlFor={inputId} className="pl-2 sm:pl-3">
              <span className="sr-only">Search LUCID</span>
              <Search className="size-5 text-muted-foreground" aria-hidden="true" />
            </label>
            <input
              id={inputId}
              ref={inputRef}
              type="search"
              name="q"
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={mode === 'ai' ? 'Ask a question. Get a cited answer.' : 'Search the web by topic, source, or idea'}
              className={cn(
                'min-w-0 flex-1 bg-transparent font-sans text-foreground placeholder:text-muted-foreground/80 focus:outline-none',
                hero ? 'h-14 text-lg sm:text-xl' : 'h-12 text-base',
              )}
            />
            <VoiceSearchButton onTranscript={handleTranscript} />
            <Button
              type="button"
              variant="ghost"
              size="icon-lg"
              aria-label="Search by image"
              title="Search by image"
              onClick={() => setImageOpen(true)}
            >
              <ImageUp aria-hidden="true" />
            </Button>
            <Button type="submit" size="lg" className="rounded-xl px-4">
              <span className="hidden sm:inline">Search</span>
              <ArrowRight aria-hidden="true" />
              <span className="sr-only sm:hidden">Submit search</span>
            </Button>
          </div>
        </div>
      </form>

      <ImageSearchModal open={imageOpen} onClose={() => setImageOpen(false)} />
    </div>
  );
}
