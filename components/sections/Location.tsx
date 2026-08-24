import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/shared/Reveal";
import {
  FacebookIcon,
  InstagramIcon,
} from "@/components/shared/BrandIcons";

export function Location() {
  const { location, socials, brand } = siteConfig;

  return (
    <section
      id={location.id}
      aria-labelledby={`${location.id}-heading`}
      className="scroll-mt-20 py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-8 lg:grid-cols-2 lg:gap-12">
        {/* Details */}
        <div>
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-accent">
              <span aria-hidden className="h-px w-10 bg-accent/70" />
              {location.eyebrow}
            </p>
            <h2
              id={`${location.id}-heading`}
              className="mt-6 font-display text-4xl font-medium uppercase leading-[1.05] tracking-tight sm:text-5xl"
            >
              {location.title}
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted">
              {location.description}
            </p>
          </Reveal>

          {/* Contact rows */}
          <div className="mt-10 divide-y divide-line border-y border-line">
            <ContactRow
              icon={<MapPin className="size-4" />}
              label="Address"
              delay={100}
            >
              <p>
                {location.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <a
                href={location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-accent transition-colors hover:text-accent-strong"
              >
                {location.mapLinkLabel}
                <ArrowUpRight className="size-3.5" />
              </a>
            </ContactRow>

            <ContactRow
              icon={<Phone className="size-4" />}
              label="Call"
              delay={180}
            >
              <a
                href={location.phoneHref}
                className="transition-colors hover:text-accent-strong"
              >
                {location.phone}
              </a>
            </ContactRow>

            <ContactRow
              icon={<MessageCircle className="size-4" />}
              label="WhatsApp"
              delay={260}
            >
              <a
                href={location.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent-strong"
              >
                {location.whatsapp}
              </a>
            </ContactRow>

            <ContactRow
              icon={<Mail className="size-4" />}
              label="Email"
              delay={340}
            >
              <a
                href={`mailto:${location.email}`}
                className="break-all transition-colors hover:text-accent-strong"
              >
                {location.email}
              </a>
            </ContactRow>
          </div>

          {/* Opening hours */}
          <Reveal delay={420}>
            <h3 className="mt-12 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.28em] text-muted">
              <Clock aria-hidden className="size-4 text-accent" />
              Opening Hours
            </h3>
            <dl className="mt-5">
              {location.hours.map((row) => (
                <div
                  key={row.day}
                  className="flex items-baseline justify-between gap-6 border-b border-line py-3.5 last:border-b-0"
                >
                  <dt className="text-sm text-muted">{row.day}</dt>
                  <dd
                    className={cn(
                      "text-sm font-semibold",
                      row.hours === "Closed" ? "text-muted/70" : "text-foreground",
                    )}
                  >
                    {row.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Map placeholder */}
        <Reveal delay={200} className="h-full">
          <div className="relative flex min-h-[380px] h-full flex-col items-center justify-center overflow-hidden border border-line bg-surface p-6 sm:p-10 text-center lg:min-h-[560px]">
            <div aria-hidden className="absolute inset-0 bg-noise" />
            <span
              aria-hidden
              className="absolute left-4 top-4 h-12 w-12 border-l border-t border-accent"
            />
            <span
              aria-hidden
              className="absolute bottom-4 right-4 h-12 w-12 border-b border-r border-accent"
            />

            <div className="relative">
              <MapPin
                aria-hidden
                strokeWidth={1.25}
                className="mx-auto size-12 text-accent"
              />
              <p className="mt-6 font-display text-xl uppercase tracking-wide">
                {brand.name}
              </p>
              <p className="mt-2 text-sm text-muted">
                {location.addressLines.join(", ")}
              </p>
              <a
                href={location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline" }), "mt-8")}
              >
                {location.mapLinkLabel}
                <ArrowUpRight aria-hidden />
              </a>

              {/* Socials */}
              <div className="mt-12 flex items-center justify-center gap-6 text-muted">
                {socials.instagram ? (
                  <a
                    href={socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${brand.name} on Instagram`}
                    className="transition-colors hover:text-accent-strong"
                  >
                    <InstagramIcon className="size-5" />
                  </a>
                ) : null}
                {socials.facebook ? (
                  <a
                    href={socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${brand.name} on Facebook`}
                    className="transition-colors hover:text-accent-strong"
                  >
                    <FacebookIcon className="size-5" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  children,
  delay = 0,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="flex gap-5 py-6">
        <span
          aria-hidden
          className="flex size-11 shrink-0 items-center justify-center border border-line bg-card text-accent"
        >
          {icon}
        </span>
        <div className="min-w-0 text-sm leading-relaxed">
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-muted">
            {label}
          </p>
          <div className="mt-1.5 text-foreground">{children}</div>
        </div>
      </div>
    </Reveal>
  );
}
