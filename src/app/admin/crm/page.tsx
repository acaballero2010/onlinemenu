"use client";

import React, { useEffect, useMemo, useState } from "react";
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
  Check,
  Copy,
  Download,
  Lock,
  LogOut,
  Mail,
  Megaphone,
  Plus,
  Search,
  Send,
  Tag,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";
import {
  auth,
  db,
  deleteCrmGuest,
  deletePromoCode,
  googleProvider,
  saveCampaign,
  saveCrmGuest,
  savePromoCode,
  togglePromoCode,
  updateCampaignStatus,
  type PromoCodeDoc,
} from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { isStaffEmail } from "@/lib/staff";
import { cn, formatPrice } from "@/lib/utils";

interface UnifiedGuest {
  key: string;
  name: string;
  email: string;
  phone: string;
  visits: number;
  totalSpend: number;
  tags: string[];
  notes: string;
  crmDocId?: string;
}

interface CampaignDoc {
  id: string;
  title: string;
  channel: "Email" | "SMS / Viber" | "Email + SMS";
  segment: string;
  subject: string;
  body: string;
  audienceSize: number;
  status: "draft" | "scheduled" | "sent";
}

const CAMPAIGN_TEMPLATES = [
  {
    title: "Harvest Menu Release",
    channel: "Email" as const,
    segment: "All Guests",
    subject: "New from the Sampaloc Hearth: Autumn Harvest Menu at LIYAB",
    body: "Experience Chef Mikaela's new 7-Course Archipelago Tasting Menu featuring GenSan Yellowfin Kinilaw, 45-Day Dry-Aged Bistek Ribeye, and Burnt Bibingka Cheesecake. Reserve your table in Salcedo Village this week.",
  },
  {
    title: "Weekday Salcedo Privilege",
    channel: "SMS / Viber" as const,
    segment: "VIP Guests",
    subject: "Complimentary Craft Cocktail · Tue–Thu",
    body: "Mabuhay from LIYAB Makati! As a valued guest, enjoy 15% off Tue–Thu pickup pre-orders with code SALCEDO15 or a complimentary Smoked Mango Lambanog Negroni when dining in.",
  },
  {
    title: "Winemaker & Lambanog Night",
    channel: "Email + SMS" as const,
    segment: "Past Diners",
    subject: "Intimate 24-Seat Pairing Dinner · Narra Cellar Room",
    body: "Join us next Thursday at 7:00 PM for a five-course live-fire pairing with artisanal Quezon lambanog and coastal biodynamic wines. Limited seats available.",
  },
];

type CrmTab = "guests" | "campaigns" | "promos";

export default function AdminCrmPage() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const authorized = isStaffEmail(user?.email);

  const [tab, setTab] = useState<CrmTab>("guests");
  const [search, setSearch] = useState("");
  const [segmentFilter, setSegmentFilter] = useState("All");

  // Live Firestore collections
  const [reservations, setReservations] = useState<
    Array<{ guestName?: string; guestEmail?: string; notes?: string; seating?: string }>
  >([]);
  const [preorders, setPreorders] = useState<
    Array<{ customerName?: string; customerPhone?: string; total?: number }>
  >([]);
  const [subscribers, setSubscribers] = useState<Array<{ email?: string }>>([]);
  const [crmGuests, setCrmGuests] = useState<
    Array<{
      id: string;
      name: string;
      email: string;
      phone: string;
      tier: "VIP" | "Regular" | "Corporate";
      preferences: string;
    }>
  >([]);
  const [promos, setPromos] = useState<PromoCodeDoc[]>([]);
  const [campaigns, setCampaigns] = useState<CampaignDoc[]>([]);

  // New Guest Form
  const [showAddGuest, setShowAddGuest] = useState(false);
  const [newGuestName, setNewGuestName] = useState("");
  const [newGuestEmail, setNewGuestEmail] = useState("");
  const [newGuestPhone, setNewGuestPhone] = useState("");
  const [newGuestTier, setNewGuestTier] = useState<"VIP" | "Regular" | "Corporate">("VIP");
  const [newGuestPrefs, setNewGuestPrefs] = useState("");

  // New Promo Form
  const [promoCode, setPromoCode] = useState("");
  const [promoType, setPromoType] = useState<"percent" | "fixed">("percent");
  const [promoValue, setPromoValue] = useState("15");
  const [promoMinSpend, setPromoMinSpend] = useState("1500");
  const [promoDesc, setPromoDesc] = useState("");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Campaign Composer
  const [campTitle, setCampTitle] = useState(CAMPAIGN_TEMPLATES[0].title);
  const [campChannel, setCampChannel] = useState<
    "Email" | "SMS / Viber" | "Email + SMS"
  >(CAMPAIGN_TEMPLATES[0].channel);
  const [campSegment, setCampSegment] = useState("All Guests");
  const [campSubject, setCampSubject] = useState(CAMPAIGN_TEMPLATES[0].subject);
  const [campBody, setCampBody] = useState(CAMPAIGN_TEMPLATES[0].body);
  const [campSaving, setCampSaving] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!user || !authorized) return;
    const unsubRes = onSnapshot(collection(db, "reservations"), (s) =>
      setReservations(s.docs.map((d) => d.data() as never))
    );
    const unsubOrd = onSnapshot(collection(db, "preorders"), (s) =>
      setPreorders(s.docs.map((d) => d.data() as never))
    );
    const unsubSub = onSnapshot(collection(db, "newsletter_subscribers"), (s) =>
      setSubscribers(s.docs.map((d) => d.data() as never))
    );
    const unsubCrm = onSnapshot(
      query(collection(db, "crm_guests"), orderBy("createdAt", "desc")),
      (s) =>
        setCrmGuests(
          s.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<(typeof crmGuests)[number], "id">),
          }))
        )
    );
    const unsubPromos = onSnapshot(collection(db, "promo_codes"), (s) =>
      setPromos(s.docs.map((d) => d.data() as PromoCodeDoc))
    );
    const unsubCamp = onSnapshot(
      query(collection(db, "marketing_campaigns"), orderBy("createdAt", "desc")),
      (s) =>
        setCampaigns(
          s.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<CampaignDoc, "id">),
          }))
        )
    );

    return () => {
      unsubRes();
      unsubOrd();
      unsubSub();
      unsubCrm();
      unsubPromos();
      unsubCamp();
    };
  }, [user, authorized]);

  // Aggregate unified guest directory across all Firestore sources
  const unifiedGuests = useMemo<UnifiedGuest[]>(() => {
    const map = new Map<string, UnifiedGuest>();

    const upsert = (
      keyRaw: string,
      partial: Partial<UnifiedGuest> & { tag?: string }
    ) => {
      const key = keyRaw.trim().toLowerCase();
      if (!key) return;
      const existing = map.get(key) ?? {
        key,
        name: partial.name || "Guest",
        email: partial.email || "",
        phone: partial.phone || "",
        visits: 0,
        totalSpend: 0,
        tags: [],
        notes: "",
      };
      if (partial.name && existing.name === "Guest") existing.name = partial.name;
      if (partial.email && !existing.email) existing.email = partial.email;
      if (partial.phone && !existing.phone) existing.phone = partial.phone;
      existing.visits += partial.visits ?? 0;
      existing.totalSpend += partial.totalSpend ?? 0;
      if (partial.tag && !existing.tags.includes(partial.tag)) {
        existing.tags.push(partial.tag);
      }
      if (partial.notes) {
        existing.notes = existing.notes
          ? `${existing.notes} · ${partial.notes}`
          : partial.notes;
      }
      if (partial.crmDocId) existing.crmDocId = partial.crmDocId;
      map.set(key, existing);
    };

    for (const g of crmGuests) {
      upsert(g.email || g.phone || g.name, {
        name: g.name,
        email: g.email,
        phone: g.phone,
        tag: g.tier,
        notes: g.preferences,
        crmDocId: g.id,
      });
    }
    for (const r of reservations) {
      const key = r.guestEmail || r.guestName || "";
      upsert(key, {
        name: r.guestName,
        email: r.guestEmail,
        visits: 1,
        tag: "Diner",
        notes: r.notes || "",
      });
    }
    for (const o of preorders) {
      const key = o.customerPhone || o.customerName || "";
      upsert(key, {
        name: o.customerName,
        phone: o.customerPhone,
        visits: 1,
        totalSpend: o.total ?? 0,
        tag: "Pre-Order",
      });
    }
    for (const sub of subscribers) {
      if (sub.email) {
        upsert(sub.email, {
          name: sub.email.split("@")[0],
          email: sub.email,
          tag: "Newsletter",
        });
      }
    }

    return Array.from(map.values()).map((g) => {
      if (
        (g.visits >= 3 || g.totalSpend >= 5000) &&
        !g.tags.includes("VIP")
      ) {
        return { ...g, tags: ["VIP", ...g.tags] };
      }
      return g;
    });
  }, [crmGuests, reservations, preorders, subscribers]);

  const filteredGuests = useMemo(() => {
    const q = search.trim().toLowerCase();
    return unifiedGuests.filter((g) => {
      if (segmentFilter !== "All" && !g.tags.includes(segmentFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        g.name.toLowerCase().includes(q) ||
        g.email.toLowerCase().includes(q) ||
        g.phone.toLowerCase().includes(q) ||
        g.notes.toLowerCase().includes(q)
      );
    });
  }, [unifiedGuests, search, segmentFilter]);

  const audienceCountForSegment = useMemo(() => {
    if (campSegment === "All Guests") return unifiedGuests.length;
    if (campSegment === "VIP Guests")
      return unifiedGuests.filter((g) => g.tags.includes("VIP")).length;
    if (campSegment === "Past Diners")
      return unifiedGuests.filter((g) => g.tags.includes("Diner")).length;
    if (campSegment === "Pre-Order Customers")
      return unifiedGuests.filter((g) => g.tags.includes("Pre-Order")).length;
    if (campSegment === "Newsletter Subscribers")
      return unifiedGuests.filter((g) => g.tags.includes("Newsletter")).length;
    return unifiedGuests.length;
  }, [campSegment, unifiedGuests]);

  const exportCsv = () => {
    const header = ["Name", "Email", "Phone", "Visits", "Total Spend (PHP)", "Tags", "Notes"];
    const rows = filteredGuests.map((g) => [
      `"${g.name.replace(/"/g, '""')}"`,
      `"${g.email}"`,
      `"${g.phone}"`,
      g.visits,
      g.totalSpend,
      `"${g.tags.join(", ")}"`,
      `"${g.notes.replace(/"/g, '""')}"`,
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `liyab-crm-guests-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuestName.trim()) return;
    await saveCrmGuest({
      name: newGuestName.trim(),
      email: newGuestEmail.trim(),
      phone: newGuestPhone.trim(),
      tier: newGuestTier,
      preferences: newGuestPrefs.trim(),
    });
    setNewGuestName("");
    setNewGuestEmail("");
    setNewGuestPhone("");
    setNewGuestPrefs("");
    setShowAddGuest(false);
  };

  const handleCreatePromo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCode.trim()) return;
    await savePromoCode({
      code: promoCode,
      type: promoType,
      value: Math.max(1, Number(promoValue) || 10),
      minSpend: Math.max(0, Number(promoMinSpend) || 0),
      description: promoDesc.trim() || "Seasonal LIYAB privilege",
      active: true,
    });
    setPromoCode("");
    setPromoDesc("");
  };

  const handleSaveCampaign = async (status: "draft" | "sent") => {
    if (!campTitle.trim() || campSaving) return;
    setCampSaving(true);
    try {
      await saveCampaign({
        title: campTitle.trim(),
        channel: campChannel,
        segment: campSegment,
        subject: campSubject.trim(),
        body: campBody.trim(),
        audienceSize: audienceCountForSegment,
        status,
      });
    } finally {
      setCampSaving(false);
    }
  };

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface text-sm text-ink-muted">
        Loading CRM &amp; Marketing Studio...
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
              CRM Access
            </span>
          </div>
          <h1 className="font-serif text-3xl text-ink">
            CRM &amp; Marketing Studio
          </h1>
          <p className="mt-2 text-sm text-ink-muted">
            Sign in with your LIYAB staff account to manage guests, promo codes,
            and seasonal campaigns.
          </p>
          <Button
            type="button"
            variant="secondary"
            size="lg"
            onClick={async () => {
              setAuthError(null);
              try {
                await signInWithPopup(auth, googleProvider);
              } catch (err) {
                setAuthError(
                  err instanceof Error ? err.message : "Google sign-in failed."
                );
              }
            }}
            className="mt-6 w-full"
          >
            Continue with Google
          </Button>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setAuthError(null);
              try {
                await signInWithEmailAndPassword(auth, email, password);
              } catch (err) {
                setAuthError(
                  err instanceof Error ? err.message : "Sign-in failed."
                );
              }
            }}
            className="mt-5 space-y-3"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="host@liyabmanila.ph"
              className="h-11 w-full rounded-xl border border-hairline bg-surface px-3.5 text-sm text-ink focus:border-accent focus:outline-none"
            />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="h-11 w-full rounded-xl border border-hairline bg-surface px-3.5 text-sm text-ink focus:border-accent focus:outline-none"
            />
            {authError && (
              <p className="text-xs text-red-600 dark:text-red-300">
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
      {/* Admin Header with Portal Switcher */}
      <header className="sticky top-0 z-30 border-b border-hairline bg-surface/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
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
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors"
              >
                Host &amp; Kitchen
              </Link>
              <Link
                href="/admin/crm"
                className="rounded-full bg-accent px-3.5 py-1.5 text-xs font-medium text-accent-foreground"
              >
                CRM &amp; Marketing
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-xs text-ink-muted">
              {user.email}
            </span>
            <Button variant="outline" size="sm" onClick={() => signOut(auth)}>
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Strip */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="rounded-2xl border border-hairline bg-surface-elevated p-5">
            <Users className="h-4 w-4 text-accent" />
            <p className="mt-3 font-serif text-3xl text-ink tabular-nums">
              {unifiedGuests.length}
            </p>
            <p className="text-xs text-ink-muted">Unified Guest Profiles</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface-elevated p-5">
            <Mail className="h-4 w-4 text-accent" />
            <p className="mt-3 font-serif text-3xl text-ink tabular-nums">
              {subscribers.length}
            </p>
            <p className="text-xs text-ink-muted">Newsletter Subscribers</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface-elevated p-5">
            <Tag className="h-4 w-4 text-accent" />
            <p className="mt-3 font-serif text-3xl text-ink tabular-nums">
              {promos.filter((p) => p.active).length}
            </p>
            <p className="text-xs text-ink-muted">Active Promo Codes</p>
          </div>
          <div className="rounded-2xl border border-hairline bg-surface-elevated p-5">
            <Megaphone className="h-4 w-4 text-accent" />
            <p className="mt-3 font-serif text-3xl text-ink tabular-nums">
              {campaigns.length}
            </p>
            <p className="text-xs text-ink-muted">Marketing Campaigns</p>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-hairline pb-4">
          {(
            [
              ["guests", `Guest CRM (${unifiedGuests.length})`],
              ["promos", `Promo Codes (${promos.length})`],
              ["campaigns", `Campaign Studio (${campaigns.length})`],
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

        {/* TAB 1: GUEST CRM DIRECTORY */}
        {tab === "guests" && (
          <div className="mt-6 space-y-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-full sm:w-64">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search guest, email, phone..."
                    className="h-10 w-full rounded-full border border-hairline bg-surface-elevated pl-10 pr-4 text-xs sm:text-sm text-ink focus:border-accent focus:outline-none"
                  />
                </div>
                {["All", "VIP", "Diner", "Pre-Order", "Newsletter", "Corporate"].map(
                  (seg) => (
                    <button
                      key={seg}
                      type="button"
                      onClick={() => setSegmentFilter(seg)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-xs font-medium cursor-pointer",
                        segmentFilter === seg
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-hairline bg-surface-elevated text-ink-muted hover:text-ink"
                      )}
                    >
                      {seg}
                    </button>
                  )
                )}
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={exportCsv}
                  disabled={filteredGuests.length === 0}
                >
                  <Download className="h-3.5 w-3.5" />
                  Export CSV
                </Button>
                <Button
                  size="sm"
                  onClick={() => setShowAddGuest((prev) => !prev)}
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  Add VIP Guest
                </Button>
              </div>
            </div>

            {showAddGuest && (
              <form
                onSubmit={handleAddGuest}
                className="rounded-2xl border border-accent/30 bg-surface-elevated p-5 space-y-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  New CRM Guest Profile
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                  <input
                    type="text"
                    required
                    value={newGuestName}
                    onChange={(e) => setNewGuestName(e.target.value)}
                    placeholder="Full Name"
                    className="h-10 rounded-xl border border-hairline bg-surface px-3 text-sm text-ink"
                  />
                  <input
                    type="email"
                    value={newGuestEmail}
                    onChange={(e) => setNewGuestEmail(e.target.value)}
                    placeholder="Email Address"
                    className="h-10 rounded-xl border border-hairline bg-surface px-3 text-sm text-ink"
                  />
                  <input
                    type="tel"
                    value={newGuestPhone}
                    onChange={(e) => setNewGuestPhone(e.target.value)}
                    placeholder="PH Mobile (09XX)"
                    className="h-10 rounded-xl border border-hairline bg-surface px-3 text-sm text-ink"
                  />
                  <select
                    value={newGuestTier}
                    onChange={(e) =>
                      setNewGuestTier(
                        e.target.value as "VIP" | "Regular" | "Corporate"
                      )
                    }
                    className="h-10 rounded-xl border border-hairline bg-surface px-3 text-sm text-ink"
                  >
                    <option value="VIP">VIP Tier</option>
                    <option value="Regular">Regular</option>
                    <option value="Corporate">Corporate / Private Dining</option>
                  </select>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    type="text"
                    value={newGuestPrefs}
                    onChange={(e) => setNewGuestPrefs(e.target.value)}
                    placeholder="Preferences, allergies, birthday, favorite wine..."
                    className="h-10 flex-1 rounded-xl border border-hairline bg-surface px-3 text-sm text-ink"
                  />
                  <Button type="submit" size="sm">
                    Save Guest Profile
                  </Button>
                </div>
              </form>
            )}

            {filteredGuests.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-hairline p-10 text-center text-sm text-ink-muted">
                No guest profiles found yet. Reservations, pre-orders, and
                newsletter signups automatically populate this CRM directory.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {filteredGuests.map((g) => (
                  <div
                    key={g.key}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-hairline bg-surface-elevated p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-serif text-xl text-ink">
                          {g.name}
                        </h3>
                        <p className="text-xs text-ink-muted tabular-nums">
                          {[g.email, g.phone].filter(Boolean).join(" · ") ||
                            "No contact details"}
                        </p>
                      </div>
                      <div className="text-right tabular-nums">
                        <p className="text-sm font-semibold text-ink">
                          {g.totalSpend > 0 ? formatPrice(g.totalSpend) : "—"}
                        </p>
                        <p className="text-[11px] text-ink-faint">
                          {g.visits} {g.visits === 1 ? "visit" : "visits"}
                        </p>
                      </div>
                    </div>

                    {g.notes && (
                      <p className="rounded-xl bg-surface-subtle/70 px-3 py-2 text-xs text-ink-muted">
                        {g.notes}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {g.tags.map((tag) => (
                          <span
                            key={tag}
                            className={cn(
                              "rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                              tag === "VIP"
                                ? "bg-accent-soft text-accent"
                                : "bg-surface-subtle text-ink-muted"
                            )}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      {g.crmDocId && (
                        <button
                          type="button"
                          onClick={() => deleteCrmGuest(g.crmDocId!)}
                          aria-label={`Delete ${g.name}`}
                          className="p-1.5 text-ink-faint hover:text-red-500 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PROMO CODES */}
        {tab === "promos" && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleCreatePromo}
              className="lg:col-span-5 rounded-2xl border border-hairline bg-surface-elevated p-6 space-y-4 h-fit"
            >
              <h3 className="font-serif text-2xl text-ink">
                Create Live Promo Code
              </h3>
              <p className="text-xs text-ink-muted">
                Active promo codes work immediately inside the public Pre-Order
                Checkout Drawer.
              </p>

              <div>
                <label className="mb-1 block text-xs text-ink-muted">
                  Promo Code
                </label>
                <input
                  type="text"
                  required
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  placeholder="SALCEDO15"
                  className="h-11 w-full rounded-xl border border-hairline bg-surface px-3.5 font-mono text-sm uppercase text-ink"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-ink-muted">
                    Discount Type
                  </label>
                  <select
                    value={promoType}
                    onChange={(e) =>
                      setPromoType(e.target.value as "percent" | "fixed")
                    }
                    className="h-11 w-full rounded-xl border border-hairline bg-surface px-3 text-sm text-ink"
                  >
                    <option value="percent">Percentage (%)</option>
                    <option value="fixed">Fixed Peso (₱)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs text-ink-muted">
                    Value ({promoType === "percent" ? "%" : "₱"})
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={promoValue}
                    onChange={(e) => setPromoValue(e.target.value)}
                    className="h-11 w-full rounded-xl border border-hairline bg-surface px-3.5 text-sm text-ink tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs text-ink-muted">
                  Minimum Spend (₱)
                </label>
                <input
                  type="number"
                  min={0}
                  value={promoMinSpend}
                  onChange={(e) => setPromoMinSpend(e.target.value)}
                  className="h-11 w-full rounded-xl border border-hairline bg-surface px-3.5 text-sm text-ink tabular-nums"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-ink-muted">
                  Offer Label
                </label>
                <input
                  type="text"
                  value={promoDesc}
                  onChange={(e) => setPromoDesc(e.target.value)}
                  placeholder="15% off Tue–Thu Pickup Pre-Orders"
                  className="h-11 w-full rounded-xl border border-hairline bg-surface px-3.5 text-sm text-ink"
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                <Plus className="h-4 w-4" />
                Publish Promo Code
              </Button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {promos.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-hairline p-10 text-center text-sm text-ink-muted">
                  No promo codes yet. Create one like <code>SALCEDO15</code> on
                  the left—guests can apply it immediately at checkout.
                </p>
              ) : (
                promos.map((p) => (
                  <div
                    key={p.code}
                    className="flex flex-col gap-3 rounded-2xl border border-hairline bg-surface-elevated p-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-base font-bold text-accent">
                          {p.code}
                        </span>
                        <span className="rounded-full bg-surface-subtle px-2.5 py-0.5 text-xs font-medium text-ink tabular-nums">
                          {p.type === "percent"
                            ? `${p.value}% OFF`
                            : `${formatPrice(p.value)} OFF`}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-ink-muted">
                        {p.description}
                        {p.minSpend > 0
                          ? ` · Min. spend ${formatPrice(p.minSpend)}`
                          : ""}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(p.code);
                          setCopiedCode(p.code);
                          setTimeout(() => setCopiedCode(null), 1500);
                        }}
                        className="inline-flex h-9 items-center gap-1 rounded-full border border-hairline px-3 text-xs text-ink-muted hover:text-ink cursor-pointer"
                      >
                        {copiedCode === p.code ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        {copiedCode === p.code ? "Copied" : "Copy"}
                      </button>
                      <button
                        type="button"
                        onClick={() => togglePromoCode(p.code, !p.active)}
                        className={cn(
                          "h-9 rounded-full px-3 text-xs font-medium cursor-pointer",
                          p.active
                            ? "bg-emerald-600/15 text-emerald-700 dark:text-emerald-300"
                            : "bg-surface-subtle text-ink-muted"
                        )}
                      >
                        {p.active ? "Active" : "Paused"}
                      </button>
                      <button
                        type="button"
                        onClick={() => deletePromoCode(p.code)}
                        aria-label={`Delete ${p.code}`}
                        className="p-2 text-ink-faint hover:text-red-500 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 3: CAMPAIGN STUDIO */}
        {tab === "campaigns" && (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-2xl border border-hairline bg-surface-elevated p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-2xl text-ink">
                  Compose Campaign
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {CAMPAIGN_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.title}
                      type="button"
                      onClick={() => {
                        setCampTitle(tpl.title);
                        setCampChannel(tpl.channel);
                        setCampSegment(tpl.segment);
                        setCampSubject(tpl.subject);
                        setCampBody(tpl.body);
                      }}
                      className="rounded-full border border-hairline bg-surface px-2.5 py-1 text-[11px] text-ink-muted hover:border-accent hover:text-accent cursor-pointer"
                    >
                      {tpl.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  value={campTitle}
                  onChange={(e) => setCampTitle(e.target.value)}
                  placeholder="Campaign Name"
                  className="h-11 rounded-xl border border-hairline bg-surface px-3.5 text-sm text-ink"
                />
                <select
                  value={campChannel}
                  onChange={(e) =>
                    setCampChannel(
                      e.target.value as "Email" | "SMS / Viber" | "Email + SMS"
                    )
                  }
                  className="h-11 rounded-xl border border-hairline bg-surface px-3 text-sm text-ink"
                >
                  <option value="Email">Email Dispatch</option>
                  <option value="SMS / Viber">SMS / Viber Blast</option>
                  <option value="Email + SMS">Email + SMS</option>
                </select>
                <select
                  value={campSegment}
                  onChange={(e) => setCampSegment(e.target.value)}
                  className="h-11 rounded-xl border border-hairline bg-surface px-3 text-sm text-ink"
                >
                  <option value="All Guests">All Guests</option>
                  <option value="VIP Guests">VIP Guests</option>
                  <option value="Past Diners">Past Diners</option>
                  <option value="Pre-Order Customers">Pre-Order Customers</option>
                  <option value="Newsletter Subscribers">
                    Newsletter Subscribers
                  </option>
                </select>
              </div>

              <input
                type="text"
                value={campSubject}
                onChange={(e) => setCampSubject(e.target.value)}
                placeholder="Subject line / Header"
                className="h-11 w-full rounded-xl border border-hairline bg-surface px-3.5 text-sm text-ink"
              />

              <textarea
                rows={4}
                value={campBody}
                onChange={(e) => setCampBody(e.target.value)}
                placeholder="Write your seasonal announcement or offer..."
                className="w-full rounded-xl border border-hairline bg-surface px-3.5 py-2.5 text-sm text-ink"
              />

              <div className="flex flex-col gap-3 border-t border-hairline pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-ink-muted tabular-nums">
                  Estimated reach:{" "}
                  <strong className="text-ink">
                    {audienceCountForSegment}{" "}
                    {audienceCountForSegment === 1 ? "guest" : "guests"}
                  </strong>{" "}
                  in {campSegment}
                </p>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={campSaving}
                    onClick={() => handleSaveCampaign("draft")}
                  >
                    Save Draft
                  </Button>
                  <Button
                    type="button"
                    disabled={campSaving}
                    onClick={() => handleSaveCampaign("sent")}
                  >
                    <Send className="h-4 w-4" />
                    Log &amp; Send Campaign
                  </Button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <h3 className="font-serif text-xl text-ink">Campaign History</h3>
              {campaigns.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-hairline p-8 text-center text-sm text-ink-muted">
                  No campaigns logged yet. Pick a template and save or send your
                  first dispatch.
                </p>
              ) : (
                campaigns.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-2xl border border-hairline bg-surface-elevated p-4 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-serif text-lg text-ink">{c.title}</p>
                        <p className="text-[11px] text-ink-muted tabular-nums">
                          {c.channel} · {c.segment} ({c.audienceSize} guests)
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          updateCampaignStatus(
                            c.id,
                            c.status === "sent" ? "draft" : "sent"
                          )
                        }
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider cursor-pointer",
                          c.status === "sent"
                            ? "bg-emerald-600/15 text-emerald-700 dark:text-emerald-300"
                            : "bg-surface-subtle text-ink-muted"
                        )}
                      >
                        {c.status}
                      </button>
                    </div>
                    <p className="text-xs text-ink-muted line-clamp-2">
                      {c.subject}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
