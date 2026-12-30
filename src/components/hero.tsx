"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Calendar, Clock, MapPin } from "lucide-react";
import { useApp } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { HERO_IMAGE, RESTAURANT_INFO } from "@/data/restaurant";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Hero() {
  const { openReservation } = useApp();

  return (
    <section className="relative flex min-h-[96svh] w-full flex-col justify-end overflow-hidden bg-[#0D0D0F] text-white">
      {/* Full-Bleed Visual with Gentle Scale-Down Settle (1.06 -> 1.0) */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <Image
          src={HERO_IMAGE}
          alt="Warm candlelit dining room and open hearth at LIYAB Makati"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* High-contrast multi-stop WCAG scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-[#0D0D0F]/55 to-[#0D0D0F]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0F]/70 via-transparent to-transparent" />
      </motion.div>

      {/* Editorial Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 pt-32 sm:px-6 sm:pb-12 lg:px-8 lg:pb-14">
        <div className="max-w-3xl">
          <motion.div
            custom={0.1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-black/35 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/90">
              {RESTAURANT_INFO.neighborhood} · Harvest Tasting Menu
            </span>
          </motion.div>

          <motion.h1
            custom={0.22}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-display-hero font-normal text-white"
          >
            Sampaloc fire,{" "}
            <span className="italic font-light text-[#F5E6D3]">
              archipelago harvest
            </span>{" "}
            &amp; unhurried evenings.
          </motion.h1>

          <motion.p
            custom={0.36}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/80 font-light"
          >
            An intimate wood-fired Filipino kitchen and craft bar in Salcedo
            Village celebrating Philippine farms, heirloom grains, dry-aged
            bistek, and artisanal lambanog pours.
          </motion.p>

          <motion.div
            custom={0.48}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Button
              onClick={() => openReservation()}
              size="lg"
              className="h-12 px-7 text-xs uppercase tracking-[0.16em]"
            >
              <Calendar className="h-4 w-4" />
              Reserve a Table
            </Button>
            <a
              href="#menu"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 text-xs font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20 active:scale-[0.98]"
            >
              Explore Menu
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        {/* Compact Bottom Info Strip: Hours, Location, Live Availability */}
        <motion.div
          custom={0.62}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-12 sm:mt-16 grid grid-cols-1 divide-y divide-white/15 rounded-2xl border border-white/15 bg-black/45 backdrop-blur-xl sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          <div className="flex items-center gap-3.5 px-5 py-4">
            <Clock className="h-4 w-4 shrink-0 text-amber-300/90" />
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                Today&apos;s Hours
              </p>
              <p className="text-sm font-medium text-white tabular-nums truncate">
                {RESTAURANT_INFO.todaysHours}
              </p>
            </div>
          </div>

          <a
            href="#visit"
            className="flex items-center gap-3.5 px-5 py-4 transition-colors hover:bg-white/5"
          >
            <MapPin className="h-4 w-4 shrink-0 text-amber-300/90" />
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                Location
              </p>
              <p className="text-sm font-medium text-white truncate">
                {RESTAURANT_INFO.addressLine1}
              </p>
            </div>
          </a>

          <button
            type="button"
            onClick={() => openReservation()}
            className="flex items-center justify-between gap-3.5 px-5 py-4 text-left transition-colors hover:bg-white/5 cursor-pointer"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.18em] text-white/60">
                  Live Availability
                </p>
                <p className="text-sm font-medium text-white tabular-nums truncate">
                  {RESTAURANT_INFO.liveAvailability}
                </p>
              </div>
            </div>
            <span className="shrink-0 text-xs text-amber-300 font-medium">
              Book →
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
