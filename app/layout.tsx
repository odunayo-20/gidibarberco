import type { Metadata, Viewport } from "next";
import { Manrope, Oswald } from "next/font/google";
import "./globals.css";

import { siteConfig } from "@/lib/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBookingBar } from "@/components/layout/MobileBookingBar";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.siteUrl),
  title: {
    default: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
    template: `%s · ${siteConfig.brand.name}`,
  },
  description: siteConfig.hero.description,
  keywords: [
    "barber shop Lagos",
    "premium barber Lagos",
    "fade haircut Lagos",
    "beard grooming Lagos",
    "Lekki barber",
    "men's haircut Lagos",
    "best barber Lagos",
    "Gidi Barber",
  ],
  openGraph: {
    title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
    description: siteConfig.hero.description,
    type: "website",
    url: siteConfig.brand.siteUrl,
    siteName: siteConfig.brand.name,
    images: [
      { url: siteConfig.hero.image.src, alt: siteConfig.hero.image.alt },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
    description: siteConfig.hero.description,
    images: [siteConfig.hero.image.src],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: siteConfig.theme.background,
  width: "device-width",
  initialScale: 1,
};

/**
 * Injects the client's brand palette as CSS custom properties.
 * Components only ever reference tokens (`bg-background`, `text-accent`, …),
 * so re-skinning the template is a pure configuration change.
 */
function ThemeStyles() {
  const t = siteConfig.theme;
  const css = `:root{--background:${t.background};--surface:${t.surface};--card:${t.card};--foreground:${t.foreground};--muted:${t.muted};--accent:${t.accent};--accent-strong:${t.accentStrong};--line:${t.line}}`;
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <ThemeStyles />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileBookingBar />
      </body>
    </html>
  );
}
