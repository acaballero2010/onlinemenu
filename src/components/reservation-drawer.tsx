"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Armchair,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Users,
  X,
} from "lucide-react";
import { useApp } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { saveReservation } from "@/lib/firebase";
import {
  RESTAURANT_INFO,
  SEATING_OPTIONS,
  TIME_SLOTS,
  type SeatingOptionId,
} from "@/data/restaurant";
import { cn } from "@/lib/utils";

function buildUpcomingDates() {
  const days: Array<{
    iso: string;
    dayName: string;
    dayNum: string;
    month: string;
    isToday: boolean;
  }> = [];
  const base = new Date();
  for (let i = 0; i < 10; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    days.push({
      iso: d.toISOString().slice(0, 10),
      dayName:
        i === 0
          ? "Today"
          : d.toLocaleDateString("en-US", { weekday: "short" }),
      dayNum: String(d.getDate()),
      month: d.toLocaleDateString("en-US", { month: "short" }),
      isToday: i === 0,
    });
  }
  return days;
}

export function ReservationDrawer() {
  const { reservationOpen, reservationPrefill, closeReservation } = useApp();

  useEffect(() => {
    if (!reservationOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeReservation();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [reservationOpen, closeReservation]);

  const prefillKey = reservationOpen
    ? `${reservationPrefill?.guests ?? 2}-${reservationPrefill?.seating ?? "indoor"}-${reservationPrefill?.notes ?? ""}`
    : "closed";

  return (
    <AnimatePresence>
      {reservationOpen && (
        <ReservationDrawerContent
          key={prefillKey}
          initialGuests={reservationPrefill?.guests ?? 2}
          initialSeating={reservationPrefill?.seating ?? "indoor"}
          initialNotes={reservationPrefill?.notes ?? ""}
          closeReservation={closeReservation}
        />
      )}
    </AnimatePresence>
  );
}

function ReservationDrawerContent({
  initialGuests,
  initialSeating,
  initialNotes,
  closeReservation,
}: {
  initialGuests: number;
  initialSeating: SeatingOptionId;
  initialNotes: string;
  closeReservation: () => void;
}) {
  const dates = useMemo(() => buildUpcomingDates(), []);
  const [guests, setGuests] = useState(initialGuests);
  const [selectedDate, setSelectedDate] = useState(dates[0]?.iso ?? "");
  const [selectedTime, setSelectedTime] = useState("7:30 PM");
  const [seating, setSeating] = useState<SeatingOptionId>(initialSeating);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [notes, setNotes] = useState(initialNotes);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  const selectedDateMeta = useMemo(
    () => dates.find((d) => d.iso === selectedDate) ?? dates[0],
    [dates, selectedDate]
  );

  const selectedSeatingMeta = useMemo(
    () => SEATING_OPTIONS.find((s) => s.id === seating) ?? SEATING_OPTIONS[0],
    [seating]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    const randomCode = `LYB-${Math.floor(1000 + Math.random() * 9000)}`;
    try {
      await saveReservation({
        code: randomCode,
        guests,
        date: selectedDate,
        time: selectedTime,
        seating: selectedSeatingMeta.label,
        guestName: guestName.trim(),
        guestEmail: guestEmail.trim(),
        notes: notes.trim(),
      });
      setConfirmedCode(randomCode);
    } catch (err) {
      console.error("Failed to persist reservation to Firestore:", err);
      setSubmitError(
        "We could not confirm your table right now. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-drawer-title"
    >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeReservation}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Slide-over Panel (Desktop right / Mobile bottom sheet) */}
          <motion.div
            initial={{ x: "100%", opacity: 0.8 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.8 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-[92svh] sm:h-full w-full max-w-lg flex-col rounded-t-3xl sm:rounded-none sm:rounded-l-3xl border-l border-hairline bg-surface shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                  {RESTAURANT_INFO.name} · {RESTAURANT_INFO.neighborhood}
                </p>
                <h2
                  id="reservation-drawer-title"
                  className="font-serif text-2xl font-medium text-ink"
                >
                  Reserve a Table
                </h2>
              </div>
              <button
                type="button"
                onClick={closeReservation}
                aria-label="Close reservation drawer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface-elevated text-ink transition-colors hover:bg-surface-subtle cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <AnimatePresence mode="wait">
                {confirmedCode ? (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="flex flex-col items-center py-6 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0.6 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 20,
                      }}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600/15 text-emerald-600 dark:text-emerald-400"
                    >
                      <CheckCircle2 className="h-9 w-9" />
                    </motion.div>

                    <p className="mt-5 text-xs font-medium uppercase tracking-[0.2em] text-accent">
                      Reservation Confirmed
                    </p>
                    <h3 className="mt-2 font-serif text-3xl text-ink">
                      We look forward to hosting you
                      {guestName ? `, ${guestName.split(" ")[0]}` : ""}.
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted">
                      Confirmation reference{" "}
                      <span className="font-mono font-semibold text-ink">
                        {confirmedCode}
                      </span>
                    </p>

                    <div className="mt-8 w-full rounded-2xl border border-hairline bg-surface-elevated p-5 text-left space-y-3.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-ink-muted flex items-center gap-2">
                          <Users className="h-4 w-4 text-accent" /> Party
                        </span>
                        <span className="font-medium text-ink tabular-nums">
                          {guests} {guests === 1 ? "Guest" : "Guests"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-ink-muted flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-accent" /> Date
                        </span>
                        <span className="font-medium text-ink tabular-nums">
                          {selectedDateMeta.dayName}, {selectedDateMeta.month}{" "}
                          {selectedDateMeta.dayNum}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-ink-muted flex items-center gap-2">
                          <Clock className="h-4 w-4 text-accent" /> Time
                        </span>
                        <span className="font-medium text-ink tabular-nums">
                          {selectedTime}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-ink-muted flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-accent" /> Seating
                        </span>
                        <span className="font-medium text-ink">
                          {selectedSeatingMeta.label}
                        </span>
                      </div>
                      {notes.trim() && (
                        <div className="border-t border-hairline pt-3 text-xs text-ink-muted">
                          <span className="font-medium text-ink">Notes: </span>
                          {notes}
                        </div>
                      )}
                    </div>

                    <div className="mt-8 flex w-full flex-col gap-2.5">
                      <Button onClick={closeReservation} size="lg" className="w-full">
                        Done
                      </Button>
                      <button
                        type="button"
                        onClick={() => setConfirmedCode(null)}
                        className="py-2 text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
                      >
                        Modify reservation details
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    id="reservation-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    {/* 1. Guest Count */}
                    <div>
                      <label className="mb-2.5 flex items-center justify-between text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
                        <span className="flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-accent" />
                          Guest Count
                        </span>
                        <span className="tabular-nums text-ink">
                          {guests} {guests === 1 ? "Guest" : "Guests"}
                        </span>
                      </label>
                      <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
                          <button
                            key={count}
                            type="button"
                            onClick={() => setGuests(count)}
                            className={cn(
                              "flex h-11 items-center justify-center rounded-xl border text-sm font-medium tabular-nums transition-all cursor-pointer",
                              guests === count
                                ? "border-accent bg-accent text-accent-foreground shadow-sm"
                                : "border-hairline bg-surface-elevated text-ink hover:border-ink-faint"
                            )}
                          >
                            {count === 8 ? "8+" : count}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 2. Date Selector */}
                    <div>
                      <label className="mb-2.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
                        <Calendar className="h-3.5 w-3.5 text-accent" />
                        Select Date
                      </label>
                      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                        {dates.map((d) => {
                          const active = d.iso === selectedDate;
                          return (
                            <button
                              key={d.iso}
                              type="button"
                              onClick={() => setSelectedDate(d.iso)}
                              className={cn(
                                "flex min-w-[68px] shrink-0 flex-col items-center justify-center rounded-2xl border px-3 py-2.5 transition-all cursor-pointer",
                                active
                                  ? "border-accent bg-accent text-accent-foreground shadow-sm"
                                  : "border-hairline bg-surface-elevated text-ink hover:border-ink-faint"
                              )}
                            >
                              <span
                                className={cn(
                                  "text-[10px] uppercase tracking-wider",
                                  active
                                    ? "text-accent-foreground/80"
                                    : "text-ink-faint"
                                )}
                              >
                                {d.dayName}
                              </span>
                              <span className="mt-0.5 font-serif text-xl font-semibold tabular-nums">
                                {d.dayNum}
                              </span>
                              <span
                                className={cn(
                                  "text-[10px]",
                                  active
                                    ? "text-accent-foreground/80"
                                    : "text-ink-muted"
                                )}
                              >
                                {d.month}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 3. Time Slot Pills */}
                    <div>
                      <label className="mb-2.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
                        <Clock className="h-3.5 w-3.5 text-accent" />
                        Time Slot
                      </label>
                      <div className="space-y-3">
                        {(
                          [
                            ["Early Seating", TIME_SLOTS.early],
                            ["Prime Dinner", TIME_SLOTS.prime],
                            ["Late Hearth", TIME_SLOTS.late],
                          ] as const
                        ).map(([label, slots]) => (
                          <div key={label}>
                            <p className="mb-1.5 text-[11px] text-ink-faint">
                              {label}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {slots.map((slot) => {
                                const active = slot === selectedTime;
                                return (
                                  <button
                                    key={slot}
                                    type="button"
                                    onClick={() => setSelectedTime(slot)}
                                    className={cn(
                                      "min-h-[40px] rounded-full border px-4 text-xs font-medium tabular-nums transition-all cursor-pointer",
                                      active
                                        ? "border-accent bg-accent text-accent-foreground shadow-sm"
                                        : "border-hairline bg-surface-elevated text-ink hover:border-ink-faint"
                                    )}
                                  >
                                    {slot}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 4. Seating Preference */}
                    <div>
                      <label className="mb-2.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
                        <Armchair className="h-3.5 w-3.5 text-accent" />
                        Seating Preference
                      </label>
                      <div className="grid grid-cols-1 gap-2">
                        {SEATING_OPTIONS.map((opt) => {
                          const active = seating === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setSeating(opt.id)}
                              className={cn(
                                "flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all cursor-pointer",
                                active
                                  ? "border-accent bg-accent-soft"
                                  : "border-hairline bg-surface-elevated hover:border-ink-faint"
                              )}
                            >
                              <div>
                                <p className="text-sm font-medium text-ink">
                                  {opt.label}
                                </p>
                                <p className="text-xs text-ink-muted">
                                  {opt.note}
                                </p>
                              </div>
                              <span
                                className={cn(
                                  "h-4 w-4 shrink-0 rounded-full border-2 transition-colors",
                                  active
                                    ? "border-accent bg-accent"
                                    : "border-hairline"
                                )}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 5. Guest Contact & Special Notes */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="res-name"
                          className="mb-1.5 block text-xs font-medium text-ink-muted"
                        >
                          Full Name
                        </label>
                        <input
                          id="res-name"
                          type="text"
                          required
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="Sofia Reyes"
                          className="h-11 w-full rounded-xl border border-hairline bg-surface-elevated px-3.5 text-sm text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="res-email"
                          className="mb-1.5 block text-xs font-medium text-ink-muted"
                        >
                          Email Address
                        </label>
                        <input
                          id="res-email"
                          type="email"
                          required
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          placeholder="sofia@example.ph"
                          className="h-11 w-full rounded-xl border border-hairline bg-surface-elevated px-3.5 text-sm text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="res-notes"
                        className="mb-1.5 block text-xs font-medium text-ink-muted"
                      >
                        Dietary Notes or Occasion (Optional)
                      </label>
                      <textarea
                        id="res-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Anniversary, nut allergy, or cellar request..."
                        className="w-full rounded-xl border border-hairline bg-surface-elevated px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                      />
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Sticky Submit Footer */}
            {!confirmedCode && (
              <div className="border-t border-hairline bg-surface-elevated/85 px-6 py-4 backdrop-blur-md">
                <div className="mb-3 flex items-center justify-between text-xs text-ink-muted tabular-nums">
                  <span>
                    {guests} {guests === 1 ? "Guest" : "Guests"} ·{" "}
                    {selectedDateMeta.month} {selectedDateMeta.dayNum} ·{" "}
                    {selectedTime}
                  </span>
                  <span className="font-medium text-ink">
                    {selectedSeatingMeta.label}
                  </span>
                </div>
                {submitError && (
                  <p className="mb-3 rounded-xl bg-red-500/10 px-3 py-2 text-xs text-red-600 dark:text-red-300">
                    {submitError}
                  </p>
                )}
                <Button
                  type="submit"
                  form="reservation-form"
                  size="lg"
                  disabled={submitting}
                  className="w-full"
                >
                  {submitting ? "Confirming..." : "Confirm Reservation"}
                </Button>
                <p className="mt-2.5 text-center text-[10px] text-ink-faint">
                  Booking data is protected under the PH Data Privacy Act (RA
                  10173).
                </p>
              </div>
            )}
          </motion.div>
        </div>
  );
}
