"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { useApp } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { RESTAURANT_INFO } from "@/data/restaurant";
import { saveNewsletterEmail } from "@/lib/firebase";

export function VisitFooter() {
  const { openReservation } = useApp();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await saveNewsletterEmail(email);
    } catch (err) {
      console.error("Failed to save newsletter email:", err);
    } finally {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer
      id="visit"
      className="border-t border-hairline bg-surface-subtle/60 pt-20 pb-28 md:pb-14 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Visit Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Stylized Interactive Map Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-accent">
              <MapPin className="h-3.5 w-3.5" />
              Visit Us
            </p>
            <h2 className="text-display-lg font-normal text-ink">
              Find us in <span className="italic text-ink-muted">Salcedo Village</span>
            </h2>

            {/* Clean Architectural Map Card */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-hairline bg-surface-elevated shadow-sm">
              <div className="relative h-56 w-full overflow-hidden bg-surface-subtle">
                {/* Architectural street grid SVG */}
                <svg
                  viewBox="0 0 400 240"
                  className="h-full w-full text-hairline dark:text-zinc-800"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect width="400" height="240" className="fill-surface-subtle" />
                  <path
                    d="M0 60H400M0 130H400M0 195H400M75 0V240M195 0V240M310 0V240"
                    stroke="currentColor"
                    strokeWidth="12"
                  />
                  <path
                    d="M0 60H400M0 130H400M195 0V240"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    className="opacity-60"
                  />
                  {/* Park block */}
                  <rect
                    x="86"
                    y="140"
                    width="98"
                    height="46"
                    rx="6"
                    className="fill-emerald-600/12 dark:fill-emerald-500/12"
                  />
                </svg>

                {/* Street Labels */}
                <span className="absolute left-4 top-11 text-[10px] font-medium uppercase tracking-widest text-ink-faint">
                  Sedeño St
                </span>
                <span className="absolute left-[204px] top-4 text-[10px] font-medium uppercase tracking-widest text-ink-faint">
                  Leviste St
                </span>
                <span className="absolute left-[96px] top-[156px] text-[10px] font-medium text-emerald-700/80 dark:text-emerald-300/70">
                  Salcedo Park
                </span>

                {/* Pulsing Restaurant Pin */}
                <div className="absolute left-[195px] top-[116px] -translate-x-1/2 -translate-y-1/2">
                  <span className="absolute -inset-3 animate-ping rounded-full bg-accent/30" />
                  <div className="relative flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-[11px] font-semibold tracking-wider text-accent-foreground shadow-lg">
                    <MapPin className="h-3.5 w-3.5" />
                    {RESTAURANT_INFO.name}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-ink">
                    {RESTAURANT_INFO.addressLine1}
                  </p>
                  <p className="text-xs text-ink-muted">
                    {RESTAURANT_INFO.addressLine2}
                  </p>
                </div>
                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Get Directions
                </a>
              </div>
            </div>
          </motion.div>

          {/* Middle: Opening Hours Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-ink-faint">
              <Clock className="h-3.5 w-3.5 text-accent" />
              Opening Hours
            </div>

            <dl className="mt-5 divide-y divide-hairline border-y border-hairline">
              {RESTAURANT_INFO.hours.map((row) => (
                <div
                  key={row.days}
                  className="flex items-baseline justify-between gap-4 py-3.5 text-sm"
                >
                  <dt className="text-ink-muted">{row.days}</dt>
                  <dd className="font-medium text-ink tabular-nums text-right">
                    {row.time}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href={`tel:${RESTAURANT_INFO.phone.replace(/[^0-9]/g, "")}`}
                className="flex items-center gap-2.5 text-ink hover:text-accent transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-ink-faint" />
                {RESTAURANT_INFO.phone}
              </a>
              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="flex items-center gap-2.5 text-ink hover:text-accent transition-colors"
              >
                <Mail className="h-4 w-4 text-ink-faint" />
                {RESTAURANT_INFO.email}
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-ink hover:text-accent transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-ink-faint"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                {RESTAURANT_INFO.instagram}
              </a>
            </div>
          </motion.div>

          {/* Right: Minimalist Newsletter & Quick Reserve */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-faint">
                Cellar &amp; Seasonal Dispatches
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                Receive monthly notes on harvest menu transitions, winemaker
                dinners, and early holiday table releases.
              </p>

              {subscribed ? (
                <div className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-600/25 bg-emerald-600/10 px-4 py-3 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <Check className="h-4 w-4 shrink-0" />
                  Welcome to the {RESTAURANT_INFO.name} cellar list.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-5 space-y-2.5">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="h-11 w-full rounded-full border border-hairline bg-surface-elevated px-4 text-sm text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                  <Button type="submit" variant="secondary" className="w-full">
                    Join the List
                    <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </form>
              )}
            </div>

            <div className="mt-8 border-t border-hairline pt-6">
              <Button
                onClick={() => openReservation()}
                className="w-full"
              >
                Reserve a Table
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-hairline pt-8 text-xs text-ink-faint sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg font-semibold tracking-[0.14em] text-ink">
              {RESTAURANT_INFO.name}
            </span>
            <span>·</span>
            <span>{RESTAURANT_INFO.tagline}</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="text-ink-faint hover:text-accent transition-colors"
            >
              Host &amp; Kitchen Portal
            </Link>
            <span>·</span>
            <p className="tabular-nums">
              © {new Date().getFullYear()} {RESTAURANT_INFO.name} Manila. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
