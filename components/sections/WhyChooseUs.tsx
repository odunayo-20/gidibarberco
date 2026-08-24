import Image from "next/image";
import { Award, Scissors, ShieldCheck, Sparkles } from "lucide-react";

import type { WhyIcon } from "@/lib/config/types";
import { siteConfig } from "@/lib/config/site";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";

const iconMap: Record<WhyIcon, typeof Scissors> = {
  scissors: Scissors,
  sparkles: Sparkles,
  award: Award,
  "shield-check": ShieldCheck,
};

export function WhyChooseUs() {
  const { whyUs } = siteConfig;

  return (
    <section
      id={whyUs.id}
      aria-labelledby={`${whyUs.id}-heading`}
      className="scroll-mt-20 border-y border-line bg-surface"
    >
      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-24 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-32">
        {/* Editorial intro + image */}
        <div>
          <SectionHeading
            eyebrow={whyUs.eyebrow}
            title={whyUs.title}
            description={whyUs.description}
          />

          <Reveal delay={200} className="mt-12 hidden lg:block">
            <div className="relative aspect-[4/3] overflow-hidden border border-line">
              <Image
                src={whyUs.image.src}
                alt={whyUs.image.alt}
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                loading="lazy"
                quality={75}
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
              <span
                aria-hidden
                className="absolute bottom-3 left-3 h-10 w-10 border-b border-l border-accent"
              />
              <span
                aria-hidden
                className="absolute right-3 top-3 h-10 w-10 border-r border-t border-accent"
              />
            </div>
          </Reveal>
        </div>

        {/* Points */}
        <ul>
          {whyUs.points.map((point, index) => {
              const Icon = iconMap[point.icon];
              return (
                <li key={point.title}>
                  <Reveal delay={index * 100}>
                    <div className="flex gap-6 py-8 first:pt-2 last:pb-0 lg:border-b lg:border-line lg:[&:last-child]:border-b-0">
                      <span
                        aria-hidden
                        className="flex size-12 shrink-0 items-center justify-center border border-line bg-card text-accent"
                      >
                        <Icon className="size-5" strokeWidth={1.75} />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-medium uppercase tracking-wide text-foreground">
                          {point.title}
                        </h3>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
        </ul>
      </div>
    </section>
  );
}
