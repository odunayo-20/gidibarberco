import { ArrowUpRight } from "lucide-react";

import type { ServiceItemConfig } from "@/lib/config/types";
import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

interface ServiceItemProps {
  service: ServiceItemConfig;
  index: number;
  bookingHref: string;
}

function ServiceItem({ service, index, bookingHref }: ServiceItemProps) {
  return (
    <li
      className={cn(
        "group relative transition-colors duration-300 hover:bg-surface",
        service.featured && "bg-surface/60",
      )}
    >
      {service.featured ? (
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 w-[3px] bg-accent"
        />
      ) : null}

      <a
        href={bookingHref}
        className="flex items-center gap-x-5 px-4 py-7 md:gap-x-8 md:py-8 lg:px-8"
      >
        {/* Index */}
        <span
          aria-hidden
          className="hidden w-10 shrink-0 font-display text-sm text-muted/70 md:block"
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Name + description */}
        <div className="min-w-0 flex-1">
          <h3 className="flex flex-wrap items-center gap-x-4 gap-y-2 font-display text-xl font-medium uppercase tracking-wide text-foreground md:text-2xl">
            {service.name}
            {service.featured ? (
              <span className="border border-accent/50 px-2.5 py-1 font-sans text-[9px] font-bold uppercase tracking-[0.24em] text-accent">
                Most Booked
              </span>
            ) : null}
          </h3>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">
            {service.description}
          </p>
        </div>

        {/* Dotted leader (desktop) */}
        <span
          aria-hidden
          className="mb-3 hidden flex-1 border-b border-dotted border-muted/30 self-end lg:block"
        />

        {/* Duration */}
        {service.duration ? (
          <span className="hidden shrink-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted sm:block">
            {service.duration}
          </span>
        ) : null}

        {/* Price */}
        <span className="shrink-0 font-display text-2xl font-medium text-accent md:text-3xl">
          {service.price}
        </span>

        {/* Hover affordance */}
        <ArrowUpRight
          aria-hidden
          className="size-5 shrink-0 -translate-x-1 translate-y-1 text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
        />
      </a>
    </li>
  );
}

export function Services() {
  const { services } = siteConfig;

  return (
    <section
      id={services.id}
      aria-labelledby={`${services.id}-heading`}
      className="scroll-mt-20 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow={services.eyebrow}
          title={services.title}
          description={services.description}
        />

        <ul className="mt-16 border-y border-line">
          {services.items.map((service, index) => (
            <ServiceItem
              key={service.id}
              service={service}
              index={index}
              bookingHref={services.bookingHref}
            />
          ))}
        </ul>

        <Reveal delay={150}>
          <p className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.22em] text-muted">
            <span>All prices include consultation &amp; styled finish</span>
            <span className="text-accent">Walk-ins welcome</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
