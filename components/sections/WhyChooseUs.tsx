import Image from "next/image";
import { Award, Scissors, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";

import type { WhyIcon } from "@/lib/config/types";
import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";

const iconMap: Record<WhyIcon, typeof Scissors> = {
  scissors: Scissors,
  sparkles: Sparkles,
  award: Award,
  "shield-check": ShieldCheck,
};

const stats = [
  { value: "8+", label: "Years Experience" },
  { value: "25k+", label: "Happy Clients" },
  { value: "6", label: "Expert Barbers" },
  { value: "4.9", label: "Client Rating" },
];

export function WhyChooseUs() {
  const { whyUs } = siteConfig;

  return (
    <section
      id={whyUs.id}
      aria-labelledby={`${whyUs.id}-heading`}
      className="scroll-mt-20 border-y border-line bg-surface"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 md:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20 lg:py-32">

        {/* ── Left — image ────────────────────────────────────────── */}
        <Reveal className="relative">
          {/* Offset border frame */}
          <div
            aria-hidden
            className="absolute -bottom-5 -right-5 hidden h-full w-full border border-accent/30 lg:block"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-line">
            <Image
              src={whyUs.image.src}
              alt={whyUs.image.alt}
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 44vw, 100vw"
              quality={80}
              className="object-cover transition-transform duration-700 hover:scale-[1.04]"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent"
            />
          </div>

          {/* Inline stats strip — overlaps the image bottom */}
          <div
            aria-hidden={false}
            className="absolute -bottom-6 left-0 right-0 mx-6 grid grid-cols-4 border border-line bg-card shadow-2xl lg:mx-0"
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={cn(
                  "flex flex-col items-center py-4 text-center",
                  i > 0 && "border-l border-line",
                )}
              >
                <span className="font-display text-xl font-semibold text-accent sm:text-2xl">
                  {stat.value}
                </span>
                <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* ── Right — copy ─────────────────────────────────────────── */}
        <div className="mt-10 lg:mt-0">
          {/* Eyebrow */}
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.34em] text-accent">
              <span aria-hidden className="h-px w-10 bg-accent/60" />
              About Us
            </p>
          </Reveal>

          {/* Heading */}
          <Reveal delay={100}>
            <h2
              id={`${whyUs.id}-heading`}
              className="mt-5 font-display text-4xl font-semibold uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl"
            >
              Precision.
              <br />
              <span className="text-accent">Style.</span>
              {" "}Confidence.
            </h2>
          </Reveal>

          {/* Description */}
          <Reveal delay={200}>
            <p className="mt-6 max-w-lg leading-relaxed text-muted">
              {whyUs.description}
            </p>
          </Reveal>

          {/* Feature points */}
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {whyUs.points.map((point, index) => {
              const Icon = iconMap[point.icon];
              return (
                <li key={point.title}>
                  <Reveal delay={300 + index * 90}>
                    <div className="flex gap-5 py-6">
                      <span
                        aria-hidden
                        className="flex size-11 shrink-0 items-center justify-center border border-line bg-background text-accent"
                      >
                        <Icon className="size-4.5" strokeWidth={1.75} />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold uppercase tracking-wide text-foreground">
                          {point.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          <Reveal delay={600}>
            <a
              href={siteConfig.hero.primaryCta.href}
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-10")}
            >
              More About Us
              <ArrowRight aria-hidden className="size-4" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
