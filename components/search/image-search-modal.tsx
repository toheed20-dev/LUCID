'use client';

import { ImageUp } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useId, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { buildHref } from '@/lib/search/query';

interface ImageSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function ImageSearchModal({ open, onClose }: ImageSearchModalProps) {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [hint, setHint] = useState('');
  const inputId = useId();
  const hintId = useId();

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) return;
    onClose();
    router.push(buildHref('/media', { type: 'images', q: hint.trim() || undefined }));
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Search by image"
      description="Your image stays in this browser. Matching is simulated against tags in LUCID's sample library."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <label
          htmlFor={inputId}
          className="group flex aspect-video cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-dashed border-border bg-background/60 text-center transition-colors hover:border-primary/60 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
        >
          {previewUrl ? (
            <span className="relative block size-full">
              <Image src={previewUrl} alt="Selected image preview" fill unoptimized sizes="40rem" className="object-contain" />
            </span>
          ) : (
            <>
              <span className="grid size-12 place-items-center rounded-2xl bg-primary/15 text-primary">
                <ImageUp className="size-6" aria-hidden="true" />
              </span>
              <span className="text-base font-medium">Choose an image</span>
              <span className="text-sm text-muted-foreground">PNG, JPG, or WebP</span>
            </>
          )}
          <input
            id={inputId}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          />
        </label>

        <div className="space-y-2">
          <label htmlFor={hintId} className="text-sm font-medium">
            Add a hint (optional)
          </label>
          <input
            id={hintId}
            value={hint}
            onChange={(event) => setHint(event.target.value)}
            placeholder="e.g. night sky, stairs, ocean"
            className="h-11 w-full rounded-xl border border-input bg-background/60 px-4 text-base placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          />
        </div>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={!file}>
            Find similar images
          </Button>
        </div>
      </form>
    </Modal>
  );
}
