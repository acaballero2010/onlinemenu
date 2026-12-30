"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Flame,
  Heart,
  Plus,
  Search,
  ShoppingBag,
  Users,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers";
import {
  CLASSIC_SIDES,
  FRIDAYS_CATEGORIES,
  FRIDAYS_DEALS,
  FRIDAYS_IMAGES,
  PREMIUM_SIDES,
  WING_SAUCES,
  getFridaysCategoryImage,
  getFridaysItemImage,
  type FridaysItem,
} from "@/data/fridays-menu";
import { cn, formatPrice } from "@/lib/utils";

function FridaysBracketTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-8 text-center">
      <div className="inline-flex items-center gap-3 sm:gap-4">
        <span
          aria-hidden="true"
          className="h-9 w-2.5 border-y-4 border-l-4 border-[#D71920]"
        />
        <h2 className="font-sans text-2xl sm:text-4xl font-extrabold uppercase tracking-[0.06em] text-white">
          {title}
        </h2>
        <span
          aria-hidden="true"
          className="h-9 w-2.5 border-y-4 border-r-4 border-[#D71920]"
        />
      </div>
      {subtitle && (
        <p className="mt-2 text-xs sm:text-sm uppercase tracking-[0.14em] text-zinc-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function FridaysItemCard({
  item,
  categoryId,
  onAdd,
  selectedSauce,
}: {
  item: FridaysItem;
  categoryId?: string;
  onAdd: (item: FridaysItem, variantIdx: number) => void;
  selectedSauce?: string;
}) {
  const [variantIdx, setVariantIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const activeVariant = item.variants[variantIdx] ?? item.variants[0];
  const thumbSrc = getFridaysItemImage(item, categoryId);

  const handleAdd = () => {
    onAdd(item, variantIdx);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#151518] p-4 sm:p-5 transition-colors hover:border-[#D71920]/60">
      <div className="flex gap-4">
        <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
          <Image
            src={thumbSrc}
            alt={item.name}
            fill
            sizes="96px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2.5">
            <div className="min-w-0">
              {item.subGroup && (
                <p className="mb-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#D71920]">
                  {item.subGroup}
                </p>
              )}
              <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wide text-white leading-snug">
                {item.name}
              </h3>
            </div>
            <span className="shrink-0 font-sans text-base sm:text-lg font-extrabold text-amber-300 tabular-nums">
              {formatPrice(activeVariant.price)}
            </span>
          </div>

          {/* Badges */}
          {item.badges && item.badges.length > 0 && (
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {item.badges.includes("signature") && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#D71920] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  <Flame className="h-2.5 w-2.5" />
                  Fridays™ Signature!
                </span>
              )}
              {item.badges.includes("crowd") && (
                <span className="inline-flex items-center gap-1 rounded-full border border-red-500/40 bg-red-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-300">
                  <Heart className="h-2.5 w-2.5" />
                  Crowd Favorite
                </span>
              )}
              {item.badges.includes("select-stores") && (
                <span className="inline-flex items-center rounded-full border border-zinc-700 bg-zinc-800/80 px-2 py-0.5 text-[10px] text-zinc-300">
                  *Select stores
                </span>
              )}
            </div>
          )}

          {item.description && (
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              {item.description}
            </p>
          )}
          {item.note && (
            <p className="mt-1 text-[11px] font-semibold italic text-amber-300/90">
              {item.note}
            </p>
          )}
        </div>
      </div>

      {/* Variant Picker + Add to Order */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/90 pt-3.5">
        <div className="flex flex-wrap gap-1.5">
          {item.variants.length > 1 ? (
            item.variants.map((v, idx) => (
              <button
                key={v.label}
                type="button"
                onClick={() => setVariantIdx(idx)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-semibold tabular-nums transition-all cursor-pointer",
                  idx === variantIdx
                    ? "border-[#D71920] bg-[#D71920] text-white"
                    : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500"
                )}
              >
                {v.label} · {formatPrice(v.price)}
              </button>
            ))
          ) : (
            <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              {activeVariant.label}
              {selectedSauce ? ` · ${selectedSauce}` : ""}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={cn(
            "inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer",
            justAdded
              ? "bg-emerald-600 text-white"
              : "bg-white text-black hover:bg-[#D71920] hover:text-white"
          )}
        >
          {justAdded ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Added
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" />
              Add
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export function FridaysMenuClient() {
  const { addToCart, openCart, cartCount } = useApp();
  const [activeCategory, setActiveCategory] = useState("appetizers");
  const [badgeFilter, setBadgeFilter] = useState<"all" | "signature" | "crowd">(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWingSauce, setSelectedWingSauce] = useState(
    WING_SAUCES[0].name
  );

  const handleAddToBag = (
    item: FridaysItem,
    variantIdx: number,
    suffix?: string
  ) => {
    const variant = item.variants[variantIdx] ?? item.variants[0];
    const labelSuffix =
      item.variants.length > 1 ? ` (${variant.label})` : "";
    const sauceSuffix = suffix ? ` — ${suffix}` : "";
    addToCart({
      id: `${item.id}-${variant.label}${suffix ?? ""}`,
      name: `${item.name}${labelSuffix}${sauceSuffix}`,
      category: "mains",
      price: variant.price,
      description: item.description ?? "",
      allergens: [],
      tags: [],
      image: getFridaysItemImage(item, activeCategory),
    });
  };

  const handleAddDeal = (
    id: string,
    name: string,
    price: number,
    image: string = FRIDAYS_IMAGES.platters
  ) => {
    addToCart({
      id,
      name,
      category: "mains",
      price,
      description: "TGI Fridays Philippines Special Bundle",
      allergens: [],
      tags: [],
      image,
    });
    openCart();
  };

  const currentCategory = useMemo(
    () =>
      FRIDAYS_CATEGORIES.find((c) => c.id === activeCategory) ??
      FRIDAYS_CATEGORIES[0],
    [activeCategory]
  );

  const displayedItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const source = q
      ? FRIDAYS_CATEGORIES.flatMap((c) => c.items)
      : currentCategory.items;

    return source.filter((item) => {
      if (
        badgeFilter !== "all" &&
        !(item.badges && item.badges.includes(badgeFilter))
      ) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        (item.description?.toLowerCase().includes(q) ?? false) ||
        (item.subGroup?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [currentCategory, badgeFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-zinc-800 bg-[#0B0B0D]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-zinc-600 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              LIYAB
            </Link>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#D71920] font-black text-lg text-white">
                F
              </span>
              <div>
                <p className="text-sm font-black uppercase tracking-[0.14em] text-white leading-none">
                  TGI Fridays™ PH
                </p>
                <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                  The Bistro Group · Full Online Menu
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={openCart}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#D71920] px-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#b5141a] transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Order Bag</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-extrabold text-[#D71920] tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Iconic Crimson Diagonal Hero ("PEOPLE OF THE STRIPES") */}
      <section className="relative overflow-hidden bg-[#B5121B] py-16 sm:py-24">
        <Image
          src={FRIDAYS_IMAGES.heroRibs}
          alt="TGI Fridays Signature Whiskey Glazed Baby Back Ribs"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35 mix-blend-multiply"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#B5121B]/85 via-[#B5121B]/75 to-[#0B0B0D]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, #000 0, #000 42px, transparent 42px, transparent 84px)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-black/35 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-white/95 backdrop-blur-sm">
            The Bistro Group · Philippines
          </p>
          <h1 className="mt-4 text-4xl sm:text-6xl font-black uppercase tracking-tight text-white">
            People of the Stripes
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-white/90 leading-relaxed">
            Explore all 34 pages of the official TGI Fridays™ Philippines menu—
            from Fall-Off-The-Bone Whiskey Glazed Ribs and 20&quot; Thin Crisps
            Pizza to Bottomless Mojitos, B.T.S. sharing bundles, and 24/7
            Morning Comforts.
          </p>

          {/* Quick Jump Highlights */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold uppercase tracking-wider">
            <a
              href="#deals-combos"
              className="rounded-full bg-white px-5 py-2.5 text-[#B5121B] hover:bg-zinc-100 transition-colors"
            >
              ₱375 All Yours &amp; ₱1,450 B.T.S.
            </a>
            <a
              href="#full-menu"
              className="rounded-full border border-white/40 bg-black/25 px-5 py-2.5 text-white hover:bg-black/40 transition-colors"
            >
              Browse Full Menu ↓
            </a>
            <a
              href="#party-packages"
              className="rounded-full border border-white/40 bg-black/25 px-5 py-2.5 text-white hover:bg-black/40 transition-colors"
            >
              Party Packages
            </a>
          </div>
        </div>
      </section>

      {/* FEATURED DEALS & COMBOS (Pages 7 & 25) */}
      <section
        id="deals-combos"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 scroll-mt-20"
      >
        <FridaysBracketTitle
          title="Deals & Sharing Combos"
          subtitle="Dine-in bundles & barkada value favorites"
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* B.T.S. Bistro To Share */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800 bg-[#151518]">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900">
              <Image
                src={FRIDAYS_IMAGES.platters}
                alt="B.T.S. Bistro To Share Platter"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151518] via-black/20 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-[#D71920] px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white shadow">
                Save up to 40%
              </span>
              <span className="absolute right-4 bottom-3 text-2xl font-black text-amber-300 tabular-nums drop-shadow">
                {formatPrice(FRIDAYS_DEALS.bts.price)}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-6 pt-3">
              <div>
                <h3 className="text-2xl font-black uppercase text-white">
                  {FRIDAYS_DEALS.bts.title}
                </h3>
              <p className="mt-1 text-xs text-zinc-400">
                {FRIDAYS_DEALS.bts.subtitle}
              </p>

              <div className="mt-4 space-y-2.5 border-t border-zinc-800 pt-4 text-xs text-zinc-300">
                <p>
                  <strong className="text-[#D71920]">Appetizer:</strong>{" "}
                  {FRIDAYS_DEALS.bts.appetizers.join(" · ")}
                </p>
                <p>
                  <strong className="text-[#D71920]">Salad:</strong>{" "}
                  {FRIDAYS_DEALS.bts.salads.join(" · ")}
                </p>
                <p>
                  <strong className="text-[#D71920]">Entrée 1:</strong>{" "}
                  {FRIDAYS_DEALS.bts.entree1.join(" · ")}
                </p>
                <p>
                  <strong className="text-[#D71920]">Entrée 2:</strong>{" "}
                  {FRIDAYS_DEALS.bts.entree2.join(" · ")}
                </p>
                <p className="text-zinc-400">
                  <strong>Pitcher Add-Ons:</strong>{" "}
                  {FRIDAYS_DEALS.bts.addOns.join(" · ")}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() =>
                  handleAddDeal(
                    "tgif-bts-bundle",
                    "B.T.S.! Bistro To Share Bundle",
                    FRIDAYS_DEALS.bts.price
                  )
                }
                className="w-full rounded-full bg-[#D71920] py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#b5141a] transition-colors cursor-pointer"
              >
                Add B.T.S. Bundle · {formatPrice(FRIDAYS_DEALS.bts.price)}
              </button>
              <p className="mt-2 text-[10px] text-zinc-500">
                {FRIDAYS_DEALS.bts.permit}
              </p>
            </div>
            </div>
          </div>

          {/* 375 All Yours All Day Season 5 */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800 bg-[#151518]">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900">
              <Image
                src={FRIDAYS_IMAGES.whiskeyRibs}
                alt="All Yours All Day Season 5"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151518] via-black/20 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-black shadow">
                Season 5
              </span>
              <span className="absolute right-4 bottom-3 text-2xl font-black text-amber-300 tabular-nums drop-shadow">
                {formatPrice(FRIDAYS_DEALS.allYours.price)}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-6 pt-3">
              <div>
                <h3 className="text-2xl font-black uppercase text-white">
                  {FRIDAYS_DEALS.allYours.title}
                </h3>
              <p className="mt-1 text-xs text-zinc-400">
                {FRIDAYS_DEALS.allYours.subtitle}
              </p>

              <div className="mt-4 space-y-2.5 border-t border-zinc-800 pt-4 text-xs text-zinc-300">
                <p>
                  <strong className="text-amber-300">1 Appetizer:</strong>{" "}
                  {FRIDAYS_DEALS.allYours.appetizers.join(" · ")}
                </p>
                <p>
                  <strong className="text-amber-300">1 Entrée:</strong>{" "}
                  {FRIDAYS_DEALS.allYours.entrees.join(" · ")}
                </p>
                <p>
                  <strong className="text-amber-300">1 Drink:</strong>{" "}
                  {FRIDAYS_DEALS.allYours.drinks.join(" · ")}
                </p>
                <p className="text-zinc-400">
                  <strong>Upgrades:</strong>{" "}
                  {FRIDAYS_DEALS.allYours.upgrades.join(" · ")}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() =>
                  handleAddDeal(
                    "tgif-all-yours-375",
                    "All Yours All Day Season 5 Meal",
                    FRIDAYS_DEALS.allYours.price
                  )
                }
                className="w-full rounded-full bg-white py-3 text-xs font-bold uppercase tracking-wider text-black hover:bg-amber-300 transition-colors cursor-pointer"
              >
                Add All Yours Meal · {formatPrice(FRIDAYS_DEALS.allYours.price)}
              </button>
              <p className="mt-2 text-[10px] text-zinc-500">
                {FRIDAYS_DEALS.allYours.permit}
              </p>
            </div>
            </div>
          </div>

          {/* Classic Fridays Combo Pick 3 Apps */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-zinc-800 bg-[#151518]">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900">
              <Image
                src={FRIDAYS_IMAGES.appetizers}
                alt="Classic Fridays Combo Pick 3 Apps"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151518] via-black/20 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-sm">
                Pick 3 Apps
              </span>
              <span className="absolute right-4 bottom-3 text-2xl font-black text-amber-300 tabular-nums drop-shadow">
                {formatPrice(FRIDAYS_DEALS.comboPick3.price)}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-6 pt-3">
              <div>
                <h3 className="text-2xl font-black uppercase text-white">
                  {FRIDAYS_DEALS.comboPick3.title}
                </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Build your own 3-appetizer tasting sampler for the table.
              </p>

              <ul className="mt-4 grid grid-cols-1 gap-1.5 border-t border-zinc-800 pt-4 text-xs text-zinc-300">
                {FRIDAYS_DEALS.comboPick3.options.map((opt) => (
                  <li key={opt.name} className="flex justify-between gap-2">
                    <span>• {opt.name}</span>
                    {opt.upcharge > 0 && (
                      <span className="text-amber-300 tabular-nums">
                        +{formatPrice(opt.upcharge)}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() =>
                  handleAddDeal(
                    "tgif-pick3-combo",
                    "Classic Fridays Combo — Pick 3 Apps",
                    FRIDAYS_DEALS.comboPick3.price
                  )
                }
                className="w-full rounded-full border border-zinc-600 bg-zinc-900 py-3 text-xs font-bold uppercase tracking-wider text-white hover:border-[#D71920] hover:bg-[#D71920] transition-colors cursor-pointer"
              >
                Add Pick 3 Combo · {formatPrice(FRIDAYS_DEALS.comboPick3.price)}
              </button>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL INTERACTIVE MENU */}
      <section
        id="full-menu"
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 scroll-mt-20"
      >
        {/* Sticky Chapter Tabs + Search + Signature/Crowd Filters */}
        <div className="sticky top-[62px] z-30 -mx-4 mb-10 border-y border-zinc-800 bg-[#0B0B0D]/95 px-4 py-3.5 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:mx-0 lg:rounded-2xl lg:border space-y-3">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {FRIDAYS_CATEGORIES.map((cat) => {
              const active = cat.id === activeCategory && !searchQuery.trim();
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory(cat.id);
                  }}
                  className={cn(
                    "relative shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer",
                    active
                      ? "text-white"
                      : "text-zinc-400 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="fridays-cat-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#D71920]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2.5 border-t border-zinc-800/80 pt-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {(
                [
                  ["all", "All Items"],
                  ["signature", "Fridays™ Signature!"],
                  ["crowd", "Crowd Favorite"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setBadgeFilter(id)}
                  className={cn(
                    "shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                    badgeFilter === id
                      ? "border-[#D71920] bg-[#D71920]/20 text-white"
                      : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ribs, mojito, truffle, steak..."
                className="h-9 w-full rounded-full border border-zinc-800 bg-zinc-900 pl-9 pr-8 text-xs text-white placeholder:text-zinc-500 focus:border-[#D71920] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Active Chapter Header */}
        <FridaysBracketTitle
          title={
            searchQuery.trim()
              ? `Search: "${searchQuery.trim()}"`
              : currentCategory.label
          }
          subtitle={
            searchQuery.trim()
              ? `${displayedItems.length} matching items across all chapters`
              : currentCategory.subtitle
          }
        />

        {/* Active Chapter Visual Banner */}
        {!searchQuery.trim() && (
          <div className="relative mb-8 h-44 sm:h-56 w-full overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">
            <Image
              src={getFridaysCategoryImage(activeCategory)}
              alt={currentCategory.label}
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/45 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D71920]">
                  TGI Fridays™ Philippines
                </p>
                <h3 className="text-2xl sm:text-3xl font-black uppercase text-white">
                  {currentCategory.label}
                </h3>
              </div>
              <p className="text-xs text-zinc-300 max-w-md">
                {currentCategory.subtitle}
              </p>
            </div>
          </div>
        )}

        {/* Wings 6-Sauce Interactive Selector (Page 8) */}
        {!searchQuery.trim() && activeCategory === "wings" && (
          <div className="mb-8 rounded-2xl border border-zinc-800 bg-[#151518] p-5">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#D71920]">
              Choose Your Wing Sauce (Selected: {selectedWingSauce})
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {WING_SAUCES.map((sauce) => (
                <button
                  key={sauce.name}
                  type="button"
                  onClick={() => setSelectedWingSauce(sauce.name)}
                  className={cn(
                    "rounded-xl border p-3 text-left transition-all cursor-pointer",
                    selectedWingSauce === sauce.name
                      ? "border-[#D71920] bg-[#D71920]/20"
                      : "border-zinc-800 bg-zinc-900 hover:border-zinc-600"
                  )}
                >
                  <p className="text-xs font-extrabold uppercase text-white">
                    {sauce.name}
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-wider text-zinc-400">
                    {sauce.tag}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 20-Inch Pizza Ruler Banner (Pages 22–23) */}
        {!searchQuery.trim() && activeCategory === "pizza" && (
          <div className="mb-8 overflow-hidden rounded-2xl border border-zinc-800 bg-[#151518] px-5 py-4">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-zinc-400">
              <span>1&quot;</span>
              <span>5&quot;</span>
              <span>10&quot;</span>
              <span>15&quot;</span>
              <span className="rounded-full bg-[#D71920] px-2.5 py-0.5 text-white">
                20 INCHES LONG
              </span>
            </div>
            <div className="mt-2 h-2 w-full rounded-full bg-gradient-to-r from-zinc-700 via-amber-400 to-[#D71920]" />
          </div>
        )}

        {/* Items Grid */}
        {displayedItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-800 py-14 text-center">
            <p className="text-lg font-bold text-white">No items found</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setBadgeFilter("all");
              }}
              className="mt-4 rounded-full bg-[#D71920] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {displayedItems.map((item) => (
              <FridaysItemCard
                key={item.id}
                item={item}
                categoryId={activeCategory}
                selectedSauce={
                  activeCategory === "wings" ? selectedWingSauce : undefined
                }
                onAdd={(it, idx) =>
                  handleAddToBag(
                    it,
                    idx,
                    activeCategory === "wings" ? selectedWingSauce : undefined
                  )
                }
              />
            ))}
          </div>
        )}

        {/* Category Add-Ons */}
        {!searchQuery.trim() && currentCategory.addOns && (
          <div className="mt-8 rounded-2xl border border-zinc-800 bg-[#151518] p-5">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300">
              {currentCategory.addOnsTitle || "Add-Ons"}
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {currentCategory.addOns.map((addon) => (
                <button
                  key={addon.name}
                  type="button"
                  onClick={() =>
                    handleAddDeal(
                      `tgif-addon-${addon.name}`,
                      `Add-On: ${addon.name}`,
                      addon.price
                    )
                  }
                  className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-left text-xs hover:border-[#D71920] transition-colors cursor-pointer"
                >
                  <span className="font-semibold text-white">{addon.name}</span>
                  <span className="font-bold text-amber-300 tabular-nums">
                    +{formatPrice(addon.price)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Classic & Premium Sides Strip (Pages 12 & 28) */}
        {!searchQuery.trim() &&
          (activeCategory === "whiskey-ribs" || activeCategory === "steaks") && (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-zinc-800 bg-[#151518] p-5">
                <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-white">
                  Classic Sides
                </p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
                  {CLASSIC_SIDES.map((s) => (
                    <div key={s.name} className="flex justify-between">
                      <span className="text-zinc-300">{s.name}</span>
                      <span className="font-semibold text-amber-300 tabular-nums">
                        {formatPrice(s.price)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-[#151518] p-5">
                <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300">
                  Premium Sides (Add ₱145 to Upgrade)
                </p>
                <div className="space-y-1.5 text-xs">
                  {PREMIUM_SIDES.map((s) => (
                    <div key={s.name} className="flex justify-between">
                      <span className="text-zinc-300">{s.name}</span>
                      <span className="font-semibold text-amber-300 tabular-nums">
                        {formatPrice(s.price)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
      </section>

      {/* CELEBRATE GREAT TIMES — PARTY PACKAGES (Page 26) */}
      <section
        id="party-packages"
        className="mx-auto mt-12 max-w-7xl px-4 py-12 sm:px-6 lg:px-8 scroll-mt-20"
      >
        <div className="rounded-3xl border border-[#D71920]/40 bg-[#151518] p-6 sm:p-10">
          <div className="text-center">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D71920]">
              <Users className="h-4 w-4" />
              Minimum of 50 Pax · Personalized Packages Available
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black uppercase text-white">
              Celebrate Great Times at Fridays
            </h2>
            <p className="mt-2 text-xs text-zinc-400">
              Inclusions: Venue Rental · Buffet Set-up · Balloons
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {FRIDAYS_DEALS.partyPackages.map((pkg) => (
              <div
                key={pkg.name}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#0E0E10] p-5"
              >
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#D71920]">
                    {pkg.name}
                  </p>
                  <p className="mt-1 text-2xl font-black text-white tabular-nums">
                    {formatPrice(pkg.price)}{" "}
                    <span className="text-xs font-normal text-zinc-400">
                      / person
                    </span>
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                    {pkg.copy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Disclaimer */}
      <footer className="mx-auto max-w-7xl border-t border-zinc-800 px-4 py-10 text-center text-xs text-zinc-500 sm:px-6 lg:px-8 space-y-2">
        <p className="inline-flex items-center gap-2 text-zinc-300">
          <UtensilsCrossed className="h-3.5 w-3.5 text-[#D71920]" />
          Prices are VAT inclusive and subject to 10% service charge. *Available
          in select stores.
        </p>
        <p>
          If you suffer from a food allergy or intolerance, please inform your
          server. We cannot guarantee an allergen-free environment or products.
        </p>
        <p className="text-[11px] text-zinc-600">
          TGI Fridays™ Philippines (The Bistro Group) interactive online menu
          recreation.
        </p>
      </footer>
    </div>
  );
}
