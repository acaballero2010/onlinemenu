"use client";

import React from "react";
import { DishModal } from "@/components/dish-modal";
import { ReservationDrawer } from "@/components/reservation-drawer";
import { CartDrawer } from "@/components/cart-drawer";
import { MobileActionBar } from "@/components/mobile-action-bar";

export function GlobalOverlays() {
  return (
    <>
      <DishModal />
      <ReservationDrawer />
      <CartDrawer />
      <MobileActionBar />
    </>
  );
}
