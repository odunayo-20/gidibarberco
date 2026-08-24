import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";

export function FeaturedWork() {
  const { featuredWork } = siteConfig;

  return (
    <section
      id={featuredWork.id}
      aria-labelledby={`${featuredWork.id}-heading`}
      className="border-y border-line bg-surface"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2 lg:gap-20 lg:py-32">
        {/* Visual */}
        <Reveal className="relative">
          <div
            aria-hidden
            className="absolute -right-4 top-4 hidden h-full w-full border border-accent/40 lg:block"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-line sm:aspect-[3/2] lg:aspect-[4/5]" style={{ position: "relative" }}>
            <Image
              src={featuredWork.image.src}
              alt={featuredWork.image.alt}
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 46vw, 100vw"
              quality={75}
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent"
            />
          </div>

          {/* Service tags */}
          <ul className="mt-5 flex flex-wrap gap-2 lg:absolute lg:-bottom-5 lg:left-6 lg:mt-0">
            {featuredWork.tags.map((tag) => (
              <li
                key={tag}
                className="border border-line bg-card px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-muted shadow-lg"
              >
                {tag}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Story */}
        <div>
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.34em] text-accent">
              <span aria-hidden className="h-px w-10 bg-accent/60" />
              Featured Look
            </p>
          </Reveal>

          <Reveal delay={120}>
            <h2
              id={`${featuredWork.id}-heading`}
              className="mt-6 font-display text-4xl font-semibold uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-[3.4rem]"
            >
              {featuredWork.title}
            </h2>
          </Reveal>

          {featuredWork.paragraphs.map((paragraph, index) => (
            <Reveal key={index} delay={220 + index * 100}>
              <p className="mt-6 max-w-lg leading-relaxed text-muted">
                {paragraph}
              </p>
            </Reveal>
          ))}

          <Reveal delay={420}>
            <ul className="mt-9 space-y-3.5">
              {featuredWork.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3.5 text-sm text-foreground"
                >
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                  {highlight}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={520}>
            <a
              href={featuredWork.cta.href}
              className={cn(buttonVariants({ size: "lg" }), "mt-11")}
            >
              {featuredWork.cta.label}
              <ArrowRight aria-hidden />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
