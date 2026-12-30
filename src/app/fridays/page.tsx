import type { Metadata } from "next";
import { FridaysMenuClient } from "@/components/fridays-menu-client";

export const metadata: Metadata = {
  title: "TGI Fridays™ Philippines — Interactive Online Menu (The Bistro Group)",
  description:
    "Full interactive TGI Fridays Philippines menu featuring Whiskey Glazed Baby Back Ribs, Hand-Cut Steaks, 20-inch Thin Crisps Pizza, Bottomless Mojitos, B.T.S. & ₱375 All Yours Deals.",
};

export default function FridaysPage() {
  return <FridaysMenuClient />;
}
