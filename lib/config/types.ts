/**
 * Type schema for the barbershop site configuration.
 * Every component consumes these types — no business data lives in UI code.
 */

export type GalleryCategory = "fades" | "beard" | "classic" | "styling";

/** Visual ratio hint used by the masonry gallery. */
export type ImageRatio = "portrait" | "square" | "landscape";

export interface CtaLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface BrandConfig {
  name: string;
  nameFirstWord: string;
  nameAccent: string;
  nameRest: string;
  shortName: string;
  tagline: string;
  established: string;
  /** Production origin, used for canonical/Open Graph URLs. */
  siteUrl: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface HeroConfig {
  eyebrow: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  image: ImageAsset;
  badge: { value: string; label: string };
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
}

export interface StatItem {
  value: string;
  suffix?: string;
  label: string;
}

export interface ServiceItemConfig {
  id: string;
  name: string;
  description: string;
  price: string;
  duration?: string;
  featured?: boolean;
}

export interface ServicesSectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  bookingHref: string;
  items: ServiceItemConfig[];
}

export type WhyIcon =
  | "scissors"
  | "sparkles"
  | "award"
  | "shield-check";

export interface WhyPointConfig {
  icon: WhyIcon;
  title: string;
  description: string;
}

export interface WhyUsSectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: ImageAsset;
  points: WhyPointConfig[];
}

export interface GalleryImageConfig {
  src: string;
  alt: string;
  category: GalleryCategory;
  ratio: ImageRatio;
}

export interface GallerySectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  categoryLabels: Record<GalleryCategory, string>;
  items: GalleryImageConfig[];
}

export interface FeaturedWorkConfig {
  id: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  highlights: string[];
  tags: string[];
  cta: CtaLink;
  image: ImageAsset;
}

export interface BarberMemberConfig {
  name: string;
  role: string;
  bio: string;
  image: ImageAsset;
  instagram?: string;
}

export interface TeamSectionConfig {
  enabled: boolean;
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  members: BarberMemberConfig[];
}

export interface TestimonialConfig {
  quote: string;
  name: string;
  service: string;
  rating: number;
}

export interface TestimonialsSectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  sourceLabel: string;
  items: TestimonialConfig[];
}

export interface BookingSectionConfig {
  id: string;
  eyebrow: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  note: string;
  primaryCta: CtaLink;
  callCta: CtaLink;
  whatsappCta: CtaLink;
}

export interface HoursRow {
  day: string;
  hours: string;
}

export interface LocationSectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  addressLines: string[];
  mapLinkLabel: string;
  mapUrl: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappHref: string;
  email: string;
  hours: HoursRow[];
}

export interface SocialLinksConfig {
  instagram?: string;
  facebook?: string;
}

export interface ThemeConfig {
  background: string;
  surface: string;
  card: string;
  foreground: string;
  muted: string;
  accent: string;
  accentStrong: string;
  line: string;
}

export interface SiteFooterConfig {
  note: string;
}

export interface BarberSiteConfig {
  brand: BrandConfig;
  nav: { links: NavLink[] };
  hero: HeroConfig;
  stats: StatItem[];
  services: ServicesSectionConfig;
  whyUs: WhyUsSectionConfig;
  gallery: GallerySectionConfig;
  featuredWork: FeaturedWorkConfig;
  team: TeamSectionConfig;
  testimonials: TestimonialsSectionConfig;
  booking: BookingSectionConfig;
  location: LocationSectionConfig;
  socials: SocialLinksConfig;
  footer: SiteFooterConfig;
  theme: ThemeConfig;
}
