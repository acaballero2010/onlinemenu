"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, Flame, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { useApp } from "@/components/providers";

export function MobileActionBar() {
  const pathname = usePathname();
  const { openReservation, openCart, cartCount } = useApp();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const isFridays = pathname?.startsWith("/fridays");

  if (isFridays) {
    return (
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-800 bg-[#0B0B0D]/95 backdrop-blur-xl px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_30px_rgba(0,0,0,0.35)] md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <a
            href="#full-menu"
            className="flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl border border-zinc-800 bg-[#151518] text-white transition-colors active:scale-[0.98]"
          >
            <UtensilsCrossed className="h-4 w-4 text-zinc-400" />
            <span className="text-[11px] font-semibold tracking-wide">
              Menu
            </span>
          </a>

          <a
            href="#deals-combos"
            className="flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl border border-zinc-800 bg-[#151518] text-white transition-colors active:scale-[0.98]"
          >
            <Flame className="h-4 w-4 text-[#D71920]" />
            <span className="text-[11px] font-semibold tracking-wide">
              Deals
            </span>
          </a>

          <button
            type="button"
            onClick={openCart}
            className="relative flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl bg-[#D71920] text-white shadow-sm transition-colors hover:bg-[#b5141a] active:scale-[0.98] cursor-pointer"
          >
            <div className="relative">
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-white px-1 text-[9px] font-extrabold text-[#D71920] tabular-nums">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-[11px] font-bold tracking-wide">
              Order Bag
            </span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-surface/92 backdrop-blur-xl px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <Link
          href="/#menu"
          className="flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl border border-hairline bg-surface-elevated text-ink transition-colors active:scale-[0.98]"
        >
          <UtensilsCrossed className="h-4 w-4 text-ink-muted" />
          <span className="text-[11px] font-medium tracking-wide">Menu</span>
        </Link>

        <button
          type="button"
          onClick={openCart}
          className="relative flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl border border-hairline bg-surface-elevated text-ink transition-colors active:scale-[0.98] cursor-pointer"
        >
          <div className="relative">
            <ShoppingBag className="h-4 w-4 text-ink-muted" />
            {cartCount > 0 && (
              <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[9px] font-semibold text-accent-foreground tabular-nums">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[11px] font-medium tracking-wide">
            Pre-Order
          </span>
        </button>

        <button
          type="button"
          onClick={() => openReservation()}
          className="flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-xl bg-accent text-accent-foreground shadow-sm transition-colors hover:bg-accent-hover active:scale-[0.98] cursor-pointer"
        >
          <Calendar className="h-4 w-4" />
          <span className="text-[11px] font-semibold tracking-wide">
            Reserve
          </span>
        </button>
      </div>
    </div>
  );
}
