"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Check, Plus, Wine, X } from "lucide-react";
import { useApp } from "@/components/providers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export function DishModal() {
  const { selectedDish, setSelectedDish, addToCart, openCart, soldOutIds } =
    useApp();
  const [addedDishId, setAddedDishId] = React.useState<string | null>(null);
  const isSoldOut = selectedDish ? soldOutIds.includes(selectedDish.id) : false;
  const justAdded = Boolean(selectedDish && addedDishId === selectedDish.id);

  useEffect(() => {
    if (!selectedDish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedDish(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedDish, setSelectedDish]);

  return (
    <AnimatePresence>
      {selectedDish && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedDish(null)}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-t-3xl sm:rounded-3xl border border-hairline bg-surface-elevated shadow-2xl max-h-[90svh] flex flex-col"
          >
            {/* Photo Header */}
            <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-surface-subtle">
              <Image
                src={selectedDish.image}
                alt={selectedDish.name}
                fill
                sizes="(max-width: 640px) 100vw, 576px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

              <button
                type="button"
                onClick={() => setSelectedDish(null)}
                aria-label="Close dish details"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-black/75 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap gap-1.5">
                {selectedDish.tags.map((tag) => (
                  <Badge key={tag} variant="glass">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Details Body */}
            <div className="overflow-y-auto p-6 sm:p-7">
              <div className="flex items-baseline justify-between gap-4">
                <h3
                  id="dish-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-medium text-ink"
                >
                  {selectedDish.name}
                </h3>
                <span className="shrink-0 text-lg font-semibold text-accent tabular-nums">
                  {formatPrice(selectedDish.price)}
                </span>
              </div>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-muted">
                {selectedDish.description}
              </p>

              {selectedDish.tastingNote && (
                <div className="mt-4 rounded-xl border border-hairline bg-surface-subtle/70 p-4">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-faint">
                    Chef&apos;s Tasting Note
                  </p>
                  <p className="mt-1 font-serif text-base italic text-ink">
                    &ldquo;{selectedDish.tastingNote}&rdquo;
                  </p>
                </div>
              )}

              {selectedDish.winePairing && (
                <div className="mt-4 flex items-start gap-3 text-sm">
                  <Wine className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <span className="text-xs uppercase tracking-[0.14em] text-ink-faint block">
                      Sommelier Pairing
                    </span>
                    <span className="text-ink font-medium">
                      {selectedDish.winePairing}
                    </span>
                  </div>
                </div>
              )}

              <div className="mt-5 flex items-start gap-2.5 border-t border-hairline pt-4 text-xs text-ink-muted">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint" />
                <div>
                  <span className="font-medium text-ink">Allergens: </span>
                  {selectedDish.allergens.length > 0
                    ? selectedDish.allergens.join(", ")
                    : "None of the top 9 major allergens"}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center">
                <Button
                  variant="outline"
                  onClick={() => setSelectedDish(null)}
                  className="w-full sm:w-auto"
                >
                  Close
                </Button>
                <Button
                  disabled={isSoldOut}
                  onClick={() => {
                    if (isSoldOut || !selectedDish) return;
                    addToCart(selectedDish);
                    setAddedDishId(selectedDish.id);
                    setTimeout(() => {
                      setAddedDishId(null);
                      setSelectedDish(null);
                      openCart();
                    }, 350);
                  }}
                  className="w-full sm:flex-1"
                >
                  {isSoldOut ? (
                    "Sold Out for Tonight"
                  ) : justAdded ? (
                    <>
                      <Check className="h-4 w-4" />
                      Added to Pre-Order
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      Add to Pre-Order · {formatPrice(selectedDish.price)}
                    </>
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
