import { Quote } from "lucide-react";

import type { TestimonialConfig } from "@/lib/config/types";
import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { StarRating } from "@/components/shared/StarRating";
import { Reveal } from "@/components/shared/Reveal";

function TestimonialCard({
  item,
  featured = false,
}: {
  item: TestimonialConfig;
  featured?: boolean;
}) {
  return (
    <figure>
      <Quote
        aria-hidden
        className={cn("fill-accent/15 text-accent", featured ? "size-9" : "size-7")}
        strokeWidth={1}
      />
      <blockquote
        className={cn(
          "mt-5 leading-relaxed text-foreground/90",
          featured ? "text-xl lg:text-2xl" : "text-base",
        )}
      >
        &ldquo;{item.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-7 flex items-end justify-between gap-4">
        <div>
          <p className="font-display text-base font-medium uppercase tracking-[0.14em] text-foreground">
            {item.name}
          </p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-muted">
            {item.service}
          </p>
        </div>
        <StarRating rating={item.rating} className="shrink-0" />
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  const { testimonials } = siteConfig;

  return (
    <section
      id={testimonials.id}
      aria-labelledby={`${testimonials.id}-heading`}
      className="scroll-mt-20 border-y border-line bg-surface"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow={testimonials.eyebrow}
            title={testimonials.title}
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

        {/* Editorial columns — first quote leads */}
        <div className="mt-16 grid gap-14 md:grid-cols-[1.25fr_1fr_1fr] md:gap-0">
          {testimonials.items.map((item, index) => (
            <Reveal
              key={item.name}
              delay={index * 120}
              className={cn(
                "md:px-10 lg:px-12",
                index > 0 && "md:border-l md:border-line",
                index === 0 && "md:pl-0",
                index === testimonials.items.length - 1 && "md:pr-0",
              )}
            >
              <TestimonialCard item={item} featured={index === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
