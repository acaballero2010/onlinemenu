"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Calendar,
  CheckCircle2,
  Gift,
  UtensilsCrossed,
  Wine,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { saveGiftVoucher } from "@/lib/firebase";
import { cn, formatPrice } from "@/lib/utils";

const PRESS_ITEMS = [
  { publication: "Tatler Dining PH", accolade: "Top 20 Best Restaurants" },
  { publication: "Asia's 50 Best", accolade: "Discovery Selection" },
  { publication: "Spot.ph", accolade: "Best Modern Filipino Hearth" },
  { publication: "Esquire Philippines", accolade: "Chef to Watch · Mikaela Santos" },
];

const TASTING_COURSES = [
  "GenSan Yellowfin & Pomelo Kinilaw · Smoked Tuba",
  "48-Hour Wood-Oven Pandesal · Bohol Asin Tibuok Butter",
  "Ember-Charred Talong & Black Garlic Cashew Bagoong",
  "Inasal-Glazed Palawan Lapu-Lapu · Sinigang Beurre Blanc",
  "45-Day Dry-Aged Bistek Ribeye · Cordillera Tinawon Rice",
  "Mindoro Calamansi & Pandan Intermezzo",
  "Burnt Bibingka Basque Cheesecake · Davao Tablea Petit Four",
];

const GIFT_TIERS = [
  { amount: 2500, label: "Dinner for One + Cocktails" },
  { amount: 5000, label: "Evening for Two" },
  { amount: 7600, label: "7-Course Tasting for Two" },
  { amount: 10000, label: "Cellar & Hearth Feast" },
];

export function TastingAndGifts() {
  const { openReservation } = useApp();
  const [giftModalOpen, setGiftModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState(GIFT_TIERS[1]);
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [voucherError, setVoucherError] = useState<string | null>(null);
  const [issuedVoucher, setIssuedVoucher] = useState<{
    code: string;
    amount: number;
    recipientName: string;
  } | null>(null);

  const handleIssueVoucher = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setVoucherError(null);
    const code = `GIFT-${Math.floor(10000 + Math.random() * 90000)}`;
    try {
      await saveGiftVoucher({
        voucherCode: code,
        amount: selectedTier.amount,
        label: selectedTier.label,
        recipientName: recipientName.trim(),
        recipientEmail: recipientEmail.trim(),
        senderName: senderName.trim(),
        message: message.trim(),
      });
      setIssuedVoucher({
        code,
        amount: selectedTier.amount,
        recipientName: recipientName.trim(),
      });
    } catch (err) {
      console.error("Failed to save gift voucher:", err);
      setVoucherError(
        "Could not issue your voucher right now. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="experiences" className="relative scroll-mt-16">
      {/* Press & Recognition Strip */}
      <div className="border-y border-hairline bg-surface-elevated/70 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {PRESS_ITEMS.map((item) => (
              <div
                key={item.publication}
                className="flex flex-col items-center text-center md:items-start md:text-left"
              >
                <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
                  <Award className="h-3 w-3" />
                  {item.publication}
                </span>
                <p className="mt-1 font-serif text-base sm:text-lg text-ink">
                  {item.accolade}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tasting Menu & Digital E-Gift Vouchers Grid */}
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: 7-Course Chef's Tasting Menu */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-hairline bg-surface-elevated p-7 sm:p-10"
          >
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-accent">
                <UtensilsCrossed className="h-3.5 w-3.5" />
                Chef&apos;s Tasting Experience
              </p>
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-display-lg font-normal text-ink">
                  7-Course <span className="italic text-ink-muted">Archipelago</span> Menu
                </h2>
                <span className="font-sans text-lg font-semibold text-accent tabular-nums">
                  {formatPrice(3800)}{" "}
                  <span className="text-xs font-normal text-ink-muted">
                    / guest
                  </span>
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                A curated progression across Luzon, Visayas, and Mindanao
                harvests, served for the entire table at the Main Dining Room or
                Chef&apos;s Counter.
              </p>

              <ol className="mt-6 space-y-2.5 border-y border-hairline py-5">
                {TASTING_COURSES.map((course, idx) => (
                  <li
                    key={course}
                    className="flex items-baseline gap-3 text-xs sm:text-sm text-ink"
                  >
                    <span className="font-serif italic text-accent tabular-nums w-5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{course}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-4 flex items-center gap-2.5 text-xs text-ink-muted">
                <Wine className="h-4 w-4 shrink-0 text-accent" />
                <span>
                  Optional <strong className="text-ink">Lambanog &amp; Natural Wine Pairing</strong>{" "}
                  available at{" "}
                  <span className="font-medium text-ink tabular-nums">
                    +{formatPrice(1800)}
                  </span>{" "}
                  per guest.
                </span>
              </div>
            </div>

            <div className="mt-8">
              <Button
                size="lg"
                onClick={() =>
                  openReservation({
                    guests: 2,
                    seating: "bar",
                    notes:
                      "Booking the 7-Course Archipelago Tasting Menu (₱3,800/guest).",
                  })
                }
                className="w-full sm:w-auto"
              >
                <Calendar className="h-4 w-4" />
                Reserve Tasting Menu
              </Button>
            </div>
          </motion.div>

          {/* Right: Digital E-Gift Vouchers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-hairline bg-surface-subtle/70 p-7 sm:p-10"
          >
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-accent">
                <Gift className="h-3.5 w-3.5" />
                Digital E-Vouchers
              </p>
              <h2 className="mt-3 text-display-lg font-normal text-ink">
                Gift an evening{" "}
                <span className="italic text-ink-muted">by the fire</span>.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Ideal for birthdays, anniversaries, and client appreciation in
                Manila. Valid for dine-in, tasting menus, and cellar bottles
                with no expiration.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                {GIFT_TIERS.map((tier) => {
                  const active = selectedTier.amount === tier.amount;
                  return (
                    <button
                      key={tier.amount}
                      type="button"
                      onClick={() => setSelectedTier(tier)}
                      className={cn(
                        "rounded-2xl border p-3.5 text-left transition-all cursor-pointer",
                        active
                          ? "border-accent bg-accent-soft"
                          : "border-hairline bg-surface-elevated hover:border-ink-faint"
                      )}
                    >
                      <p className="font-serif text-xl font-semibold text-ink tabular-nums">
                        {formatPrice(tier.amount)}
                      </p>
                      <p className="mt-0.5 text-[11px] text-ink-muted leading-snug">
                        {tier.label}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => {
                  setIssuedVoucher(null);
                  setGiftModalOpen(true);
                }}
                className="w-full"
              >
                <Gift className="h-4 w-4 text-accent" />
                Personalize {formatPrice(selectedTier.amount)} E-Voucher
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* E-Gift Voucher Modal */}
      <AnimatePresence>
        {giftModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gift-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setGiftModalOpen(false)}
              className="fixed inset-0 bg-black/65 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              className="relative z-10 w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-hairline bg-surface p-6 sm:p-8 shadow-2xl max-h-[90svh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                    LIYAB Digital E-Voucher
                  </p>
                  <h3
                    id="gift-modal-title"
                    className="font-serif text-2xl sm:text-3xl text-ink"
                  >
                    {formatPrice(selectedTier.amount)} · {selectedTier.label}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setGiftModalOpen(false)}
                  aria-label="Close gift voucher modal"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-surface-elevated text-ink cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {issuedVoucher ? (
                <div className="mt-6 flex flex-col items-center py-4 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600/15 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="mt-4 font-serif text-2xl text-ink">
                    E-Voucher Reserved
                  </h4>
                  <p className="mt-1 text-sm text-ink-muted">
                    Prepared for{" "}
                    <strong className="text-ink">
                      {issuedVoucher.recipientName}
                    </strong>{" "}
                    ({formatPrice(issuedVoucher.amount)})
                  </p>
                  <div className="mt-5 w-full rounded-2xl border border-dashed border-accent bg-accent-soft px-5 py-4">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-accent">
                      Voucher Code
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold tracking-widest text-ink">
                      {issuedVoucher.code}
                    </p>
                  </div>
                  <p className="mt-4 text-xs text-ink-muted">
                    Present this code at LIYAB Salcedo Village or settle via
                    GCash / bank transfer with our concierge.
                  </p>
                  <Button
                    onClick={() => setGiftModalOpen(false)}
                    size="lg"
                    className="mt-6 w-full"
                  >
                    Done
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleIssueVoucher} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="gift-recipient"
                        className="mb-1 block text-xs text-ink-muted"
                      >
                        Recipient Name
                      </label>
                      <input
                        id="gift-recipient"
                        type="text"
                        required
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        placeholder="Camille Mendoza"
                        className="h-11 w-full rounded-xl border border-hairline bg-surface-elevated px-3.5 text-sm text-ink focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="gift-recipient-email"
                        className="mb-1 block text-xs text-ink-muted"
                      >
                        Recipient Email
                      </label>
                      <input
                        id="gift-recipient-email"
                        type="email"
                        required
                        value={recipientEmail}
                        onChange={(e) => setRecipientEmail(e.target.value)}
                        placeholder="camille@example.ph"
                        className="h-11 w-full rounded-xl border border-hairline bg-surface-elevated px-3.5 text-sm text-ink focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="gift-sender"
                      className="mb-1 block text-xs text-ink-muted"
                    >
                      From (Your Name)
                    </label>
                    <input
                      id="gift-sender"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Paolo Cruz"
                      className="h-11 w-full rounded-xl border border-hairline bg-surface-elevated px-3.5 text-sm text-ink focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="gift-message"
                      className="mb-1 block text-xs text-ink-muted"
                    >
                      Personal Dedication (Optional)
                    </label>
                    <textarea
                      id="gift-message"
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Happy Anniversary! Enjoy dinner by the hearth."
                      className="w-full rounded-xl border border-hairline bg-surface-elevated px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                    />
                  </div>

                  {voucherError && (
                    <p className="rounded-xl bg-red-500/10 px-3.5 py-2.5 text-xs text-red-600 dark:text-red-300">
                      {voucherError}
                    </p>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={submitting}
                    className="w-full"
                  >
                    {submitting
                      ? "Generating Voucher..."
                      : `Generate ${formatPrice(selectedTier.amount)} E-Voucher`}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
