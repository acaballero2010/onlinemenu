import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers";
import { GlobalOverlays } from "@/components/global-overlays";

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
  title: "LIYAB — Wood-Fired Filipino Kitchen & Craft Bar · Makati",
  description:
    "Modern seasonal Filipino dining over live sampaloc wood embers in Salcedo Village, Makati. Explore our menu, craft lambanog bar, and reserve a table.",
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
      <body className="min-h-screen bg-surface text-ink font-sans selection:bg-accent selection:text-accent-foreground">
        <AppProviders>
          {children}
          <GlobalOverlays />
        </AppProviders>
      </body>
    </html>
  );
}
