"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Where can we park in Salcedo Village?",
    a: "Complimentary valet parking is stationed directly outside 118 Leviste Street starting at 5:30 PM. Street parking along Sedeño and Leviste Streets, as well as the Three Salcedo Place basement garage, is also available within a 2-minute walk.",
  },
  {
    q: "What is your dress code?",
    a: "Smart casual. We kindly ask guests to avoid sleeveless shirts, beachwear, or rubber flip-flops in the Main Dining Room.",
  },
  {
    q: "Do you allow wine corkage?",
    a: "Yes. Guests may bring up to two 750ml bottles not currently on our cellar list at ₱1,200 per bottle, or enjoy complimentary corkage (1-for-1) for every bottle purchased from our list.",
  },
  {
    q: "Is the Narra Garden Patio pet-friendly?",
    a: "Well-behaved, leashed pets are warmly welcome at our outdoor Narra Garden Patio tables. Please mention your companion in your reservation notes so we can prepare a water bowl.",
  },
  {
    q: "How do Senior Citizen, PWD discounts, and severe allergies work?",
    a: "Senior Citizen and PWD privileges are honored in full accordance with Philippine law upon presenting a valid ID. For shellfish/alamang, peanut, or gluten allergies, use our menu's Allergen Excluder and note it when reserving—our hearth team prepares dedicated stations.",
  },
];

export function HospitalityFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="border-t border-hairline bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-accent">
            <HelpCircle className="h-3.5 w-3.5" />
            Before You Arrive
          </p>
          <h2 className="mt-2.5 text-display-lg font-normal text-ink">
            Makati dining <span className="italic text-ink-muted">essentials</span>
          </h2>
        </div>

        <div className="divide-y divide-hairline rounded-2xl border border-hairline bg-surface-elevated">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="px-5 sm:px-6">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[58px] w-full items-center justify-between gap-4 py-4 text-left cursor-pointer"
                >
                  <span className="font-serif text-lg sm:text-xl text-ink">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-ink-faint transition-transform duration-200",
                      isOpen && "rotate-180 text-accent"
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm leading-relaxed text-ink-muted">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
