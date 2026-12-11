'use client';

import Image from 'next/image';
import { useState } from 'react';
import { SaveButton } from '@/components/search/save-button';
import { Modal } from '@/components/ui/modal';
import type { ImageItem } from '@/lib/types';

const MAX_STAGGER_ITEMS = 8;

export function ImageGrid({ images }: { images: ImageItem[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeImage = images.find((image) => image.id === activeId) ?? null;

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {images.map((image, index) => (
          <li key={image.id}>
            <button
              type="button"
              onClick={() => setActiveId(image.id)}
              aria-label={`View ${image.title}`}
              className="group motion-rise relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-surface text-left"
              style={{ animationDelay: `${Math.min(index, MAX_STAGGER_ITEMS) * 60}ms` }}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent"
              />
              <span className="absolute inset-x-0 bottom-0 p-4">
                <span className="block text-base font-medium text-foreground">{image.title}</span>
                <span className="block text-sm text-muted-foreground">{image.category}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Modal
        open={activeImage !== null}
        onClose={() => setActiveId(null)}
        title={activeImage?.title ?? 'Image'}
        description={activeImage?.caption}
      >
        {activeImage && (
          <div className="space-y-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="(min-width: 768px) 40rem, 92vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
              <span>Photo by {activeImage.credit}</span>
              <a
                href={activeImage.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 transition-colors hover:text-accent"
              >
                {activeImage.sourceDomain}
              </a>
            </div>
            <ul className="flex flex-wrap gap-2">
              {activeImage.tags.map((tag) => (
                <li key={tag} className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">
                  {tag}
                </li>
              ))}
            </ul>
            <SaveButton
              item={{
                kind: 'image',
                refId: activeImage.id,
                title: activeImage.title,
                url: activeImage.sourceUrl,
                domain: activeImage.sourceDomain,
              }}
            />
          </div>
        )}
      </Modal>
    </>
  );
}
