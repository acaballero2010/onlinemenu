"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import {
  ArrowLeft,
  Calendar,
  ChefHat,
  Gift,
  Lock,
  LogOut,
  Phone,
  ShoppingBag,
  Users,
} from "lucide-react";
import {
  auth,
  db,
  googleProvider,
  setSoldOutDishes,
  updatePreorderStatus,
  updateReservationStatus,
  type PreorderStatus,
  type ReservationStatus,
} from "@/lib/firebase";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/restaurant";
import { Button } from "@/components/ui/button";
import { useApp } from "@/components/providers";
import { isStaffEmail } from "@/lib/staff";
import { cn, formatPrice } from "@/lib/utils";

interface ReservationDoc {
  id: string;
  code: string;
  guests: number;
  date: string;
  time: string;
  seating: string;
  guestName: string;
  guestEmail: string;
  notes?: string;
  status: ReservationStatus;
}

interface PreorderDoc {
  id: string;
  orderCode: string;
  customerName?: string;
  customerPhone?: string;
  pickupTime?: string;
  paymentMethod?: string;
  items: Array<{ id: string; name: string; price: number; quantity: number }>;
  total: number;
  status: PreorderStatus;
}

interface VoucherDoc {
  id: string;
  voucherCode: string;
  amount: number;
  label?: string;
  recipientName: string;
  recipientEmail?: string;
  senderName: string;
  message?: string;
  status: string;
}

type AdminTab = "reservations" | "preorders" | "menu" | "vouchers";

const RES_STATUSES: ReservationStatus[] = [
  "confirmed",
  "seated",
  "completed",
  "no-show",
];
const ORDER_STATUSES: PreorderStatus[] = [
  "received",
  "preparing",
  "ready",
  "picked-up",
];

export default function AdminPage() {
  const { soldOutIds } = useApp();
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const authorized = isStaffEmail(user?.email);

  const [tab, setTab] = useState<AdminTab>("reservations");
  const [reservations, setReservations] = useState<ReservationDoc[]>([]);
  const [preorders, setPreorders] = useState<PreorderDoc[]>([]);
  const [vouchers, setVouchers] = useState<VoucherDoc[]>([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!user || !authorized) return;
    const unsubRes = onSnapshot(
      query(collection(db, "reservations"), orderBy("createdAt", "desc")),
      (snap) => {
        setReservations(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ReservationDoc, "id">) }))
        );
      }
    );
    const unsubOrd = onSnapshot(
      query(collection(db, "preorders"), orderBy("createdAt", "desc")),
      (snap) => {
        setPreorders(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<PreorderDoc, "id">) }))
        );
      }
    );
    const unsubGift = onSnapshot(
      query(collection(db, "gift_vouchers"), orderBy("createdAt", "desc")),
      (snap) => {
        setVouchers(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<VoucherDoc, "id">) }))
        );
      }
    );
    return () => {
      unsubRes();
      unsubOrd();
      unsubGift();
    };
  }, [user, authorized]);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : "Authentication failed."
      );
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : "Google sign-in failed."
      );
    }
  };

  const toggleDishSoldOut = async (dishId: string) => {
    const next = soldOutIds.includes(dishId)
      ? soldOutIds.filter((id) => id !== dishId)
      : [...soldOutIds, dishId];
    await setSoldOutDishes(next);
  };

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface text-sm text-ink-muted">
        Loading Host &amp; Kitchen Portal...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-hairline bg-surface-elevated p-8 shadow-xl">
          <div className="mb-6 flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to LIYAB
            </Link>
            <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-accent">
              <Lock className="h-3 w-3" />
              Staff Access
            </span>
          </div>

          <h1 className="font-serif text-3xl text-ink">
            Host &amp; Kitchen Portal
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Sign in with Firebase Auth to manage live reservations, kitchen
            pre-orders, and 86&apos;d menu items.
          </p>

          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={handleGoogleSignIn}
            className="mt-6 w-full"
          >
            Continue with Google
          </Button>

          <div className="my-5 flex items-center gap-3 text-xs text-ink-faint">
            <span className="h-px flex-1 bg-hairline" />
            <span>or email</span>
            <span className="h-px flex-1 bg-hairline" />
          </div>

          <form onSubmit={handleEmailAuth} className="space-y-3.5">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1 block text-xs text-ink-muted"
              >
                Staff Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="host@liyabmanila.ph"
                className="h-11 w-full rounded-xl border border-hairline bg-surface px-3.5 text-sm text-ink focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="admin-password"
                className="mb-1 block text-xs text-ink-muted"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-11 w-full rounded-xl border border-hairline bg-surface px-3.5 text-sm text-ink focus:border-accent focus:outline-none"
              />
            </div>

            {authError && (
              <p className="rounded-xl bg-red-500/10 px-3 py-2 text-xs text-red-600 dark:text-red-300">
                {authError}
              </p>
            )}

            <Button type="submit" size="lg" className="w-full">
              Sign In
            </Button>
          </form>
        </div>
      </div>
    );
  }

  if (!authorized) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-hairline bg-surface-elevated p-8 text-center shadow-xl">
          <Lock className="mx-auto h-8 w-8 text-accent" />
          <h1 className="mt-4 font-serif text-3xl text-ink">
            Staff Access Only
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Signed in as <strong className="text-ink">{user.email}</strong>,
            which is not on the LIYAB staff allowlist.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Button onClick={() => signOut(auth)} size="lg" className="w-full">
              Sign Out &amp; Switch Account
            </Button>
            <Link
              href="/"
              className="py-2 text-xs text-ink-muted hover:text-ink"
            >
              Return to LIYAB Manila
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-surface/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="font-serif text-2xl font-semibold tracking-[0.14em] text-ink"
            >
              LIYAB
            </Link>
            <nav className="flex items-center gap-1 rounded-full border border-hairline bg-surface-elevated p-1">
              <Link
                href="/admin"
                className="rounded-full bg-accent px-3.5 py-1.5 text-xs font-medium text-accent-foreground"
              >
                Host &amp; Kitchen
              </Link>
              <Link
                href="/admin/crm"
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors"
              >
                CRM &amp; Marketing
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs text-ink-muted">
              {user.email}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => signOut(auth)}
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Live KPI Summary */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-hairline bg-surface-elevated p-5">
            <Calendar className="h-4 w-4 text-accent" />
            <p className="mt-3 font-serif text-3xl text-ink tabular-nums">
              {reservations.length}
            </p>
            <p className="text-xs text-ink-muted">Total Reservations</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface-elevated p-5">
            <ShoppingBag className="h-4 w-4 text-accent" />
            <p className="mt-3 font-serif text-3xl text-ink tabular-nums">
              {preorders.length}
            </p>
            <p className="text-xs text-ink-muted">Pickup Pre-Orders</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface-elevated p-5">
            <ChefHat className="h-4 w-4 text-accent" />
            <p className="mt-3 font-serif text-3xl text-ink tabular-nums">
              {soldOutIds.length}
            </p>
            <p className="text-xs text-ink-muted">86&apos;d / Sold-Out Dishes</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface-elevated p-5">
            <Gift className="h-4 w-4 text-accent" />
            <p className="mt-3 font-serif text-3xl text-ink tabular-nums">
              {vouchers.length}
            </p>
            <p className="text-xs text-ink-muted">Issued E-Vouchers</p>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-hairline pb-4">
          {(
            [
              ["reservations", `Reservations (${reservations.length})`],
              ["preorders", `Kitchen Pre-Orders (${preorders.length})`],
              ["menu", `86'd / Sold-Out Menu (${soldOutIds.length})`],
              ["vouchers", `E-Gift Vouchers (${vouchers.length})`],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer",
                tab === id
                  ? "bg-accent text-accent-foreground"
                  : "border border-hairline bg-surface-elevated text-ink-muted hover:text-ink"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tab 1: Reservations */}
        {tab === "reservations" && (
          <div className="mt-6 space-y-3">
            {reservations.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-hairline p-10 text-center text-sm text-ink-muted">
                No reservations yet. Submit one on the main site to see it
                appear here in real time.
              </p>
            ) : (
              reservations.map((r) => (
                <div
                  key={r.id}
                  className="flex flex-col gap-4 rounded-2xl border border-hairline bg-surface-elevated p-5 md:flex-row md:items-center md:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-accent">
                        {r.code}
                      </span>
                      <h3 className="font-serif text-xl text-ink">
                        {r.guestName}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full bg-surface-subtle px-2.5 py-0.5 text-xs text-ink-muted tabular-nums">
                        <Users className="h-3 w-3" /> {r.guests}
                      </span>
                    </div>
                    <p className="text-xs text-ink-muted tabular-nums">
                      {r.date} at {r.time} · {r.seating} · {r.guestEmail}
                    </p>
                    {r.notes && (
                      <p className="text-xs italic text-ink-faint">
                        Note: {r.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {RES_STATUSES.map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => updateReservationStatus(r.id, status)}
                        className={cn(
                          "rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition-colors cursor-pointer",
                          r.status === status
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-hairline bg-surface text-ink-muted hover:text-ink"
                        )}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Pre-Orders */}
        {tab === "preorders" && (
          <div className="mt-6 space-y-3">
            {preorders.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-hairline p-10 text-center text-sm text-ink-muted">
                No pickup pre-orders yet.
              </p>
            ) : (
              preorders.map((o) => (
                <div
                  key={o.id}
                  className="flex flex-col gap-4 rounded-2xl border border-hairline bg-surface-elevated p-5 md:flex-row md:items-center md:justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-accent">
                        {o.orderCode}
                      </span>
                      <h3 className="font-serif text-xl text-ink">
                        {o.customerName || "Guest"}
                      </h3>
                      <span className="text-sm font-semibold text-ink tabular-nums">
                        {formatPrice(o.total)}
                      </span>
                    </div>
                    <p className="flex flex-wrap items-center gap-2 text-xs text-ink-muted tabular-nums">
                      {o.customerPhone && (
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3 w-3" /> {o.customerPhone}
                        </span>
                      )}
                      {o.pickupTime && <span>· Pickup: {o.pickupTime}</span>}
                      {o.paymentMethod && <span>· {o.paymentMethod}</span>}
                    </p>
                    <p className="text-xs text-ink">
                      {o.items
                        .map((i) => `${i.quantity}× ${i.name}`)
                        .join(" · ")}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {ORDER_STATUSES.map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => updatePreorderStatus(o.id, status)}
                        className={cn(
                          "rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition-colors cursor-pointer",
                          o.status === status
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-hairline bg-surface text-ink-muted hover:text-ink"
                        )}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: 86'd / Sold-Out Menu */}
        {tab === "menu" && (
          <div className="mt-6 space-y-8">
            {MENU_CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <h3 className="mb-3 font-serif text-xl text-ink">
                  {cat.label}
                </h3>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {MENU_ITEMS.filter((i) => i.category === cat.id).map(
                    (dish) => {
                      const isOut = soldOutIds.includes(dish.id);
                      return (
                        <button
                          key={dish.id}
                          type="button"
                          onClick={() => toggleDishSoldOut(dish.id)}
                          className={cn(
                            "flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer",
                            isOut
                              ? "border-red-500/40 bg-red-500/8"
                              : "border-hairline bg-surface-elevated hover:border-ink-faint"
                          )}
                        >
                          <div className="min-w-0">
                            <p
                              className={cn(
                                "text-sm font-medium truncate",
                                isOut
                                  ? "text-ink-muted line-through"
                                  : "text-ink"
                              )}
                            >
                              {dish.name}
                            </p>
                            <p className="text-xs text-ink-faint tabular-nums">
                              {formatPrice(dish.price)}
                            </p>
                          </div>
                          <span
                            className={cn(
                              "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider",
                              isOut
                                ? "bg-red-500/20 text-red-700 dark:text-red-300"
                                : "bg-emerald-600/15 text-emerald-700 dark:text-emerald-300"
                            )}
                          >
                            {isOut ? "Sold Out" : "Available"}
                          </span>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: E-Gift Vouchers */}
        {tab === "vouchers" && (
          <div className="mt-6 space-y-3">
            {vouchers.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-hairline p-10 text-center text-sm text-ink-muted">
                No E-Gift Vouchers issued yet.
              </p>
            ) : (
              vouchers.map((v) => (
                <div
                  key={v.id}
                  className="flex flex-col gap-2 rounded-2xl border border-hairline bg-surface-elevated p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-accent">
                        {v.voucherCode}
                      </span>
                      <span className="font-serif text-lg text-ink">
                        For {v.recipientName}
                      </span>
                    </div>
                    <p className="text-xs text-ink-muted">
                      From {v.senderName}
                      {v.recipientEmail ? ` · ${v.recipientEmail}` : ""}
                    </p>
                    {v.message && (
                      <p className="mt-1 text-xs italic text-ink-faint">
                        &ldquo;{v.message}&rdquo;
                      </p>
                    )}
                  </div>
                  <span className="font-serif text-2xl text-ink tabular-nums">
                    {formatPrice(v.amount)}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
