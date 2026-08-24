import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import { StarRating } from "@/components/shared/StarRating";

export function Hero() {
  const { hero, testimonials } = siteConfig;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      {/* Texture + one restrained glow */}
      <div aria-hidden className="absolute inset-0 bg-noise" />
      <div
        aria-hidden
        className="absolute -top-48 right-[-12%] h-[560px] w-[560px] rounded-full bg-accent/10 blur-[150px]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-28 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:pb-28 lg:pt-44">
        {/* Copy */}
        <div className="order-2 lg:order-1">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-accent">
              <span aria-hidden className="h-px w-10 bg-accent/70" />
              {hero.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={120}>
            <h1
              id="hero-heading"
              className="mt-6 font-display text-[clamp(3.6rem,10vw,7.5rem)] font-semibold uppercase leading-[0.94] tracking-tight"
            >
              <span className="block">{hero.titleTop}</span>
              <span className="block text-outline-accent">
                {hero.titleAccent}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-7 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              {hero.description}
            </p>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={hero.primaryCta.href}
                className={cn(buttonVariants({ size: "lg" }))}
              >
                {hero.primaryCta.label}
                <ArrowRight aria-hidden />
              </a>
              <a
                href={hero.secondaryCta.href}
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </Reveal>

          <Reveal delay={480}>
            <div className="mt-9 flex items-center gap-3">
              <StarRating rating={5} />
              <span className="text-sm text-muted">
                {testimonials.sourceLabel}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Visual */}
        <Reveal delay={200} className="relative order-1 lg:order-2">
          <div
            aria-hidden
            className="absolute -left-4 top-4 hidden h-full w-full border border-accent/40 lg:block"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-line sm:aspect-[3/2] lg:aspect-[4/5]">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-background/10"
            />
          </div>

          {/* Floating credential badge */}
          <div className="absolute -bottom-6 left-5 flex items-center gap-4 border border-line bg-card px-6 py-4 shadow-2xl sm:left-8">
            <span className="font-display text-4xl font-medium leading-none text-accent">
              {hero.badge.value}
            </span>
            <span className="text-[11px] font-semibold uppercase leading-snug tracking-[0.22em] text-muted">
              {hero.badge.label}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
