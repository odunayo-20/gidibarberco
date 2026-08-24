"use client";

import { useCallback, useEffect, useState } from "react";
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

  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const goPrev = useCallback(() => {
    if (index === null || images.length === 0) return;
    onNavigate((index - 1 + images.length) % images.length);
  }, [index, images.length, onNavigate]);

  const goNext = useCallback(() => {
    if (index === null || images.length === 0) return;
    onNavigate((index + 1) % images.length);
  }, [index, images.length, onNavigate]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, goPrev, goNext]);

  // Touch handlers for swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diffX = touchStartX - touchEndX;

    // Minimum swipe distance threshold (50px)
    if (Math.abs(diffX) > 50) {
      if (diffX > 0) {
        goNext();
      } else {
        goPrev();
      }
    }
    setTouchStartX(null);
  };

  if (!current) {
    return (
      <Dialog open={false} onOpenChange={(open) => !open && onClose()} />
    );
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        aria-label="Gallery image viewer"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="touch-pan-y"
      >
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
            className="pointer-events-auto flex size-11 items-center justify-center border border-line bg-card text-muted transition-colors hover:text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Stage */}
        <div className="flex h-full items-center justify-center px-4 py-12 sm:px-12 md:px-28">
          <figure className="flex max-h-full w-full max-w-4xl flex-col items-center">
            <div className="relative h-[65vh] w-full">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="(max-width: 768px) 95vw, 80vw"
                className="object-contain select-none"
                priority
              />
            </div>
            <figcaption className="mt-4 max-w-full truncate text-center text-sm text-muted">
              {categoryLabels[current.category]} — {current.alt}
            </figcaption>
          </figure>
        </div>

        {/* Floating Navigation Controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous image"
          className="absolute left-2 top-1/2 z-30 flex size-11 -translate-y-1/2 items-center justify-center border border-line bg-card/80 text-muted backdrop-blur-sm transition-colors hover:bg-card hover:text-accent-strong focus:outline-none focus:ring-2 focus:ring-accent sm:left-4 sm:size-12 md:left-6"
        >
          <ChevronLeft className="size-5 sm:size-6" strokeWidth={2} />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next image"
          className="absolute right-2 top-1/2 z-30 flex size-11 -translate-y-1/2 items-center justify-center border border-line bg-card/80 text-muted backdrop-blur-sm transition-colors hover:bg-card hover:text-accent-strong focus:outline-none focus:ring-2 focus:ring-accent sm:right-4 sm:size-12 md:right-6"
        >
          <ChevronRight className="size-5 sm:size-6" strokeWidth={2} />
        </button>
      </DialogContent>
    </Dialog>
  );
}
