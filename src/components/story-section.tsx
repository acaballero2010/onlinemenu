"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Flame, Users, UtensilsCrossed, Wine } from "lucide-react";
import { useApp } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { STORY_IMAGES } from "@/data/restaurant";

const PILLARS = [
  {
    number: "01",
    title: "Live Sampaloc & Santol Embers",
    copy: "Our open hearth burns seasoned Philippine fruitwoods—imparting a delicate, fragrant smoke to every cut, seafood catch, and heirloom vegetable.",
  },
  {
    number: "02",
    title: "Direct Archipelago Farms & Seas",
    copy: "Morning arrivals from Benguet highland growers, General Santos line-caught tuna, Sta. Maria carabao dairies, and Davao cacao estates.",
  },
  {
    number: "03",
    title: "Craft Lambanog & Natural Cellar",
    copy: "Small-batch Quezon coconut spirits, Cordillera fruit wines, and bright coastal bottles curated to balance smoke, vinegar, and spice.",
  },
];

export function StorySection() {
  const { openReservation } = useApp();
  const parallaxRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section id="story" className="relative py-20 sm:py-28 lg:py-32 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Parallax Editorial Layout */}
        <div
          ref={parallaxRef}
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14"
        >
          {/* Left: Parallax Dual Photography Composition */}
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-hairline bg-surface-subtle shadow-lg">
              <motion.div
                style={{ y: imageY }}
                className="relative -inset-y-8 h-[calc(100%+4rem)] w-full"
              >
                <Image
                  src={STORY_IMAGES.diningRoom}
                  alt="LIYAB candlelit dining room with warm narra wood and stone"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 rounded-full bg-black/55 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white backdrop-blur-md">
                Salcedo Village Dining Room · Est. 2021
              </div>
            </div>

            {/* Floating Parallax Inset */}
            <motion.div
              style={{ y: secondaryY }}
              className="hidden sm:block absolute -bottom-8 -right-6 w-52 lg:w-60 overflow-hidden rounded-2xl border-4 border-surface bg-surface-elevated shadow-2xl"
            >
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={STORY_IMAGES.chef}
                  alt="Chef Mikaela Santos finishing a dish over the open hearth"
                  fill
                  sizes="240px"
                  className="object-cover"
                />
              </div>
              <div className="bg-surface-elevated px-3.5 py-2.5">
                <p className="font-serif text-sm font-medium text-ink">
                  Chef Mikaela Santos
                </p>
                <p className="text-[11px] text-ink-muted">
                  Executive Chef &amp; Founder
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right: Narrative & Kitchen Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-4"
          >
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-accent">
              <Flame className="h-3.5 w-3.5" />
              Our Philosophy
            </p>
            <h2 className="text-display-xl font-normal text-ink">
              Cooked by <span className="italic text-ink-muted">ember</span>,
              guided by the harvest.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-ink-muted">
              At LIYAB, dinner begins hours before the doors open, when
              seasoned sampaloc logs burn down to a glowing bed of baga. Chef
              Mikaela Santos opened our 54-seat Salcedo Village room with a
              single conviction: the Philippines&apos; finest regional
              ingredients need fire, heritage vinegar, patience, and restraint.
            </p>

            {/* Three Numbered Pillars */}
            <div className="mt-9 space-y-6 border-t border-hairline pt-8">
              {PILLARS.map((pillar) => (
                <div key={pillar.number} className="flex gap-4">
                  <span className="font-serif text-lg italic text-accent tabular-nums">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {pillar.copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Dining Room & Kitchen Atmosphere Gallery Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 sm:mt-28 grid grid-cols-1 gap-5 sm:grid-cols-3"
        >
          {[
            {
              src: STORY_IMAGES.hearth,
              caption: "The Open Baga Hearth",
              sub: "Sampaloc & santol fruitwood embers",
            },
            {
              src: STORY_IMAGES.table,
              caption: "The Narra Courtyard",
              sub: "Tropical patio dining under warm lights",
            },
            {
              src: STORY_IMAGES.chef,
              caption: "Chef's Counter",
              sub: "8 seats facing the live-fire pass",
            },
          ].map((frame) => (
            <div
              key={frame.caption}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-hairline bg-surface-subtle"
            >
              <Image
                src={frame.src}
                alt={frame.caption}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-serif text-xl">{frame.caption}</p>
                <p className="text-xs text-white/75">{frame.sub}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Private Dining & Celebrations Band */}
        <motion.div
          id="private-dining"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 sm:mt-20 overflow-hidden rounded-3xl border border-hairline bg-surface-elevated p-7 sm:p-10 lg:p-12 scroll-mt-24"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-accent">
                <Wine className="h-3.5 w-3.5" />
                Private Dining &amp; Cellar Room
              </p>
              <h3 className="text-display-lg font-normal text-ink">
                Host an unforgettable evening around our{" "}
                <span className="italic text-ink-muted">
                  narra cellar table
                </span>
                .
              </h3>
              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-ink-muted">
                Accommodating 10 to 24 seated guests (or up to 55 for full
                dining room buyouts), with bespoke salo-salo hearth feasts and
                sommelier-led craft pairings.
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-5 lg:items-end">
              <div className="grid w-full max-w-sm grid-cols-2 gap-3 text-left">
                <div className="rounded-xl border border-hairline bg-surface-subtle/60 p-4">
                  <Users className="h-4 w-4 text-accent" />
                  <p className="mt-2 font-serif text-xl text-ink tabular-nums">
                    10 – 24
                  </p>
                  <p className="text-xs text-ink-muted">Private Cellar Room</p>
                </div>
                <div className="rounded-xl border border-hairline bg-surface-subtle/60 p-4">
                  <UtensilsCrossed className="h-4 w-4 text-accent" />
                  <p className="mt-2 font-serif text-xl text-ink tabular-nums">
                    4 Courses
                  </p>
                  <p className="text-xs text-ink-muted">Custom Hearth Menu</p>
                </div>
              </div>

              <Button
                onClick={() =>
                  openReservation({
                    guests: 8,
                    seating: "indoor",
                    notes: "Inquiring about the Private Cellar Room / large party menu.",
                  })
                }
                size="lg"
                className="w-full max-w-sm"
              >
                Inquire for Private Dining
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
