"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";

import type {
  GalleryCategory,
  GalleryImageConfig,
  ImageRatio,
} from "@/lib/config/types";
import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { GalleryLightbox } from "./GalleryLightbox";

const ratioClasses: Record<ImageRatio, string> = {
  portrait: "aspect-[3/4]",
  square: "aspect-square",
  landscape: "aspect-[4/3]",
};

type Filter = GalleryCategory | "all";

export function Gallery() {
  const { gallery } = siteConfig;
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = useMemo(
    () =>
      (Object.keys(gallery.categoryLabels) as GalleryCategory[]).filter((cat) =>
        gallery.items.some((item) => item.category === cat),
      ),
    [gallery],
  );

  const visibleItems: GalleryImageConfig[] =
    filter === "all"
      ? gallery.items
      : gallery.items.filter((item) => item.category === filter);

  return (
    <section
      id={gallery.id}
      aria-labelledby={`${gallery.id}-heading`}
      className="scroll-mt-20 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <SectionHeading
            eyebrow="OUR WORK"
            title={gallery.title}
            description={gallery.description}
            className="max-w-xl"
            divider
          />

          {/* Category filters — horizontally scrollable on small screens */}
          <Reveal delay={150}>
            <div
              role="group"
              aria-label="Filter work by category"
              className="flex max-w-full gap-2 overflow-x-auto pb-1"
            >
              <FilterChip
                active={filter === "all"}
                onClick={() => setFilter("all")}
              >
                All Work
              </FilterChip>
              {categories.map((category) => (
                <FilterChip
                  key={category}
                  active={filter === category}
                  onClick={() => setFilter(category)}
                >
                  {gallery.categoryLabels[category]}
                </FilterChip>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Masonry */}
        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {visibleItems.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setOpenIndex(index)}
              className="group relative block w-full cursor-pointer break-inside-avoid overflow-hidden border border-line text-left"
            >
              <div className={cn("relative w-full", ratioClasses[item.ratio])}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                {/* Hover overlay */}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span
                  aria-hidden
                  className="absolute bottom-4 left-4 translate-y-2 text-[11px] font-bold uppercase tracking-[0.26em] text-accent opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  {gallery.categoryLabels[item.category]}
                </span>
                <span
                  aria-hidden
                  className="absolute right-3 top-3 flex size-9 items-center justify-center border border-line bg-card/90 text-muted opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100"
                >
                  <Expand className="size-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <GalleryLightbox
        images={visibleItems}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={setOpenIndex}
        categoryLabels={gallery.categoryLabels}
      />
    </section>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "shrink-0 whitespace-nowrap border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] transition-colors",
        active
          ? "border-accent bg-accent text-[#171309]"
          : "border-line bg-transparent text-muted hover:border-accent hover:text-accent-strong",
      )}
    >
      {children}
    </button>
  );
}
