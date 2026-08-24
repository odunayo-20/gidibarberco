"use client";

import { useEffect, useState } from "react";
import { CalendarCheck } from "lucide-react";

import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";

/**
 * Sticky mobile conversion bar.
 * Appears once the visitor is past the hero, hides itself while the
 * booking section is on screen so the CTA never appears twice.
 */
export function MobileBookingBar() {
  const [pastHero, setPastHero] = useState(false);
  const [bookingVisible, setBookingVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const target = document.getElementById(siteConfig.booking.id);
    if (!target || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setBookingVisible(entry.isIntersecting),
      { threshold: 0.12 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const visible = pastHero && !bookingVisible;

  return (
    <div
      aria-hidden={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-background/95 px-4 pt-3 backdrop-blur-md transition-transform duration-500 md:hidden",
        "[padding-bottom:calc(0.75rem+env(safe-area-inset-bottom))]",
        visible
          ? "translate-y-0"
          : "pointer-events-none translate-y-full",
      )}
    >
      <a
        href={siteConfig.booking.primaryCta.href}
        tabIndex={visible ? 0 : -1}
        inert={!visible}
        className="flex h-12 w-full items-center justify-center gap-2.5 bg-accent text-xs font-bold uppercase tracking-[0.18em] text-[#080808] active:translate-y-px"
      >
        <CalendarCheck aria-hidden className="size-4" />
        Book Appointment
      </a>
    </div>
  );
}
