"use client";

import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "@/lib/config/site";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  FacebookIcon,
  InstagramIcon,
} from "@/components/shared/BrandIcons";

interface MobileNavigationProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileNavigation({ open, onOpenChange }: MobileNavigationProps) {
  const close = () => onOpenChange(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent id="mobile-navigation">
        <SheetTitle className="sr-only">
          {siteConfig.brand.name} navigation menu
        </SheetTitle>
        <SheetDescription className="sr-only">
          Site navigation, booking and contact shortcuts.
        </SheetDescription>

        <Link
          href="#top"
          onClick={close}
          className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.12em]"
        >
          {siteConfig.brand.nameFirstWord}
          <span className="text-accent">{siteConfig.brand.nameAccent}</span>
          {siteConfig.brand.nameRest}
        </Link>

        {/* Primary links */}
        <nav aria-label="Mobile" className="mt-10 flex flex-col">
          {siteConfig.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              className="group flex items-center justify-between border-b border-line py-4 font-display text-2xl font-medium uppercase tracking-wide text-foreground transition-colors hover:text-accent-strong"
            >
              {link.label}
              <ArrowUpRight
                aria-hidden
                className="size-5 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </a>
          ))}
        </nav>

        {/* Conversion actions */}
        <div className="mt-auto flex flex-col gap-3 pt-10">
          <Button asChild size="lg">
            <a href={siteConfig.booking.primaryCta.href}>Book Appointment</a>
          </Button>
          <div className="grid grid-cols-2 gap-3">
            <Button asChild variant="outline">
              <a href={siteConfig.booking.callCta.href}>
                <Phone aria-hidden />
                Call
              </a>
            </Button>
            <Button asChild variant="outline">
              <a
                href={siteConfig.booking.whatsappCta.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden />
                WhatsApp
              </a>
            </Button>
          </div>

          <p className="pt-4 text-center text-[11px] uppercase tracking-[0.24em] text-muted">
            {siteConfig.brand.tagline} · Est. {siteConfig.brand.established}
          </p>

          <div className="flex items-center justify-center gap-6 pt-2">
            {siteConfig.socials.instagram ? (
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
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
                aria-label="Facebook"
                className="text-muted transition-colors hover:text-accent-strong"
              >
                <FacebookIcon className="size-5" />
              </a>
            ) : null}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
