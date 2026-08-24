"use client";

import { useCallback, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import type {
  GalleryCategory,
  GalleryImageConfig,
} from "@/lib/config/types";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface GalleryLightboxProps {
  images: GalleryImageConfig[];
  /** Index of the open image, or null when closed. */
  index: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  categoryLabels: Record<GalleryCategory, string>;
}

export function GalleryLightbox({
  images,
  index,
  onClose,
  onNavigate,
  categoryLabels,
}: GalleryLightboxProps) {
  const isOpen = index !== null && images.length > 0;
  const current = isOpen && index !== null ? images[index] : null;

  const goPrev = useCallback(() => {
    if (index === null || images.length === 0) return;
    onNavigate((index - 1 + images.length) % images.length);
  }, [index, images.length, onNavigate]);

  const goNext = useCallback(() => {
    if (index === null || images.length === 0) return;
    onNavigate((index + 1) % images.length);
  }, [index, images.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, goPrev, goNext]);

  if (!current) {
    return (
      <Dialog open={false} onOpenChange={(open) => !open && onClose()} />
    );
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent aria-label="Gallery image viewer">
        <DialogTitle className="sr-only">{current.alt}</DialogTitle>

        {/* Top chrome */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between p-5">
          <span
            aria-hidden
            className="font-display text-sm tracking-[0.3em] text-muted"
          >
            {String((index ?? 0) + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="pointer-events-auto flex size-11 items-center justify-center border border-line bg-card text-muted transition-colors hover:text-foreground"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Stage */}
        <div className="flex h-full items-center justify-center px-4 py-16 sm:px-12 md:px-28">
          <figure className="flex max-h-full w-full max-w-4xl flex-col items-center">
            <div className="relative h-[68vh] w-full">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </div>
            <figcaption className="mt-6 max-w-full truncate text-center text-sm text-muted">
              {categoryLabels[current.category]} — {current.alt}
            </figcaption>
          </figure>
        </div>

        {/* Navigation */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous image"
          className="absolute inset-y-0 left-0 z-10 flex w-12 items-center justify-center text-muted transition-colors hover:text-accent-strong sm:w-16 md:w-20"
        >
          <ChevronLeft className="size-8" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next image"
          className="absolute inset-y-0 right-0 z-10 flex w-12 items-center justify-center text-muted transition-colors hover:text-accent-strong sm:w-16 md:w-20"
        >
          <ChevronRight className="size-8" strokeWidth={1.5} />
        </button>
      </DialogContent>
    </Dialog>
  );
}
