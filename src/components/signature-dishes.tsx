"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ChefHat, Flame, Plus } from "lucide-react";
import { useApp } from "@/components/providers";
import { Badge } from "@/components/ui/badge";
import { SIGNATURE_DISHES, type MenuItem } from "@/data/restaurant";
import { cn, formatPrice } from "@/lib/utils";

function getBadgeVariant(tag: string) {
  if (tag === "Spicy") return "spicy" as const;
  if (tag === "Vegan") return "vegan" as const;
  if (tag === "Signature") return "accent" as const;
  return "glass" as const;
}

export function SignatureDishes() {
  const { setSelectedDish, addToCart, openCart } = useApp();

  // Order for editorial 12-column bento:
  // [0]: Dry-Aged Ribeye (col-span-7, tall hero feature)
  // [1]: Miso Black Cod (col-span-5, tall feature)
  // [2]: Amberjack Crudo (col-span-4)
  // [3]: Ember-Roasted Maitake (col-span-4)
  // [4]: Burnt Honey Basque Cheesecake (col-span-4)
  const ordered: MenuItem[] = [
    SIGNATURE_DISHES.find((d) => d.id === "dry-aged-bistek")!,
    SIGNATURE_DISHES.find((d) => d.id === "inasal-lapu-lapu")!,
    SIGNATURE_DISHES.find((d) => d.id === "tuna-kinilaw")!,
    SIGNATURE_DISHES.find((d) => d.id === "charred-talong")!,
    SIGNATURE_DISHES.find((d) => d.id === "bibingka-cheesecake")!,
  ].filter(Boolean);

  return (
    <section
      id="signature"
      className="relative py-20 sm:py-28 lg:py-32 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 sm:mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-accent">
              <Flame className="h-3.5 w-3.5" />
              From the Sampaloc Hearth
            </p>
            <h2 className="text-display-xl font-normal text-ink">
              Signature plates of the{" "}
              <span className="italic text-ink-muted">Philippine table</span>.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
            Each dish is shaped by live embers, direct harvests from Luzon to
            Mindanao, and modern Filipino craft. Select any plate for tasting
            notes, pairings, or pre-order.
          </p>
        </motion.div>

        {/* Asymmetrical Editorial Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 lg:gap-6">
          {ordered.map((dish, idx) => {
            const isHeroLead = idx === 0;
            const isSecondaryLead = idx === 1;
            const gridClasses = isHeroLead
              ? "md:col-span-7 min-h-[380px] sm:min-h-[440px]"
              : isSecondaryLead
                ? "md:col-span-5 min-h-[380px] sm:min-h-[440px]"
                : "md:col-span-4 min-h-[330px] sm:min-h-[360px]";

            return (
              <motion.article
                key={dish.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedDish(dish)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedDish(dish);
                  }
                }}
                className={cn(
                  "group relative flex flex-col justify-end overflow-hidden rounded-2xl border border-hairline bg-[#141416] text-white shadow-sm transition-shadow duration-300 hover:shadow-xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                  gridClasses
                )}
              >
                {/* Dish Image with Gentle Zoom on Hover */}
                <div className="absolute inset-0 overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    sizes={
                      isHeroLead
                        ? "(max-width: 768px) 100vw, 58vw"
                        : isSecondaryLead
                          ? "(max-width: 768px) 100vw, 42vw"
                          : "(max-width: 768px) 100vw, 33vw"
                    }
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  {/* Scrim for guaranteed WCAG contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/38 to-black/10 transition-opacity duration-300 group-hover:from-black/92" />
                </div>

                {/* Top Row: Dietary Badges & Quick Add */}
                <div className="absolute inset-x-4 top-4 z-10 flex items-start justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {dish.tags.slice(0, 2).map((tag) => (
                      <Badge
                        key={tag}
                        variant={
                          tag === "Signature" ? "glass" : getBadgeVariant(tag)
                        }
                        className={
                          tag === "Signature"
                            ? "bg-black/55 text-amber-200 border-amber-300/30"
                            : "bg-black/55 text-white border-white/15 backdrop-blur-md"
                        }
                      >
                        {tag === "Signature" && (
                          <ChefHat className="h-2.5 w-2.5" />
                        )}
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <button
                    type="button"
                    aria-label={`Add ${dish.name} to pre-order`}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(dish);
                      openCart();
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition-all duration-200 hover:bg-accent hover:border-accent cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* Bottom Content Overlay */}
                <div className="relative z-10 p-5 sm:p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      className={cn(
                        "font-serif font-normal text-white",
                        isHeroLead
                          ? "text-2xl sm:text-3xl"
                          : "text-xl sm:text-2xl"
                      )}
                    >
                      {dish.name}
                    </h3>
                    <span className="shrink-0 font-sans text-sm sm:text-base font-medium text-amber-200 tabular-nums">
                      {formatPrice(dish.price)}
                    </span>
                  </div>

                  <p className="mt-2 line-clamp-2 text-xs sm:text-sm leading-relaxed text-white/80">
                    {dish.tastingNote || dish.description}
                  </p>

                  {/* Hover Preview Cue */}
                  <div className="mt-3.5 flex items-center justify-between border-t border-white/15 pt-3 text-[11px] uppercase tracking-[0.16em] text-white/70">
                    <span className="truncate pr-2">
                      {dish.winePairing
                        ? `Pairs with ${dish.winePairing.split(",")[0]}`
                        : "Tasting notes & allergens"}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-white group-hover:text-amber-200 transition-colors">
                      Inspect
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
