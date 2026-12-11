'use client';

import { Bookmark, BookmarkCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { savedItemId } from '@/lib/store/reducer';
import { useLucidStore } from '@/lib/store/lucid-store';
import type { SavedItemInput } from '@/lib/types';

export function SaveButton({ item }: { item: SavedItemInput }) {
  const { state, dispatch } = useLucidStore();
  const id = savedItemId(item);
  const saved = state.saved.some((entry) => entry.id === id);

  return (
    <Button
      type="button"
      size="sm"
      variant={saved ? 'secondary' : 'outline'}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${item.title} from workspace` : `Save ${item.title} to workspace`}
      onClick={() => dispatch({ type: 'toggleSaved', item, savedAt: new Date().toISOString() })}
    >
      {saved ? <BookmarkCheck aria-hidden="true" /> : <Bookmark aria-hidden="true" />}
      {saved ? 'Saved' : 'Save'}
    </Button>
  );
}
