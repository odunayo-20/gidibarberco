import type { BarberSiteConfig } from "./types";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  CENTRAL SITE CONFIGURATION — the only file a new client needs edited.
 *  Change brand, content, images and colors here; components adapt.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const siteConfig: BarberSiteConfig = {
  brand: {
    name: "Blade & Co.",
    shortName: "Blade & Co.",
    tagline: "Precision Barbering",
    established: "2012",
    siteUrl: "https://www.bladeandco.com",
  },

  nav: {
    links: [
      { label: "Services", href: "#services" },
      { label: "Our Work", href: "#work" },
      { label: "About", href: "#about" },
      { label: "Reviews", href: "#reviews" },
      { label: "Location", href: "#location" },
    ],
  },

  hero: {
    eyebrow: `Precision barbering · Est. 2012`,
    titleTop: "Look like",
    titleAccent: "you mean it.",
    description:
      "Sharp cuts, straight-razor finishes and honest conversation. Blade & Co. is a modern barbershop built on old-school craft.",
    image: {
      src: "/images/hero-primary.jpg",
      alt: "Barber shaping a clean taper fade in the Blade & Co. chair",
    },
    badge: { value: "12+", label: "Years of craft" },
    primaryCta: { label: "Book Appointment", href: "#book" },
    secondaryCta: { label: "View Our Work", href: "#work" },
  },

  stats: [
    { value: "12", suffix: "+", label: "Years behind the chair" },
    { value: "15", suffix: "k+", label: "Cuts completed" },
    { value: "8", suffix: "k+", label: "Happy clients" },
    { value: "4.9", suffix: "/5", label: "Customer rating" },
  ],

  services: {
    id: "services",
    eyebrow: "The Service Menu",
    title: "Cuts & Grooming",
    description:
      "Straightforward services, honest prices, no upsell theatre. Every appointment ends with a styled finish and home-care advice you'll actually use.",
    bookingHref: "#book",
    items: [
      {
        id: "classic-cut",
        name: "Classic Haircut",
        description:
          "Consultation, precision scissor work, wash and a styled finish.",
        price: "$35",
        duration: "45 min",
      },
      {
        id: "skin-fade",
        name: "Skin Fade",
        description:
          "Seamless gradient blended to skin, finished with a razor-sharp edge-up.",
        price: "$40",
        duration: "45 min",
        featured: true,
      },
      {
        id: "beard-sculpt",
        name: "Beard Sculpt",
        description:
          "Shape, line-up and hot-towel finish with conditioning beard oils.",
        price: "$25",
        duration: "30 min",
      },
      {
        id: "cut-beard-combo",
        name: "Cut + Beard Combo",
        description:
          "The full reset — hair, beard and hot towel from start to finish.",
        price: "$55",
        duration: "75 min",
      },
      {
        id: "premium-grooming",
        name: "Premium Grooming",
        description:
          "Cut, beard sculpt, black mask and our signature hot-towel ritual.",
        price: "$65",
        duration: "90 min",
      },
      {
        id: "kids-cut",
        name: "Kids Haircut (U12)",
        description:
          "Patient, sharp cuts for the next generation of gentlemen.",
        price: "$25",
        duration: "30 min",
      },
    ],
  },

  whyUs: {
    id: "about",
    eyebrow: "The Blade & Co. Standard",
    title: "Why Men Choose Us",
    description:
      "Anyone can run clippers. Few can build a cut that still holds its shape three weeks later. That difference is the whole point of this shop.",
    image: {
      src: "/images/why-us-craft.jpg",
      alt: "Barber detailing a client's haircut at the station mirror",
    },
    points: [
      {
        icon: "scissors",
        title: "Precision craftsmanship",
        description:
          "Every cut is mapped to your head shape, growth pattern and daily routine before a single blade touches hair.",
      },
      {
        icon: "sparkles",
        title: "Premium grooming products",
        description:
          "Small-batch oils, pomades and tonics chosen for how they perform — not how they photograph.",
      },
      {
        icon: "award",
        title: "Master barbers",
        description:
          "A tight team of career barbers with forty-plus combined years behind the chair. No juniors learning on your head.",
      },
      {
        icon: "shield-check",
        title: "Clean, professional space",
        description:
          "Sanitised tools, fresh capes for every client and appointments that run on time. Every time.",
      },
    ],
  },

  gallery: {
    id: "work",
    eyebrow: "Our Work",
    title: "Proof in the Fade",
    description:
      "Every cut leaves this chair camera-ready. A look at the standard we hold ourselves to.",
    categoryLabels: {
      fades: "Fades",
      beard: "Beard",
      classic: "Classic",
      styling: "Styling",
    },
    items: [
      {
        src: "/images/gallery-fade-01.jpg",
        alt: "Mid skin fade with a textured scissor-work top",
        category: "fades",
        ratio: "landscape",
      },
      {
        src: "/images/gallery-beard-01.jpg",
        alt: "Full beard sculpt with sharp cheek line-up",
        category: "beard",
        ratio: "portrait",
      },
      {
        src: "/images/gallery-cut-02.jpg",
        alt: "Timeless side part finished with scissors only",
        category: "classic",
        ratio: "portrait",
      },
      {
        src: "/images/gallery-shave-01.jpg",
        alt: "Straight razor hot-towel shave in progress",
        category: "beard",
        ratio: "landscape",
      },
      {
        src: "/images/gallery-fade-02.jpg",
        alt: "Classic low taper fade with crisp neckline",
        category: "fades",
        ratio: "landscape",
      },
      {
        src: "/images/gallery-style-01.jpg",
        alt: "Textured crop styled with matte clay",
        category: "styling",
        ratio: "landscape",
      },
      {
        src: "/images/gallery-tools-01.jpg",
        alt: "Finishing tools laid out before service",
        category: "styling",
        ratio: "square",
      },
      {
        src: "/images/gallery-shave-02.jpg",
        alt: "Hot lather worked in before a clean edge-up",
        category: "classic",
        ratio: "landscape",
      },
    ],
  },

  featuredWork: {
    id: "featured",
    eyebrow: "Featured Transformation",
    title: "The Detail Makes the Difference.",
    paragraphs: [
      "A great haircut isn't finished when the cape comes off — it's finished when the last millimetre of the hairline has been checked against the mirror from your angle, not ours.",
      "We budget extra minutes for the pass most shops skip: edges squared, neckline tapered, strays cleaned away under a hot towel. It's the ten percent of the service nobody sees — and everyone notices.",
    ],
    highlights: [
      "Hairline mapped to your bone structure",
      "Razor-finished edges — zero stubble",
      "Styled, then briefed for at-home care",
    ],
    tags: ["Skin Fade", "45 min", "Hot towel finish"],
    cta: { label: "Book This Look", href: "#book" },
    image: {
      src: "/images/featured-work.jpg",
      alt: "Close-up of clipper work refining a skin fade hairline",
    },
  },

  team: {
    enabled: true,
    id: "team",
    eyebrow: "Meet The Craftsmen",
    title: "The Hands Behind the Chair",
    description:
      "Three chairs, zero egos. Pick your barber or trust whoever's free — the standard doesn't move.",
    members: [
      {
        name: "Marcus Reid",
        role: "Founder · Master Barber",
        bio: "Sixteen years behind the chair, trained in London and obsessed with the classics. Books out weeks ahead.",
        image: {
          src: "/images/team-01.jpg",
          alt: "Portrait of Marcus Reid, founder of Blade & Co.",
        },
        instagram: "https://instagram.com/",
      },
      {
        name: "Dario Fontana",
        role: "Fade Specialist",
        bio: "If it blends, Dario built it. The barber clients ask for by name when they want it razor sharp.",
        image: {
          src: "/images/team-02.jpg",
          alt: "Portrait of Dario Fontana, fade specialist",
        },
        instagram: "https://instagram.com/",
      },
      {
        name: "Theo Okafor",
        role: "Beard & Shave Specialist",
        bio: "Straight-razor purist who turns beard maintenance into a thirty-minute retreat.",
        image: {
          src: "/images/team-03.jpg",
          alt: "Portrait of Theo Okafor, beard and shave specialist",
        },
        instagram: "https://instagram.com/",
      },
    ],
  },

  testimonials: {
    id: "reviews",
    eyebrow: "Word Around Town",
    title: "What Clients Say",
    sourceLabel: "4.9 average · 480+ Google reviews",
    items: [
      {
        quote:
          "I've had fades on three continents and nobody touches Marcus. I book a month out and it's worth every day of the wait.",
        name: "Daniel K.",
        service: "Skin Fade Regular",
        rating: 5,
      },
      {
        quote:
          "Walked in scruffy two hours before my wedding. Walked out looking like the photographer cost more than he did. Absolute craftsmen.",
        name: "James W.",
        service: "Wedding-Day Groom",
        rating: 5,
      },
      {
        quote:
          "Brought my son for his first proper cut. Patient hands, sharp result, fair price. We've been back every month since.",
        name: "Andre S.",
        service: "Father of a Regular",
        rating: 5,
      },
    ],
  },

  booking: {
    id: "book",
    eyebrow: "Appointments",
    titleTop: "Ready For Your",
    titleAccent: "Next Look?",
    description:
      "Chairs fill fast Thursday through Saturday. Reserve online or message us directly — walk-ins are always welcome when a chair is free.",
    note: "Open Tuesday – Saturday · Walk-ins welcome",
    primaryCta: {
      label: "Book Appointment",
      href: "https://wa.me/15035550147?text=Hi%20Blade%20%26%20Co.%2C%20I'd%20like%20to%20book%20an%20appointment.",
      external: true,
    },
    callCta: { label: "Call Now", href: "tel:+15035550147" },
    whatsappCta: {
      label: "WhatsApp Us",
      href: "https://wa.me/15035550147",
      external: true,
    },
  },

  location: {
    id: "location",
    eyebrow: "Find Us",
    title: "The Shop",
    description:
      "Two blocks off the river, under the red awning. Street parking out front, coffee inside.",
    addressLines: ["218 Alder Street", "Portland, OR 97204"],
    mapLinkLabel: "Open in Google Maps",
    mapUrl: "https://maps.google.com/?q=218+Alder+Street+Portland+OR",
    phone: "+1 (503) 555-0147",
    phoneHref: "tel:+15035550147",
    whatsapp: "+1 (503) 555-0147",
    whatsappHref: "https://wa.me/15035550147",
    email: "hello@bladeandco.com",
    hours: [
      { day: "Tuesday — Friday", hours: "9:00 AM – 7:00 PM" },
      { day: "Saturday", hours: "9:00 AM – 5:00 PM" },
      { day: "Sunday", hours: "Closed" },
      { day: "Monday", hours: "Closed" },
    ],
  },

  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },

  footer: {
    note: "Crafted with precision — like every cut.",
  },

  /**
   * Brand palette — injected as CSS custom properties at runtime.
   * Change these values to re-skin the entire template.
   */
  theme: {
    background: "#0c0b09",
    surface: "#14130f",
    card: "#1a1712",
    foreground: "#f1eee5",
    muted: "#a09a89",
    accent: "#c9a35f",
    accentStrong: "#e0bd7e",
    line: "rgba(241, 238, 229, 0.08)",
  },
};
