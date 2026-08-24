import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  /** Whether to render the decorative gold divider below the title */
  divider?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  divider = false,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-accent",
          align === "center" && "justify-center",
        )}
      >
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-semibold uppercase leading-[1.05] tracking-tight text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>

      {divider ? (
        <div
          aria-hidden
          className={cn(
            "mt-4 flex items-center gap-3",
            align === "center" && "justify-center",
          )}
        >
          <span className="h-px w-10 bg-accent/60" />
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <path
              d="M7 0 L8.5 5.5 L14 7 L8.5 8.5 L7 14 L5.5 8.5 L0 7 L5.5 5.5 Z"
              fill="currentColor"
              className="text-accent"
            />
          </svg>
          <span className="h-px w-10 bg-accent/60" />
        </div>
      ) : null}

      {description ? (
        <p
          className={cn(
            "mt-5 max-w-xl text-base leading-relaxed text-muted",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
