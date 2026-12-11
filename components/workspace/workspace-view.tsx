'use client';

import { Bookmark, FolderOpen, Layers, Library, Trash2, type LucideIcon } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CollectionForm } from '@/components/workspace/collection-form';
import { SavedItemRow } from '@/components/workspace/saved-item-row';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { useLucidStore } from '@/lib/store/lucid-store';
import { cn } from '@/lib/utils';

const ALL_VIEW = 'all';
const BOOKMARKS_VIEW = 'bookmarks';

export function WorkspaceView() {
  const { state, dispatch } = useLucidStore();
  const [selectedView, setSelectedView] = useState(ALL_VIEW);

  const activeCollection = state.collections.find((collection) => collection.id === selectedView);
  const view = selectedView === ALL_VIEW || selectedView === BOOKMARKS_VIEW || activeCollection ? selectedView : ALL_VIEW;
  const viewTitle =
    view === BOOKMARKS_VIEW ? 'Bookmarks' : activeCollection && view === activeCollection.id ? activeCollection.name : 'All saved';

  const items = useMemo(() => {
    const filtered = state.saved.filter((item) => {
      if (view === ALL_VIEW) return true;
      if (view === BOOKMARKS_VIEW) return item.bookmarked;
      return item.collectionIds.includes(view);
    });
    return [...filtered].sort((a, b) => b.savedAt.localeCompare(a.savedAt));
  }, [state.saved, view]);

  const bookmarkCount = state.saved.filter((item) => item.bookmarked).length;

  function deleteCollection(collectionId: string) {
    dispatch({ type: 'deleteCollection', id: collectionId });
    if (selectedView === collectionId) setSelectedView(ALL_VIEW);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-12">
      <aside className="space-y-8">
        <nav aria-label="Library views" className="space-y-1">
          <ViewButton
            label="All saved"
            count={state.saved.length}
            icon={Layers}
            pressed={view === ALL_VIEW}
            onClick={() => setSelectedView(ALL_VIEW)}
          />
          <ViewButton
            label="Bookmarks"
            count={bookmarkCount}
            icon={Bookmark}
            pressed={view === BOOKMARKS_VIEW}
            onClick={() => setSelectedView(BOOKMARKS_VIEW)}
          />

          <p className="px-3 pt-6 pb-2 text-sm font-medium tracking-wide text-muted-foreground uppercase">Collections</p>
          {state.collections.length === 0 && <p className="px-3 text-sm text-muted-foreground">No collections yet.</p>}
          {state.collections.map((collection) => (
            <div key={collection.id} className="flex items-center gap-1">
              <ViewButton
                label={collection.name}
                count={state.saved.filter((item) => item.collectionIds.includes(collection.id)).length}
                icon={FolderOpen}
                pressed={view === collection.id}
                onClick={() => setSelectedView(collection.id)}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={`Delete collection ${collection.name}`}
                onClick={() => deleteCollection(collection.id)}
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </div>
          ))}
        </nav>

        <CollectionForm />
      </aside>

      <section aria-labelledby="workspace-list-title" className="min-w-0 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-4">
          <h2 id="workspace-list-title" className="font-display text-3xl">
            {viewTitle}
          </h2>
          <p className="text-sm text-muted-foreground">
            {items.length} {items.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        {items.length === 0 ? (
          <EmptyState
            icon={Library}
            title="Nothing here yet"
            description="Save sources, images, news, or answers from any search and they will appear here."
          />
        ) : (
          <ul className="space-y-4">
            {items.map((item) => (
              <li key={item.id}>
                <SavedItemRow item={item} collections={state.collections} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

interface ViewButtonProps {
  label: string;
  count: number;
  icon: LucideIcon;
  pressed: boolean;
  onClick: () => void;
}

function ViewButton({ label, count, icon: Icon, pressed, onClick }: ViewButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        'flex min-w-0 flex-1 items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-300',
        pressed ? 'bg-primary/15 text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
      )}
    >
      <Icon className={cn('size-5 shrink-0', pressed && 'text-primary')} aria-hidden="true" />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      <span className="text-sm tabular-nums">{count}</span>
    </button>
  );
}
