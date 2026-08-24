import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/Reveal";

export function TrustStats() {
  return (
    <section
      aria-label="Studio in numbers"
      className="border-y border-line bg-surface"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-12 px-5 py-14 md:grid-cols-4 md:px-8 lg:py-16">
        {siteConfig.stats.map((stat, index) => (
          <Reveal
            key={stat.label}
            delay={index * 100}
            className={cn(
              "text-center",
              index % 2 === 1 && "border-l border-line",
              index !== 0 && "md:border-l",
            )}
          >
            <p className="font-display text-5xl font-medium leading-none text-foreground lg:text-6xl">
              {stat.value}
              {stat.suffix ? (
                <span className="text-accent">{stat.suffix}</span>
              ) : null}
            </p>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
