"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { TestimonialConfig } from "@/lib/config/types";
import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StarRating } from "@/components/shared/StarRating";
import { Reveal } from "@/components/shared/Reveal";

/** Deterministic pastel-dark avatar background from initials */
function getAvatarColor(name: string) {
  const colors = [
    "hsl(35, 55%, 22%)",
    "hsl(200, 30%, 18%)",
    "hsl(280, 25%, 18%)",
    "hsl(15, 50%, 20%)",
    "hsl(160, 25%, 18%)",
  ];
  const idx = name.charCodeAt(0) % colors.length;
  return colors[idx];
}

function TestimonialCard({
  item,
  featured = false,
}: {
  item: TestimonialConfig;
  featured?: boolean;
}) {
  const initials = item.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <figure
      className={cn(
        "flex h-full flex-col border border-line bg-card p-7 transition-all duration-300",
        featured && "border-accent/30",
      )}
    >
      {/* Stars */}
      <StarRating rating={item.rating} />

      {/* Quote */}
      <blockquote
        className={cn(
          "mt-5 flex-1 leading-relaxed text-foreground/90",
          featured ? "text-lg" : "text-base",
        )}
      >
        &ldquo;{item.quote}&rdquo;
      </blockquote>

      {/* Author */}
      <figcaption className="mt-7 flex items-center gap-4">
        <div
          aria-hidden
          className="flex size-11 shrink-0 items-center justify-center rounded-full border border-accent/30 font-display text-sm font-semibold text-accent"
          style={{ background: getAvatarColor(item.name) }}
        >
          {initials}
        </div>
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-foreground">
            {item.name}
          </p>
          <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-muted">
            {item.service}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const { testimonials } = siteConfig;
  const [active, setActive] = useState(0);
  const total = testimonials.items.length;

  const prev = () => setActive((a) => (a - 1 + total) % total);
  const next = () => setActive((a) => (a + 1) % total);

  return (
    <section
      id={testimonials.id}
      aria-labelledby={`${testimonials.id}-heading`}
      className="scroll-mt-20 border-y border-line bg-surface py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Header row */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="WHAT OUR CLIENTS SAY"
            title="Happy Clients"
            divider
          />
          <Reveal delay={150}>
            <div className="flex items-center gap-3 pb-1">
              <StarRating rating={5} />
              <span className="text-xs uppercase tracking-[0.2em] text-muted">
                {testimonials.sourceLabel}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Desktop — editorial 3-column */}
        <Reveal delay={200} className="mt-16 hidden md:block">
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.items.map((item, index) => (
              <TestimonialCard
                key={item.name}
                item={item}
                featured={index === 0}
              />
            ))}
          </div>
        </Reveal>

        {/* Mobile carousel */}
        <div className="mt-12 md:hidden">
          <TestimonialCard item={testimonials.items[active]} featured />

          {/* Navigation */}
          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous review"
              className="flex size-10 items-center justify-center border border-line text-muted transition-colors hover:border-accent hover:text-accent-strong"
            >
              <ChevronLeft className="size-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.items.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Go to review ${i + 1}`}
                  className={cn(
                    "h-1.5 transition-all duration-300",
                    i === active ? "w-6 bg-accent" : "w-1.5 bg-muted/40",
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next review"
              className="flex size-10 items-center justify-center border border-line text-muted transition-colors hover:border-accent hover:text-accent-strong"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
