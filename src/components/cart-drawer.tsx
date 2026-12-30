"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  CreditCard,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  User,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { RESTAURANT_INFO } from "@/data/restaurant";
import {
  savePreorder,
  validatePromoCode,
  type PromoCodeDoc,
} from "@/lib/firebase";
import { cn, formatPrice } from "@/lib/utils";

const PICKUP_TIMES = [
  "ASAP (25–30 min)",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
];

const PAYMENT_METHODS = [
  "GCash",
  "Maya",
  "Card on Pickup",
  "Cash at Counter",
];

export function CartDrawer() {
  const pathname = usePathname();
  const isFridays = pathname?.startsWith("/fridays");
  const pickupLocation = isFridays
    ? "TGI Fridays™ Philippines (Selected Branch)"
    : RESTAURANT_INFO.addressLine1;
  const headerSubtitle = isFridays
    ? "TGI Fridays™ PH · Pickup Order"
    : `Hearth Pickup · ${RESTAURANT_INFO.neighborhood}`;

  const {
    cartOpen,
    closeCart,
    cartItems,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartSubtotal,
  } = useApp();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [pickupTime, setPickupTime] = useState(PICKUP_TIMES[0]);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<PromoCodeDoc | null>(null);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);
  const [checkingPromo, setCheckingPromo] = useState(false);
  const [orderSummary, setOrderSummary] = useState<{
    code: string;
    pickupTime: string;
    paymentMethod: string;
    total: number;
  } | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleCloseCart = () => {
    setOrderSummary(null);
    setOrderError(null);
    closeCart();
  };

  useEffect(() => {
    if (!cartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOrderSummary(null);
        setOrderError(null);
        closeCart();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cartOpen, closeCart]);

  const discount = appliedPromo
    ? appliedPromo.type === "percent"
      ? Math.round((cartSubtotal * appliedPromo.value) / 100)
      : Math.min(appliedPromo.value, cartSubtotal)
    : 0;
  const discountedSubtotal = Math.max(0, cartSubtotal - discount);
  const serviceCharge = Math.round(discountedSubtotal * 0.1);
  const total = discountedSubtotal + serviceCharge;

  const handleApplyPromo = async () => {
    if (!promoInput.trim() || checkingPromo) return;
    setCheckingPromo(true);
    setPromoMessage(null);
    try {
      const promo = await validatePromoCode(promoInput);
      if (!promo) {
        setAppliedPromo(null);
        setPromoMessage("Invalid or expired promo code.");
      } else if (cartSubtotal < promo.minSpend) {
        setAppliedPromo(null);
        setPromoMessage(
          `Minimum spend of ${formatPrice(promo.minSpend)} required for ${promo.code}.`
        );
      } else {
        setAppliedPromo(promo);
        setPromoMessage(`Applied ${promo.code}: ${promo.description}`);
      }
    } catch {
      setPromoMessage("Could not verify promo code right now.");
    } finally {
      setCheckingPromo(false);
    }
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || cartItems.length === 0) return;
    setSubmitting(true);
    setOrderError(null);
    const code = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    try {
      await savePreorder({
        orderCode: code,
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        pickupTime,
        paymentMethod,
        ...(appliedPromo ? { promoCode: appliedPromo.code, discount } : {}),
        items: cartItems.map(({ item, quantity }) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity,
        })),
        subtotal: cartSubtotal,
        serviceCharge,
        total,
      });
      clearCart();
      setAppliedPromo(null);
      setPromoInput("");
      setPromoMessage(null);
      setOrderSummary({
        code,
        pickupTime,
        paymentMethod,
        total,
      });
    } catch (err) {
      console.error("Failed to persist pre-order to Firestore:", err);
      setOrderError(
        "We could not send your order right now. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: "100%", opacity: 0.8 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.8 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-[92svh] sm:h-full w-full max-w-md flex-col rounded-t-3xl sm:rounded-none sm:rounded-l-3xl border-l border-hairline bg-surface shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                  {headerSubtitle}
                </p>
                <h2
                  id="cart-drawer-title"
                  className="font-serif text-2xl font-medium text-ink"
                >
                  Your Pre-Order
                </h2>
              </div>
              <button
                type="button"
                onClick={handleCloseCart}
                aria-label="Close pre-order bag"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface-elevated text-ink transition-colors hover:bg-surface-subtle cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {orderSummary ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center py-8 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600/15 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="mt-5 font-serif text-3xl text-ink">
                    Order Sent to the Hearth
                  </h3>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-accent font-mono font-semibold">
                    Ref: {orderSummary.code}
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-ink-muted">
                    Pickup at {pickupLocation} ·{" "}
                    <span className="font-medium text-ink">
                      {orderSummary.pickupTime}
                    </span>
                  </p>

                  <div className="mt-6 w-full rounded-2xl border border-hairline bg-surface-elevated p-4 text-left text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Payment Method</span>
                      <span className="font-medium text-ink">
                        {orderSummary.paymentMethod}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ink-muted">Total Due</span>
                      <span className="font-semibold text-ink tabular-nums">
                        {formatPrice(orderSummary.total)}
                      </span>
                    </div>
                  </div>

                  <Button
                    onClick={handleCloseCart}
                    size="lg"
                    className="mt-7 w-full"
                  >
                    Return to Menu
                  </Button>
                </motion.div>
              ) : cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface-subtle text-ink-faint">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-serif text-xl text-ink">
                    Your bag is currently empty
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm text-ink-muted">
                    Select any signature dish or menu plate to pre-order for
                    evening pickup.
                  </p>
                  <Button
                    variant="outline"
                    onClick={closeCart}
                    className="mt-6"
                  >
                    Browse Seasonal Menu
                  </Button>
                </div>
              ) : (
                <form
                  id="preorder-checkout-form"
                  onSubmit={handleCheckout}
                  className="space-y-6"
                >
                  {/* Cart Items */}
                  <ul className="divide-y divide-hairline">
                    {cartItems.map(({ item, quantity }) => (
                      <li key={item.id} className="flex gap-4 py-4 first:pt-0">
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-hairline bg-surface-subtle">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-serif text-base font-medium text-ink truncate">
                              {item.name}
                            </h4>
                            <span className="shrink-0 text-sm font-medium text-ink tabular-nums">
                              {formatPrice(item.price * quantity)}
                            </span>
                          </div>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-hairline bg-surface-elevated">
                              <button
                                type="button"
                                aria-label={`Decrease quantity of ${item.name}`}
                                onClick={() => updateQuantity(item.id, -1)}
                                className="flex h-8 w-8 items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-6 text-center text-xs font-medium tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase quantity of ${item.name}`}
                                onClick={() => updateQuantity(item.id, 1)}
                                className="flex h-8 w-8 items-center justify-center text-ink-muted hover:text-ink cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <button
                              type="button"
                              aria-label={`Remove ${item.name}`}
                              onClick={() => removeFromCart(item.id)}
                              className="p-1.5 text-ink-faint hover:text-red-500 transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Guest Details */}
                  <div className="space-y-3 border-t border-hairline pt-5">
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-faint">
                      Pickup Details
                    </p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="order-name"
                          className="mb-1 flex items-center gap-1.5 text-xs text-ink-muted"
                        >
                          <User className="h-3.5 w-3.5 text-accent" />
                          Full Name
                        </label>
                        <input
                          id="order-name"
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Marco Santos"
                          className="h-10 w-full rounded-xl border border-hairline bg-surface-elevated px-3 text-sm text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="order-phone"
                          className="mb-1 flex items-center gap-1.5 text-xs text-ink-muted"
                        >
                          <Phone className="h-3.5 w-3.5 text-accent" />
                          PH Mobile No.
                        </label>
                        <input
                          id="order-phone"
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="0917 842 5190"
                          className="h-10 w-full rounded-xl border border-hairline bg-surface-elevated px-3 text-sm text-ink tabular-nums placeholder:text-ink-faint focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                        />
                      </div>
                    </div>

                    {/* Pickup Time Pills */}
                    <div>
                      <p className="mb-1.5 flex items-center gap-1.5 text-xs text-ink-muted">
                        <Clock className="h-3.5 w-3.5 text-accent" />
                        Pickup Time
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {PICKUP_TIMES.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setPickupTime(slot)}
                            className={cn(
                              "rounded-full border px-3 py-1.5 text-xs font-medium tabular-nums transition-all cursor-pointer",
                              pickupTime === slot
                                ? "border-accent bg-accent text-accent-foreground"
                                : "border-hairline bg-surface-elevated text-ink hover:border-ink-faint"
                            )}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Payment Method */}
                    <div>
                      <p className="mb-1.5 flex items-center gap-1.5 text-xs text-ink-muted">
                        <CreditCard className="h-3.5 w-3.5 text-accent" />
                        Payment Preference
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {PAYMENT_METHODS.map((method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPaymentMethod(method)}
                            className={cn(
                              "rounded-xl border px-3 py-2 text-xs font-medium transition-all cursor-pointer",
                              paymentMethod === method
                                ? "border-accent bg-accent-soft text-accent"
                                : "border-hairline bg-surface-elevated text-ink-muted hover:text-ink"
                            )}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>
                    {/* Promo Code Input */}
                    <div>
                      <p className="mb-1.5 flex items-center gap-1.5 text-xs text-ink-muted">
                        <Tag className="h-3.5 w-3.5 text-accent" />
                        Promo Code (Optional)
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) =>
                            setPromoInput(e.target.value.toUpperCase())
                          }
                          placeholder="e.g. SALCEDO15"
                          className="h-10 flex-1 rounded-xl border border-hairline bg-surface-elevated px-3 font-mono text-xs uppercase text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none"
                        />
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          disabled={checkingPromo}
                          onClick={handleApplyPromo}
                          className="h-10 px-4"
                        >
                          {checkingPromo ? "..." : "Apply"}
                        </Button>
                      </div>
                      {promoMessage && (
                        <p
                          className={cn(
                            "mt-1.5 text-[11px]",
                            appliedPromo
                              ? "text-emerald-700 dark:text-emerald-300"
                              : "text-red-600 dark:text-red-300"
                          )}
                        >
                          {promoMessage}
                        </p>
                      )}
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Checkout Footer */}
            {!orderSummary && cartItems.length > 0 && (
              <div className="border-t border-hairline bg-surface-elevated/90 px-6 py-4 space-y-3">
                <div className="space-y-1 text-xs sm:text-sm">
                  <div className="flex justify-between text-ink-muted">
                    <span>Subtotal (VAT-Inclusive)</span>
                    <span className="tabular-nums">
                      {formatPrice(cartSubtotal)}
                    </span>
                  </div>
                  {discount > 0 && appliedPromo && (
                    <div className="flex justify-between text-emerald-700 dark:text-emerald-300">
                      <span>Promo ({appliedPromo.code})</span>
                      <span className="tabular-nums">
                        −{formatPrice(discount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-ink-muted">
                    <span>Service Charge (10%)</span>
                    <span className="tabular-nums">
                      {formatPrice(serviceCharge)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-hairline pt-2 font-medium text-ink">
                    <span>Total ({paymentMethod})</span>
                    <span className="tabular-nums">{formatPrice(total)}</span>
                  </div>
                </div>
                {orderError && (
                  <p className="rounded-xl bg-red-500/10 px-3 py-2 text-xs text-red-600 dark:text-red-300">
                    {orderError}
                  </p>
                )}
                <Button
                  type="submit"
                  form="preorder-checkout-form"
                  size="lg"
                  disabled={submitting}
                  className="w-full"
                >
                  {submitting
                    ? "Sending to Hearth..."
                    : `Place Pickup Pre-Order · ${formatPrice(total)}`}
                </Button>
                <p className="text-center text-[10px] text-ink-faint">
                  Your details are used solely for order fulfillment in
                  accordance with the PH Data Privacy Act (RA 10173).
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
