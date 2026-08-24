import { ArrowRight, Clock, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";

export function BookingCTA() {
  const { booking } = siteConfig;

  return (
    <section
      id={booking.id}
      aria-labelledby={`${booking.id}-heading`}
      className="relative scroll-mt-20 overflow-hidden border-y border-line py-28 lg:py-36"
    >
      {/* Single restrained glow */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[160px]"
      />
      <div aria-hidden className="absolute inset-0 bg-noise" />

      <div className="relative mx-auto max-w-3xl px-5 text-center md:px-8">
        <Reveal>
          <p className="flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-accent">
            <span aria-hidden className="h-px w-8 bg-accent/70" />
            {booking.eyebrow}
            <span aria-hidden className="h-px w-8 bg-accent/70" />
          </p>
        </Reveal>

        <Reveal delay={120}>
          <h2
            id={`${booking.id}-heading`}
            className="mt-7 font-display text-[clamp(2.00rem,7vw,5.5rem)] font-semibold uppercase leading-[0.96] tracking-tight"
          >
            {booking.titleTop}{" "}
            <span className="block text-accent">{booking.titleAccent}</span>
          </h2>
        </Reveal>

        <Reveal delay={240}>
          <p className="mx-auto mt-7 max-w-xl leading-relaxed text-muted">
            {booking.description}
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            <a
              href={booking.primaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
            >
              {booking.primaryCta.label}
              <ArrowRight aria-hidden />
            </a>
            <a
              href={booking.callCta.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full sm:w-auto",
              )}
            >
              <Phone aria-hidden />
              {booking.callCta.label}
            </a>
            <a
              href={booking.whatsappCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full sm:w-auto",
              )}
            >
              <MessageCircle aria-hidden />
              {booking.whatsappCta.label}
            </a>
          </div>
        </Reveal>

        <Reveal delay={480}>
          <p className="mt-10 flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-muted">
            <Clock aria-hidden className="size-4 text-accent" />
            {booking.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
