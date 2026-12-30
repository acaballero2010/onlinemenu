import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { InteractiveMenu } from "@/components/interactive-menu";
import { VisitFooter } from "@/components/visit-footer";

export const metadata: Metadata = {
  title: "Seasonal Menu — LIYAB Makati",
  description:
    "Explore LIYAB's wood-fired Filipino dinner menu, heirloom Cordillera grains, banana-leaf desserts, and craft lambanog cocktails.",
};

export default function MenuPage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <Navbar solid />
      <main className="flex-1">
        <InteractiveMenu standalone />
      </main>
      <VisitFooter />
    </div>
  );
}
