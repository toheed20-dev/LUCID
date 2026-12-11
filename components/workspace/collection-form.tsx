'use client';

import { FolderPlus } from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { createId } from '@/lib/ids';
import { useLucidStore } from '@/lib/store/lucid-store';

const NAME_MAX_LENGTH = 60;

export function CollectionForm() {
  const { dispatch } = useLucidStore();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const nameId = useId();
  const descriptionId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) return;
    dispatch({
      type: 'createCollection',
      collection: { id: createId('collection'), name: trimmedName, description: description.trim() },
    });
    setName('');
    setDescription('');
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-border bg-surface/50 p-4">
      <p className="flex items-center gap-2 font-medium">
        <FolderPlus className="size-5 text-accent" aria-hidden="true" />
        New collection
      </p>
      <div className="space-y-1.5">
        <label htmlFor={nameId} className="text-sm text-muted-foreground">
          Name
        </label>
        <input
          id={nameId}
          required
          maxLength={NAME_MAX_LENGTH}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. Climate briefing"
          className="h-11 w-full rounded-xl border border-input bg-background/60 px-3 text-base placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        />
      </div>
      <div className="space-y-1.5">
        <label htmlFor={descriptionId} className="text-sm text-muted-foreground">
          Description (optional)
        </label>
        <input
          id={descriptionId}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className="h-11 w-full rounded-xl border border-input bg-background/60 px-3 text-base placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        />
      </div>
      <Button type="submit" className="w-full" disabled={!name.trim()}>
        Create collection
      </Button>
    </form>
  );
}
