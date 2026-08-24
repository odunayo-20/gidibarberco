import type { BarberSiteConfig } from "./types";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  CENTRAL SITE CONFIGURATION — the only file a new client needs edited.
 *  Change brand, content, images and colors here; components adapt.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const siteConfig: BarberSiteConfig = {
  brand: {
    name: "Gidi Barber Co.",
    nameFirstWord: "Gidi",
    nameAccent: " Barber ",
    nameRest: "Co.",
    shortName: "Gidi Barber",
    tagline: "Premium Grooming & Style",
    established: "2018",
    siteUrl: "https://www.gidibarberco.com",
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
    eyebrow: `Premium Grooming · Est. 2018`,
    titleTop: "Look sharp.",
    titleAccent: "Live bold.",
    description:
      "Precision fades, royal hot-towel shaves, and premium styling for the modern African gentleman. Gidi Barber Co. brings world-class grooming to the heart of Lagos.",
    image: {
      src: "/images/hero-primary.png",
      alt: "A handsome Nigerian gentleman with a perfectly styled wave and clean mid-fade in a premium Lagos barbershop",
    },
    badge: { value: "8+", label: "Years of craft" },
    primaryCta: { label: "Book Appointment", href: "#book" },
    secondaryCta: { label: "View Our Work", href: "#work" },
  },

  stats: [
    { value: "8", suffix: "+", label: "Years behind the chair" },
    { value: "25", suffix: "k+", label: "Cuts completed" },
    { value: "12", suffix: "k+", label: "Happy clients" },
    { value: "4.9", suffix: "/5", label: "Customer rating" },
  ],

  services: {
    id: "services",
    eyebrow: "The Service Menu",
    title: "Cuts & Grooming",
    description:
      "Bespoke grooming services, premium products, and absolute precision. Every session comes with a complimentary drink, head massage, and styled finish.",
    bookingHref: "#book",
    items: [
      {
        id: "classic-cut",
        name: "Classic Haircut",
        description:
          "Detailed consultation, precision cut, scalp massage, wash, and premium styled finish.",
        price: "₦10,000",
        duration: "40 min",
      },
      {
        id: "skin-fade",
        name: "Signature Fade & Line-Up",
        description:
          "High-precision skin fade, taper, or drop fade with a razor-sharp contour line-up.",
        price: "₦12,000",
        duration: "45 min",
        featured: true,
      },
      {
        id: "beard-sculpt",
        name: "Beard Grooming & Sculpt",
        description:
          "Trim, precise razor line-up, steam hot-towel treatment, and conditioning beard oils.",
        price: "₦8,000",
        duration: "30 min",
      },
      {
        id: "cut-beard-combo",
        name: "Gidi Executive Combo",
        description:
          "The complete transformation — signature haircut, premium beard grooming, hot towel, and face massage.",
        price: "₦18,000",
        duration: "75 min",
      },
      {
        id: "premium-grooming",
        name: "The Royal Grooming Ritual",
        description:
          "Executive combo plus charcoal black mask, deep exfoliating facial, and a relaxing shoulder massage.",
        price: "₦25,000",
        duration: "90 min",
      },
      {
        id: "kids-cut",
        name: "Young Legend Cut (U12)",
        description:
          "Patient, friendly, and ultra-sharp haircuts for the next generation.",
        price: "₦7,000",
        duration: "30 min",
      },
    ],
  },

  whyUs: {
    id: "about",
    eyebrow: "The Gidi Standard",
    title: "Why Lagosians Choose Us",
    description:
      "We don't just cut hair; we sculpt confidence. In a city that moves fast, we take our time to make sure your look stays sharp for weeks.",
    image: {
      src: "/images/why-us-craft.png",
      alt: "A professional Black barber detailing a client's haircut at the station mirror",
    },
    points: [
      {
        icon: "scissors",
        title: "Precision craftsmanship",
        description:
          "Every trim is tailored to your hair texture, growth direction, and personal style before a clipper touch.",
      },
      {
        icon: "sparkles",
        title: "Premium grooming products",
        description:
          "Premium oils, waxes, and treatments sourced globally and selected for local hair textures.",
      },
      {
        icon: "award",
        title: "Master barbers",
        description:
          "A selected team of career stylists with combined decades of expertise. Consistent quality, every single time.",
      },
      {
        icon: "shield-check",
        title: "Luxury Experience",
        description:
          "Chilled AC, stable power, premium drinks, and punctual appointments. Your time is respected here.",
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
        alt: "Mid skin fade with a textured scissor-work top on a Black client",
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
        alt: "Timeless classic cut finished with scissors only",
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
    eyebrow: "Featured Look",
    title: "The Sharpest Lines in Lekki.",
    paragraphs: [
      "A master haircut is about the small margins. It's the difference between a simple trim and a perfectly contoured line-up that frames your face structure.",
      "We dedicate extra time to detailing the nape, ears, and temples with a straight razor. It's a level of care you won't find in standard shops — but everyone will notice when you walk in the room.",
    ],
    highlights: [
      "Custom shape mapping for curly and coily textures",
      "Razor-sharp contouring with soothing post-shave balm",
      "Premium wave-care and styling guidance",
    ],
    tags: ["Waves & Fade", "50 min", "Razor Finish"],
    cta: { label: "Book This Look", href: "#book" },
    image: {
      src: "/images/featured-work.png",
      alt: "Close-up of clipper work refining a skin fade hairline on a Black model",
    },
  },

  team: {
    enabled: true,
    id: "team",
    eyebrow: "Our Master Barbers",
    title: "The Artists Behind the Blades",
    description:
      "Experienced stylists, premium standards, zero compromises. Choose your barber or let us match you with a specialist.",
    members: [
      {
        name: "Tunde Yusuf",
        role: "Founder · Master Barber",
        bio: "Over 12 years of experience. Trained in London and Lagos. The go-to specialist for classic cuts and executive profiles.",
        image: {
          src: "/images/team-01.png",
          alt: "Portrait of Tunde Yusuf, founder of Gidi Barber Co.",
        },
        instagram: "https://instagram.com/",
      },
      {
        name: "Chidi Obi",
        role: "Fade & Wave Specialist",
        bio: "A master of texture. Known for seamless skin fades, high tops, and flawless waves. Chidi is the barber's barber.",
        image: {
          src: "/images/team-02.png",
          alt: "Portrait of Chidi Obi, fade specialist",
        },
        instagram: "https://instagram.com/",
      },
      {
        name: "Babajide 'Jide' Alao",
        role: "Beard & Shave Specialist",
        bio: "Straight-razor artist who turns beard sculpts and hot-towel shaves into a therapeutic experience.",
        image: {
          src: "/images/team-03.png",
          alt: "Portrait of Babajide Alao, beard and shave specialist",
        },
        instagram: "https://instagram.com/",
      },
    ],
  },

  testimonials: {
    id: "reviews",
    eyebrow: "Word Around Town",
    title: "What Clients Say",
    sourceLabel: "4.9 average · 350+ Google reviews",
    items: [
      {
        quote:
          "I've had fades in London and Atlanta, but Tunde's precision is unmatched. The Gidi Executive Combo is worth every Naira.",
        name: "Tobi A.",
        service: "Gidi Executive Regular",
        rating: 5,
      },
      {
        quote:
          "Amazing ambiance, constant power, chilled Heineken, and Chidi got my waves looking crisp. Best barbershop in Lagos, hands down.",
        name: "Wale O.",
        service: "Signature Fade Regular",
        rating: 5,
      },
      {
        quote:
          "Brought my son for his school resumption cut. Outstanding patience and Jide did a wonderful job. We are officially regulars!",
        name: "Emeka N.",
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
      "Appointments fill up quickly, especially on weekends. Secure your spot online, call, or send us a WhatsApp message. Walk-ins are welcome if a chair is open.",
    note: "Open Monday – Sunday · Power-backed salon",
    primaryCta: {
      label: "Book Appointment",
      href: "https://wa.me/2348123456789?text=Hi%20Gidi%20Barber%20Co.%2C%20I'd%20like%20to%20book%20an%20appointment.",
      external: true,
    },
    callCta: { label: "Call Now", href: "tel:+2348123456789" },
    whatsappCta: {
      label: "WhatsApp Us",
      href: "https://wa.me/2348123456789",
      external: true,
    },
  },

  location: {
    id: "location",
    eyebrow: "Find Us",
    title: "The Shop",
    description:
      "Located in the heart of Lekki Phase 1, just a minute from the IMAX Cinema. Ample secure parking and 24/7 power backup.",
    addressLines: ["15 Admiralty Way", "Lekki Phase 1, Lagos"],
    mapLinkLabel: "Open in Google Maps",
    mapUrl: "https://maps.google.com/?q=Admiralty+Way+Lekki+Phase+1+Lagos",
    phone: "+234 (812) 345-6789",
    phoneHref: "tel:+2348123456789",
    whatsapp: "+234 (812) 345-6789",
    whatsappHref: "https://wa.me/2348123456789",
    email: "hello@gidibarberco.com",
    hours: [
      { day: "Monday — Saturday", hours: "9:00 AM – 9:00 PM" },
      { day: "Sunday", hours: "12:00 PM – 8:00 PM" },
    ],
  },

  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },

  footer: {
    note: "Redefining premium grooming in Lagos.",
  },

  /**
   * Brand palette — injected as CSS custom properties at runtime.
   * Change these values to re-skin the entire template.
   */
  theme: {
    background: "#050a07",
    surface: "#0a130f",
    card: "#0f1c16",
    foreground: "#f4f1e9",
    muted: "#8fa397",
    accent: "#cca43b",
    accentStrong: "#e5c158",
    line: "rgba(244, 241, 233, 0.08)",
  },
};
