"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Menu, CalendarCheck } from "lucide-react";

import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MobileNavigation } from "./MobileNavigation";
import { InstagramIcon, FacebookIcon } from "@/components/shared/BrandIcons";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        scrolled
          ? "border-b border-line bg-background/95 backdrop-blur-md shadow-[0_4px_40px_rgba(0,0,0,0.6)]"
          : "border-b border-transparent bg-transparent",
      )}
    >
      {/* ── Top utility bar ──────────────────────────────────────────── */}
      <div
        className={cn(
          "hidden border-b border-line lg:block transition-all duration-500",
          scrolled ? "h-0 overflow-hidden border-transparent" : "h-auto",
        )}
        style={{ background: "rgba(0,0,0,0.55)" }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-2">
          {/* Left — location + walk-ins */}
          <div className="flex items-center gap-6">
            <span className="top-bar-link">
              <MapPin className="size-3 text-accent" aria-hidden />
              {siteConfig.location.addressLines.join(", ")}
            </span>
            <span className="h-3 w-px bg-line" aria-hidden />
            <span className="top-bar-link">
              <span className="inline-block size-1.5 rounded-full bg-accent" aria-hidden />
              Walk-ins Welcome
            </span>
          </div>

          {/* Right — phone + socials */}
          <div className="flex items-center gap-5">
            <a href={siteConfig.location.phoneHref} className="top-bar-link">
              <Phone className="size-3 text-accent" aria-hidden />
              {siteConfig.location.phone}
            </a>
            <span className="h-3 w-px bg-line" aria-hidden />
            {siteConfig.socials.instagram ? (
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.brand.name} on Instagram`}
                className="top-bar-link"
              >
                <InstagramIcon className="size-3.5" />
              </a>
            ) : null}
            {siteConfig.socials.facebook ? (
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.brand.name} on Facebook`}
                className="top-bar-link"
              >
                <FacebookIcon className="size-3.5" />
              </a>
            ) : null}
          </div>
        </div>
      </div>

      {/* ── Main navigation ───────────────────────────────────────────── */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-[68px] md:px-8">
        {/* Brand */}
        <Link
          href="#top"
          aria-label={`${siteConfig.brand.name} — back to top`}
          className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.14em] text-foreground"
        >
          {siteConfig.brand.nameFirstWord}
          <span className="text-accent">{siteConfig.brand.nameAccent}</span>
          {siteConfig.brand.nameRest}
          <span className="sr-only"> — back to top</span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {siteConfig.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-[11px] font-semibold uppercase tracking-[0.2em] text-muted transition-colors duration-200 hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          {/* Full text button — tablet and up */}
          <Button
            asChild
            size="sm"
            className="hidden md:inline-flex"
            variant="default"
          >
            <a href={siteConfig.hero.primaryCta.href}>
              Book Appointment
            </a>
          </Button>

          {/* Icon-only booking button — mobile only */}
          <a
            href={siteConfig.booking.primaryCta.href}
            target={siteConfig.booking.primaryCta.external ? "_blank" : undefined}
            rel={siteConfig.booking.primaryCta.external ? "noopener noreferrer" : undefined}
            aria-label="Book an appointment"
            className="inline-flex size-10 items-center justify-center bg-accent text-[#080808] transition-colors hover:bg-accent-strong md:hidden"
          >
            <CalendarCheck aria-hidden className="size-4" />
          </a>

          {/* Hamburger — below desktop breakpoint */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="inline-flex size-10 items-center justify-center border border-line text-foreground transition-colors hover:border-accent hover:text-accent-strong lg:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      <MobileNavigation open={open} onOpenChange={setOpen} />
    </header>
  );
}
