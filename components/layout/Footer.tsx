import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/lib/config/site";
import {
  FacebookIcon,
  InstagramIcon,
} from "@/components/shared/BrandIcons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 pb-28 pt-16 md:px-8 md:pb-10">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link
              href="#top"
              className="font-display text-2xl font-semibold uppercase tracking-[0.12em]"
            >
              {siteConfig.brand.nameFirstWord}
              <span className="text-accent">{siteConfig.brand.nameAccent}</span>
              {siteConfig.brand.nameRest}
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {siteConfig.brand.tagline} since{" "}
              {siteConfig.brand.established}. {siteConfig.footer.note}
            </p>
            <div className="mt-6 flex items-center gap-5">
              {siteConfig.socials.instagram ? (
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.brand.name} on Instagram`}
                  className="text-muted transition-colors hover:text-accent-strong"
                >
                  <InstagramIcon className="size-5" />
                </a>
              ) : null}
              {siteConfig.socials.facebook ? (
                <a
                  href={siteConfig.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.brand.name} on Facebook`}
                  className="text-muted transition-colors hover:text-accent-strong"
                >
                  <FacebookIcon className="size-5" />
                </a>
              ) : null}
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.24em] text-foreground">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {siteConfig.nav.links.map((link) => (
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

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.24em] text-foreground">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-3">
                <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>
                  {siteConfig.location.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
              <li>
                <a
                  href={siteConfig.location.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-accent-strong"
                >
                  <Phone aria-hidden className="size-4 shrink-0 text-accent" />
                  {siteConfig.location.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.location.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-accent-strong"
                >
                  <Mail aria-hidden className="size-4 shrink-0 text-accent" />
                  {siteConfig.location.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.22em]">
            Est. {siteConfig.brand.established} — Walk-ins welcome
          </p>
        </div>
      </div>
    </footer>
  );
}
