import Image from "next/image";
import { ArrowRight, CalendarCheck } from "lucide-react";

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
      className="relative min-h-svh overflow-hidden bg-background"
    >
      {/* ── Background noise texture ──────────────────────────────────── */}
      <div aria-hidden className="absolute inset-0 bg-noise opacity-60" />

      {/* ── Subtle warm glow top-right ────────────────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-0 h-[600px] w-[500px] rounded-full bg-accent/8 blur-[180px]"
      />

      <div className="relative mx-auto grid min-h-svh max-w-7xl gap-0 px-5 md:px-8 lg:grid-cols-[1fr_1fr] lg:gap-0">
        {/* ── Left — Copy ───────────────────────────────────────────── */}
        <div className="flex flex-col justify-center order-2 pb-16 pt-10 md:pb-20 md:pt-12 lg:order-1 lg:pb-28 lg:pt-40 lg:pr-12">

          {/* Eyebrow */}
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.38em] text-accent">
              <span aria-hidden className="h-px w-10 bg-accent/60" />
              {hero.eyebrow}
            </p>
          </Reveal>

          {/* Main headline */}
          <Reveal delay={120}>
            <h1
              id="hero-heading"
              className="mt-6 font-display text-[clamp(2.25rem,7.5vw,5.5rem)] font-semibold uppercase leading-[0.92] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl lg:leading-[0.9]"
            >
              <span className="block text-foreground">{hero.titleTop}</span>
              <span className="block text-accent">{hero.titleAccent}</span>
            </h1>
          </Reveal>

          {/* Body */}
          <Reveal delay={240}>
            <p className="mt-7 max-w-md text-base leading-relaxed text-muted sm:text-[1.0625rem]">
              {hero.description}
            </p>
          </Reveal>

          {/* CTAs */}
          <Reveal delay={360}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={hero.primaryCta.href}
                className={cn(buttonVariants({ size: "lg" }))}
              >
                <CalendarCheck aria-hidden className="size-4" />
                {hero.primaryCta.label}
              </a>
              <a
                href={hero.secondaryCta.href}
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                {hero.secondaryCta.label}
                <ArrowRight aria-hidden className="size-4" />
              </a>
            </div>
          </Reveal>

          {/* Social proof */}
          <Reveal delay={480}>
            <div className="mt-10 flex items-center gap-4 border-t border-line pt-8">
              {/* Stacked avatars */}
              <div className="flex -space-x-2.5" aria-hidden>
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="size-9 rounded-full border-2 border-background bg-card ring-1 ring-accent/20 overflow-hidden flex items-center justify-center"
                    style={{
                      background: `hsl(${n * 47 + 20}, 15%, 22%)`,
                    }}
                  >
                    <span className="text-[10px] font-bold text-accent">
                      {["T", "W", "E", "C"][n - 1]}
                    </span>
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <StarRating rating={5} />
                  <span className="text-sm font-semibold text-foreground">4.9</span>
                </div>
                <p className="mt-0.5 text-xs text-muted">{testimonials.sourceLabel}</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ── Right — Hero image ────────────────────────────────────── */}
        <Reveal
          delay={180}
          className="relative order-1 -mx-5 md:-mx-8 lg:order-2 lg:mx-0"
        >
          {/* Full bleed image panel */}
          <div className="relative h-72 w-full sm:h-96 lg:absolute lg:inset-0 lg:h-full">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-top lg:object-center"
            />

            {/* Gradient overlay — left fade on desktop so copy remains readable */}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-r from-background via-background/20 to-transparent hidden lg:block"
            />
            {/* Bottom fade on mobile */}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent lg:hidden"
            />
            {/* Subtle top gradient on desktop and mobile */}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-transparent"
            />
          </div>

          {/* Floating credential badge */}
          <div className="absolute -bottom-4 right-5 hidden items-center gap-4 border border-line bg-card px-6 py-4 shadow-2xl lg:flex">
            <span className="font-display text-4xl font-semibold leading-none text-accent">
              {hero.badge.value}
            </span>
            <span className="text-[11px] font-bold uppercase leading-snug tracking-[0.24em] text-muted">
              {hero.badge.label}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
