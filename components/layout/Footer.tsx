import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

import { siteConfig } from "@/lib/config/site";
import {
  FacebookIcon,
  InstagramIcon,
} from "@/components/shared/BrandIcons";
import { NewsletterForm } from "@/components/shared/NewsletterForm";

export function Footer() {
  const year = new Date().getFullYear();
  const { brand, nav, location, socials, services, footer } = siteConfig;

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-16 md:px-8 md:pb-10">

        {/* ── Four-column grid ──────────────────────────────────────── */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          {/* Col 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="#top"
              className="font-display text-2xl font-semibold uppercase tracking-[0.14em] text-foreground"
            >
              {brand.nameFirstWord}
              <span className="text-accent">{brand.nameAccent}</span>
              {brand.nameRest}
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {brand.tagline}. {footer.note}
            </p>
            <div className="mt-6 flex items-center gap-5">
              {socials.instagram ? (
                <a
                  href={socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${brand.name} on Instagram`}
                  className="text-muted transition-colors hover:text-accent-strong"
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
                  className="text-muted transition-colors hover:text-accent-strong"
                >
                  <FacebookIcon className="size-5" />
                </a>
              ) : null}
            </div>
          </div>

          {/* Col 2 — Quick Links */}
          <nav aria-label="Footer navigation">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.24em] text-foreground">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-accent-strong"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3 — Services */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.24em] text-foreground">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {services.items.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href={services.bookingHref}
                    className="text-sm text-muted transition-colors hover:text-accent-strong"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact + Newsletter */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.24em] text-foreground">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-3">
                <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>
                  {location.addressLines.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </span>
              </li>
              <li>
                <a
                  href={location.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-accent-strong"
                >
                  <Phone aria-hidden className="size-4 shrink-0 text-accent" />
                  {location.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${location.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-accent-strong"
                >
                  <Mail aria-hidden className="size-4 shrink-0 text-accent" />
                  {location.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>
                  {location.hours.map((row) => (
                    <span key={row.day} className="block">
                      {row.day}: {row.hours}
                    </span>
                  ))}
                </span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-8">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.24em] text-foreground">
                Newsletter
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Subscribe to get updates &amp; exclusive offers.
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>

        {/* ── Bottom bar ─────────────────────────────────────────────── */}
        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span suppressHydrationWarning>{year}</span> {brand.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="transition-colors hover:text-accent-strong">
              Privacy Policy
            </a>
            <span className="h-3 w-px bg-line" aria-hidden />
            <a href="#" className="transition-colors hover:text-accent-strong">
              Terms of Service
            </a>
            <span className="h-3 w-px bg-line" aria-hidden />
            <span className="uppercase tracking-[0.18em]">
              Est. {brand.established}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
