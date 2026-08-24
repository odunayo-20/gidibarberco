"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        scrolled
          ? "border-b border-line bg-background/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-[72px] md:px-8">
        {/* Brand */}
        <Link
          href="#top"
          aria-label={`${siteConfig.brand.name} — back to top`}
          className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.12em] text-foreground"
        >
          {siteConfig.brand.nameFirstWord}
          <span className="text-accent">{siteConfig.brand.nameAccent}</span>
          {siteConfig.brand.nameRest}
          <span className="sr-only"> — back to top</span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {siteConfig.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent-strong"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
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

          {/* Mobile trigger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="inline-flex size-11 items-center justify-center border border-line text-foreground transition-colors hover:border-accent hover:text-accent-strong lg:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      <MobileNavigation open={open} onOpenChange={setOpen} />
    </header>
  );
}
