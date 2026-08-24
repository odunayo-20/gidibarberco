import Image from "next/image";
import { Scissors, Shirt, Flame, Baby, Palette, Droplets, ArrowRight } from "lucide-react";

import type { ServiceItemConfig } from "@/lib/config/types";
import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { buttonVariants } from "@/components/ui/button";

/** Map service IDs to icons */
const iconMap: Record<string, typeof Scissors> = {
  "classic-cut": Scissors,
  "skin-fade": Scissors,
  "beard-sculpt": Shirt,
  "cut-beard-combo": Flame,
  "premium-grooming": Palette,
  "kids-cut": Baby,
};

/** Placeholder gradient tiles for service images */
const placeholderImages: Record<string, string> = {
  "classic-cut": "/images/gallery-cut-02.jpg",
  "skin-fade": "/images/gallery-fade-01.jpg",
  "beard-sculpt": "/images/gallery-beard-01.jpg",
  "cut-beard-combo": "/images/gallery-shave-01.jpg",
  "premium-grooming": "/images/gallery-fade-02.jpg",
  "kids-cut": "/images/gallery-style-01.jpg",
};

interface ServiceCardProps {
  service: ServiceItemConfig;
  index: number;
  bookingHref: string;
}

function ServiceCard({ service, index, bookingHref }: ServiceCardProps) {
  const Icon = iconMap[service.id] ?? Scissors;
  const imageSrc = placeholderImages[service.id] ?? "/images/gallery-fade-01.jpg";

  return (
    <Reveal delay={index * 80}>
      <article
        className={cn(
          "service-card group relative flex flex-col overflow-hidden border border-line bg-card transition-all duration-500 hover:border-accent/40",
          service.featured &&
            "ring-1 ring-accent/30",
        )}
      >
        {/* Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={imageSrc}
            alt={service.name}
            fill
            loading={index < 3 ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="service-card-img object-cover"
          />
          {/* Dark overlay */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-card/80 via-card/20 to-transparent"
          />
          {/* Icon badge */}
          <span
            aria-hidden
            className="absolute left-4 bottom-4 flex size-10 items-center justify-center border border-accent/50 bg-background/80 text-accent backdrop-blur-sm"
          >
            <Icon className="size-4" strokeWidth={1.75} />
          </span>
          {service.featured ? (
            <span className="absolute right-3 top-3 border border-accent/60 bg-background/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.22em] text-accent backdrop-blur-sm">
              Most Booked
            </span>
          ) : null}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-foreground group-hover:text-accent transition-colors duration-300">
            {service.name}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
            {service.description}
          </p>

          <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
            <span className="font-display text-2xl font-semibold text-accent">
              {service.price}
            </span>
            {service.duration ? (
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                {service.duration}
              </span>
            ) : null}
          </div>
        </div>

        {/* Full card link */}
        <a
          href={bookingHref}
          aria-label={`Book ${service.name}`}
          className="absolute inset-0"
        />
      </article>
    </Reveal>
  );
}

export function Services() {
  const { services } = siteConfig;

  return (
    <section
      id={services.id}
      aria-labelledby={`${services.id}-heading`}
      className="scroll-mt-20 py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="OUR SERVICES"
          title="Services We Offer"
          align="center"
          divider
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              bookingHref={services.bookingHref}
            />
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-12 text-center">
            <a
              href={services.bookingHref}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "mx-auto",
              )}
            >
              View All Services
              <ArrowRight aria-hidden className="size-4" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={300}>
          <p className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-[0.22em] text-muted">
            <span>All prices include consultation &amp; styled finish</span>
            <span className="h-3 w-px bg-line" aria-hidden />
            <span className="text-accent">Walk-ins welcome</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
