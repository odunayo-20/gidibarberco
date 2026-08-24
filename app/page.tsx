import { siteConfig } from "@/lib/config/site";

import { Hero } from "@/components/sections/Hero";
import { TrustStats } from "@/components/sections/TrustStats";
import { Services } from "@/components/sections/Services";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Gallery } from "@/components/sections/Gallery";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Team } from "@/components/sections/Team";
import { Testimonials } from "@/components/sections/Testimonials";
import { BookingCTA } from "@/components/sections/BookingCTA";
import { Location } from "@/components/sections/Location";

/**
 * One-page barbershop template.
 * Every section is driven by lib/config/site.ts — swap that file
 * (and imagery) to rebrand for a new client.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStats />
      <Services />
      <WhyChooseUs />
      <Gallery />
      <FeaturedWork />
      {siteConfig.team.enabled ? <Team /> : null}
      <Testimonials />
      <BookingCTA />
      <Location />
    </>
  );
}
