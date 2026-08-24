import { Award, Sparkles, ShieldCheck, ThumbsUp } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";

const benefits = [
  {
    icon: Award,
    title: "Expert Barbers",
    description: "Skilled & experienced professionals",
  },
  {
    icon: Sparkles,
    title: "Premium Products",
    description: "Top quality products for the best results",
  },
  {
    icon: ShieldCheck,
    title: "Clean & Hygienic",
    description: "We maintain the highest standards of hygiene",
  },
  {
    icon: ThumbsUp,
    title: "Satisfaction Guaranteed",
    description: "Your satisfaction is our priority",
  },
] as const;

export function TrustStats() {
  return (
    <section
      aria-label="Why choose us"
      className="border-y border-line bg-surface"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {benefits.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal
              key={item.title}
              delay={index * 80}
              className="relative flex flex-col items-center gap-3 px-6 py-10 text-center lg:px-8 lg:py-12"
            >
              {/* Vertical separator */}
              {index > 0 ? (
                <span
                  aria-hidden
                  className="absolute left-0 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-line lg:block"
                />
              ) : null}
              {/* Horizontal separator for mobile 2-col layout */}
              {index >= 2 ? (
                <span
                  aria-hidden
                  className="absolute left-0 right-0 top-0 h-px bg-line lg:hidden"
                />
              ) : null}
              {index % 2 === 1 ? (
                <span
                  aria-hidden
                  className="absolute left-0 top-0 bottom-0 w-px bg-line lg:hidden"
                />
              ) : null}

              <span
                aria-hidden
                className="flex size-12 items-center justify-center border border-accent/30 bg-card text-accent"
              >
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <div>
                <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-foreground">
                  {item.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
