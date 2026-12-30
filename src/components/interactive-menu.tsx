"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChefHat,
  Flame,
  Leaf,
  Search,
  ShieldAlert,
  Utensils,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers";
import {
  DIETARY_FILTERS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type DietaryTag,
  type MenuCategoryId,
} from "@/data/restaurant";
import { cn, formatPrice } from "@/lib/utils";

const ALLERGEN_EXCLUSIONS = [
  "Shellfish",
  "Peanuts",
  "Dairy",
  "Gluten",
  "Fish",
  "Tree Nuts",
];

export function InteractiveMenu({ standalone = false }: { standalone?: boolean }) {
  const { setSelectedDish, soldOutIds } = useApp();
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("starters");
  const [activeFilter, setActiveFilter] = useState<"All" | DietaryTag>("All");
  const [excludedAllergens, setExcludedAllergens] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const currentCategoryMeta = useMemo(
    () => MENU_CATEGORIES.find((c) => c.id === activeCategory)!,
    [activeCategory]
  );

  const toggleAllergen = (allergen: string) => {
    setExcludedAllergens((prev) =>
      prev.includes(allergen)
        ? prev.filter((a) => a !== allergen)
        : [...prev, allergen]
    );
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (!q && item.category !== activeCategory) return false;
      if (activeFilter !== "All" && !item.tags.includes(activeFilter)) {
        return false;
      }
      if (
        excludedAllergens.length > 0 &&
        item.allergens.some((a) => excludedAllergens.includes(a))
      ) {
        return false;
      }
      if (q) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCategory, activeFilter, excludedAllergens, searchQuery]);

  return (
    <section
      id="menu"
      className={cn(
        "relative border-t border-hairline bg-surface-subtle/45 scroll-mt-16",
        standalone ? "pt-28 pb-28 sm:pt-36" : "py-20 sm:py-28 lg:py-32"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-accent">
              <Utensils className="h-3.5 w-3.5" />
              Dinner &amp; Cellar Menu
            </p>
            <h2 className="text-display-xl font-normal text-ink">
              Seasonal <span className="italic text-ink-muted">provisions</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-xs sm:text-sm text-ink-muted max-w-xs">
              Menus shift weekly with our partner farms. Tap any dish for
              photography, allergen notes, and pre-order.
            </p>
            {!standalone && (
              <Link
                href="/menu"
                className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-full border border-hairline bg-surface-elevated px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Full Page
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </motion.div>

        {/* Sticky Category Tabs + Dietary Filter + Search Bar */}
        <div className="sticky top-[62px] z-20 -mx-4 mb-6 border-y border-hairline bg-surface/92 px-4 py-3.5 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:mx-0 lg:rounded-2xl lg:border lg:px-5 space-y-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Sliding Category Tabs with Framer Motion layoutId */}
            <div
              role="tablist"
              aria-label="Menu categories"
              className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive =
                  category.id === activeCategory && !searchQuery.trim();
                return (
                  <button
                    key={category.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory(category.id);
                    }}
                    className={cn(
                      "relative shrink-0 rounded-full px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors min-h-[44px] cursor-pointer",
                      isActive
                        ? "text-accent-foreground"
                        : "text-ink-muted hover:text-ink"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="menu-category-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-accent shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{category.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Inline Dish Search */}
            <div className="relative w-full lg:w-64">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes or ingredients..."
                aria-label="Search menu dishes"
                className="h-10 w-full rounded-full border border-hairline bg-surface-elevated pl-10 pr-8 text-xs sm:text-sm text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Dietary + Allergen Excluder Row */}
          <div className="flex flex-col gap-2 border-t border-hairline/70 pt-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {DIETARY_FILTERS.map((filter) => {
                const active = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={cn(
                      "shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-all min-h-[34px] cursor-pointer",
                      active
                        ? "border-accent bg-accent-soft text-accent"
                        : "border-hairline bg-surface-elevated text-ink-muted hover:border-ink-faint hover:text-ink"
                    )}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-ink-faint pr-1">
                <ShieldAlert className="h-3.5 w-3.5" />
                Avoid:
              </span>
              {ALLERGEN_EXCLUSIONS.map((allergen) => {
                const excluded = excludedAllergens.includes(allergen);
                return (
                  <button
                    key={allergen}
                    type="button"
                    onClick={() => toggleAllergen(allergen)}
                    className={cn(
                      "shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all cursor-pointer",
                      excluded
                        ? "border-red-500/40 bg-red-500/12 text-red-700 dark:text-red-300"
                        : "border-hairline bg-surface-elevated text-ink-muted hover:border-ink-faint hover:text-ink"
                    )}
                  >
                    {excluded ? `✕ No ${allergen}` : allergen}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Category Subtitle */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-hairline pb-4">
          <h3 className="text-display-md font-normal text-ink">
            {searchQuery.trim()
              ? `Search results for "${searchQuery.trim()}"`
              : currentCategoryMeta.label}
          </h3>
          <p className="text-xs sm:text-sm italic text-ink-muted">
            {searchQuery.trim()
              ? `${filteredItems.length} matching ${filteredItems.length === 1 ? "plate" : "plates"} across all chapters`
              : currentCategoryMeta.subtitle}
          </p>
        </div>

        {/* Animated Menu List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${activeFilter}-${excludedAllergens.join(",")}-${searchQuery}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {filteredItems.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-hairline bg-surface-elevated/60 px-6 py-14 text-center">
                <p className="font-serif text-xl text-ink">
                  No plates match your current filters.
                </p>
                <p className="mt-2 text-sm text-ink-muted">
                  Try clearing an allergen exclusion or dietary filter to
                  explore more dishes.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter("All");
                    setExcludedAllergens([]);
                    setSearchQuery("");
                  }}
                  className="mt-5 inline-flex items-center rounded-full border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-x-12 gap-y-2 lg:grid-cols-2">
                {filteredItems.map((item) => {
                  const isSoldOut = soldOutIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedDish(item)}
                      className={cn(
                        "group flex w-full flex-col rounded-xl px-3 py-4 text-left transition-colors hover:bg-surface-elevated/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer",
                        isSoldOut && "opacity-60"
                      )}
                    >
                      {/* Top Line: Dish Name + Dotted Hairline Leader + Tabular Price */}
                      <div className="flex w-full items-baseline gap-2.5">
                        <span
                          className={cn(
                            "font-serif text-lg sm:text-xl font-medium text-ink transition-colors group-hover:text-accent",
                            isSoldOut && "line-through decoration-ink-faint"
                          )}
                        >
                          {item.name}
                        </span>
                        <span
                          aria-hidden="true"
                          className="menu-leader mb-1 flex-1 text-hairline dark:text-zinc-700"
                        />
                        <span className="shrink-0 font-sans text-sm sm:text-base font-medium text-ink tabular-nums">
                          {formatPrice(item.price)}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-ink-muted pr-6">
                        {item.description}
                      </p>

                      {/* Dietary Tags & Click Hint */}
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {isSoldOut && (
                            <span className="inline-flex items-center rounded-full bg-red-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-red-700 dark:text-red-300">
                              Sold Out Tonight
                            </span>
                          )}
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className={cn(
                                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
                                tag === "Chef's Pick" || tag === "Signature"
                                  ? "bg-accent-soft text-accent"
                                  : tag === "Vegan" || tag === "Vegetarian"
                                    ? "bg-emerald-600/10 text-emerald-700 dark:text-emerald-300"
                                    : tag === "Spicy"
                                      ? "bg-red-500/10 text-red-700 dark:text-red-300"
                                      : "bg-surface-subtle text-ink-muted"
                              )}
                            >
                              {tag === "Chef's Pick" && (
                                <ChefHat className="h-2.5 w-2.5" />
                              )}
                              {tag === "Vegan" && (
                                <Leaf className="h-2.5 w-2.5" />
                              )}
                              {tag === "Spicy" && (
                                <Flame className="h-2.5 w-2.5" />
                              )}
                              {tag}
                            </span>
                          ))}
                        </div>

                        <span className="text-[11px] font-medium text-ink-faint opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          View photo &amp; allergens →
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Subtle Footer Note */}
        <p className="mt-12 border-t border-hairline pt-6 text-xs leading-relaxed text-ink-faint">
          Please inform your server of any allergies. All prices are in
          Philippine Pesos (₱), inclusive of 12% VAT, and subject to a 10%
          service charge. Senior Citizen and PWD discounts apply in accordance
          with Philippine law.
        </p>
      </div>
    </section>
  );
}
