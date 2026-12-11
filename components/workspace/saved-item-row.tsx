'use client';

import { Bookmark, BookmarkCheck, Check, Copy, NotebookPen, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Monogram } from '@/components/ui/monogram';
import { formatDate } from '@/lib/format';
import { useLucidStore } from '@/lib/store/lucid-store';
import { cn } from '@/lib/utils';
import type { Collection, SavedItem, SavedKind } from '@/lib/types';

const KIND_LABELS: Record<SavedKind, string> = {
  source: 'Source',
  image: 'Image',
  news: 'News',
  answer: 'AI answer',
  topic: 'Topic',
};

const COPIED_FEEDBACK_MS = 1800;

interface SavedItemRowProps {
  item: SavedItem;
  collections: Collection[];
}

export function SavedItemRow({ item, collections }: SavedItemRowProps) {
  const { dispatch } = useLucidStore();
  const [editingNote, setEditingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState(item.note);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), COPIED_FEEDBACK_MS);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const isExternal = item.url.startsWith('http');
  const headingId = `saved-${item.id}`;
  const noteId = `note-${item.id}`;
  const citation = [item.title, item.domain, `Saved ${formatDate(item.savedAt)}`, isExternal ? item.url : null]
    .filter(Boolean)
    .join('. ');

  const titleClass =
    'rounded-sm underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent';

  async function copyCitation() {
    await navigator.clipboard.writeText(citation);
    setCopied(true);
  }

  function saveNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    dispatch({ type: 'setNote', id: item.id, note: noteDraft.trim() });
    setEditingNote(false);
  }

  return (
    <article
      aria-labelledby={headingId}
      className="motion-rise lucid-card-pad space-y-5 rounded-2xl border border-border bg-surface/60 transition-colors duration-300 hover:border-primary/30"
    >
      <div className="flex items-start gap-4">
        <Monogram label={item.domain} size="md" className="hidden sm:inline-flex" />
        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span className="rounded-full bg-accent/15 px-2.5 py-0.5 font-medium text-accent">{KIND_LABELS[item.kind]}</span>
            <span>{item.domain}</span>
            <span>Saved {formatDate(item.savedAt)}</span>
            {item.bookmarked && (
              <span className="inline-flex items-center gap-1 text-primary">
                <Bookmark className="size-4 fill-current" aria-hidden="true" />
                Bookmarked
              </span>
            )}
          </div>

          <h3 id={headingId} className="font-display text-2xl leading-snug text-balance">
            {isExternal ? (
              <a href={item.url} target="_blank" rel="noopener noreferrer" className={titleClass}>
                {item.title}
              </a>
            ) : (
              <Link href={item.url} className={titleClass}>
                {item.title}
              </Link>
            )}
          </h3>
        </div>
      </div>

      {editingNote ? (
        <form onSubmit={saveNote} className="space-y-3">
          <label htmlFor={noteId} className="text-sm font-medium">
            Research note
          </label>
          <textarea
            id={noteId}
            rows={3}
            value={noteDraft}
            onChange={(event) => setNoteDraft(event.target.value)}
            placeholder="Why does this source matter?"
            className="w-full resize-y rounded-xl border border-input bg-background/60 p-3 text-base placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          />
          <div className="flex gap-2">
            <Button type="submit" size="sm">
              Save note
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={() => setEditingNote(false)}>
              Cancel
            </Button>
          </div>
        </form>
      ) : (
        <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl bg-background/40 p-4">
          <p className={cn('text-base leading-relaxed', item.note ? 'text-foreground/90' : 'text-muted-foreground')}>
            {item.note || 'No note yet.'}
          </p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setNoteDraft(item.note);
              setEditingNote(true);
            }}
          >
            <NotebookPen aria-hidden="true" />
            {item.note ? 'Edit note' : 'Add note'}
          </Button>
        </div>
      )}

      {collections.length > 0 && (
        <div role="group" aria-label="Collections" className="flex flex-wrap gap-2">
          {collections.map((collection) => {
            const member = item.collectionIds.includes(collection.id);
            return (
              <button
                key={collection.id}
                type="button"
                aria-pressed={member}
                onClick={() => dispatch({ type: 'toggleCollectionMembership', id: item.id, collectionId: collection.id })}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors duration-300',
                  member
                    ? 'border-transparent bg-primary/20 text-foreground'
                    : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground',
                )}
              >
                {member && <Check className="size-4" aria-hidden="true" />}
                {collection.name}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-pressed={item.bookmarked}
          onClick={() => dispatch({ type: 'toggleBookmark', id: item.id })}
        >
          {item.bookmarked ? <BookmarkCheck aria-hidden="true" /> : <Bookmark aria-hidden="true" />}
          {item.bookmarked ? 'Bookmarked' : 'Bookmark'}
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={copyCitation}>
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {copied ? 'Copied' : 'Copy citation'}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label={`Remove ${item.title} from workspace`}
          onClick={() => dispatch({ type: 'removeSaved', id: item.id })}
        >
          <Trash2 aria-hidden="true" />
          Remove
        </Button>
      </div>
    </article>
  );
}
