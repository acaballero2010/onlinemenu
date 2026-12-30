import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export type ReservationStatus = "confirmed" | "seated" | "completed" | "no-show";
export type PreorderStatus = "received" | "preparing" | "ready" | "picked-up";

export interface ReservationPayload {
  code: string;
  guests: number;
  date: string;
  time: string;
  seating: string;
  guestName: string;
  guestEmail: string;
  notes: string;
}

export async function saveReservation(payload: ReservationPayload) {
  return addDoc(collection(db, "reservations"), {
    ...payload,
    status: "confirmed" satisfies ReservationStatus,
    createdAt: serverTimestamp(),
  });
}

export async function updateReservationStatus(
  docId: string,
  status: ReservationStatus
) {
  return updateDoc(doc(db, "reservations", docId), { status });
}

export interface PreorderPayload {
  orderCode: string;
  customerName: string;
  customerPhone: string;
  pickupTime: string;
  paymentMethod: string;
  promoCode?: string;
  discount?: number;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
  }>;
  subtotal: number;
  serviceCharge: number;
  total: number;
}

export async function savePreorder(payload: PreorderPayload) {
  return addDoc(collection(db, "preorders"), {
    ...payload,
    currency: "PHP",
    status: "received" satisfies PreorderStatus,
    createdAt: serverTimestamp(),
  });
}

export async function updatePreorderStatus(
  docId: string,
  status: PreorderStatus
) {
  return updateDoc(doc(db, "preorders", docId), { status });
}

export interface GiftVoucherPayload {
  voucherCode: string;
  amount: number;
  label: string;
  recipientName: string;
  recipientEmail: string;
  senderName: string;
  message: string;
}

export async function saveGiftVoucher(payload: GiftVoucherPayload) {
  return addDoc(collection(db, "gift_vouchers"), {
    ...payload,
    currency: "PHP",
    status: "active",
    createdAt: serverTimestamp(),
  });
}

export async function saveNewsletterEmail(email: string) {
  return addDoc(collection(db, "newsletter_subscribers"), {
    email: email.trim().toLowerCase(),
    createdAt: serverTimestamp(),
  });
}

export function subscribeSoldOutDishes(
  callback: (soldOutIds: string[]) => void
) {
  return onSnapshot(
    doc(db, "menu_status", "availability"),
    (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        callback(Array.isArray(data.soldOutIds) ? data.soldOutIds : []);
      } else {
        callback([]);
      }
    },
    () => {
      callback([]);
    }
  );
}

export async function setSoldOutDishes(soldOutIds: string[]) {
  return setDoc(
    doc(db, "menu_status", "availability"),
    {
      soldOutIds,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

// --- CRM & Marketing ---

export interface CrmGuestPayload {
  name: string;
  email: string;
  phone: string;
  tier: "VIP" | "Regular" | "Corporate";
  preferences: string;
}

export async function saveCrmGuest(payload: CrmGuestPayload) {
  return addDoc(collection(db, "crm_guests"), {
    ...payload,
    email: payload.email.trim().toLowerCase(),
    createdAt: serverTimestamp(),
  });
}

export async function deleteCrmGuest(docId: string) {
  return deleteDoc(doc(db, "crm_guests", docId));
}

export interface PromoCodeDoc {
  code: string;
  type: "percent" | "fixed";
  value: number;
  minSpend: number;
  description: string;
  active: boolean;
}

export async function savePromoCode(payload: PromoCodeDoc) {
  const normalized = payload.code.trim().toUpperCase().replace(/\s+/g, "");
  return setDoc(doc(db, "promo_codes", normalized), {
    ...payload,
    code: normalized,
    updatedAt: serverTimestamp(),
  });
}

export async function togglePromoCode(code: string, active: boolean) {
  return updateDoc(doc(db, "promo_codes", code), {
    active,
    updatedAt: serverTimestamp(),
  });
}

export async function deletePromoCode(code: string) {
  return deleteDoc(doc(db, "promo_codes", code));
}

export async function validatePromoCode(
  code: string
): Promise<PromoCodeDoc | null> {
  const normalized = code.trim().toUpperCase().replace(/\s+/g, "");
  if (!normalized) return null;
  const snap = await getDoc(doc(db, "promo_codes", normalized));
  if (!snap.exists()) return null;
  const data = snap.data() as PromoCodeDoc;
  return data.active ? data : null;
}

export interface CampaignPayload {
  title: string;
  channel: "Email" | "SMS / Viber" | "Email + SMS";
  segment: string;
  subject: string;
  body: string;
  audienceSize: number;
  status: "draft" | "scheduled" | "sent";
}

export async function saveCampaign(payload: CampaignPayload) {
  return addDoc(collection(db, "marketing_campaigns"), {
    ...payload,
    createdAt: serverTimestamp(),
  });
}

export async function updateCampaignStatus(
  docId: string,
  status: "draft" | "scheduled" | "sent"
) {
  return updateDoc(doc(db, "marketing_campaigns", docId), { status });
}
