import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers";
import { GlobalOverlays } from "@/components/global-overlays";
import { HERO_IMAGE, RESTAURANT_INFO } from "@/data/restaurant";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://liyab-manila-2026.web.app"),
  title: "LIYAB — Wood-Fired Filipino Kitchen & Craft Bar · Makati",
  description:
    "Modern seasonal Filipino dining over live sampaloc wood embers in Salcedo Village, Makati. Explore our menu, craft lambanog bar, and reserve a table.",
  openGraph: {
    type: "website",
    locale: "en_PH",
    siteName: "LIYAB Manila",
    title: "LIYAB — Wood-Fired Filipino Kitchen & Craft Bar · Makati",
    description:
      "Sampaloc fire, archipelago harvest & unhurried evenings in Salcedo Village, Makati.",
    images: [
      {
        url: HERO_IMAGE,
        width: 1800,
        height: 1200,
        alt: "LIYAB Manila candlelit dining room and open hearth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LIYAB — Wood-Fired Filipino Kitchen & Craft Bar",
    description:
      "Modern seasonal Filipino dining over live sampaloc wood embers in Salcedo Village, Makati.",
    images: [HERO_IMAGE],
  },
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: `${RESTAURANT_INFO.name} Manila`,
  description: RESTAURANT_INFO.tagline,
  image: HERO_IMAGE,
  url: "https://liyab-manila-2026.web.app",
  telephone: RESTAURANT_INFO.phone,
  email: RESTAURANT_INFO.email,
  servesCuisine: ["Filipino", "Modern Filipino", "Wood-Fired"],
  priceRange: "₱₱₱",
  acceptsReservations: true,
  address: {
    "@type": "PostalAddress",
    streetAddress: RESTAURANT_INFO.addressLine1,
    addressLocality: "Makati",
    addressRegion: "Metro Manila",
    postalCode: "1227",
    addressCountry: "PH",
  },
  menu: "https://liyab-manila-2026.web.app/menu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-surface text-ink font-sans selection:bg-accent selection:text-accent-foreground">
        <AppProviders>
          {children}
          <GlobalOverlays />
        </AppProviders>
      </body>
    </html>
  );
}
