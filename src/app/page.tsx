import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { SignatureDishes } from "@/components/signature-dishes";
import { TastingAndGifts } from "@/components/tasting-and-gifts";
import { InteractiveMenu } from "@/components/interactive-menu";
import { StorySection } from "@/components/story-section";
import { HospitalityFaq } from "@/components/hospitality-faq";
import { VisitFooter } from "@/components/visit-footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SignatureDishes />
        <TastingAndGifts />
        <InteractiveMenu />
        <StorySection />
        <HospitalityFaq />
      </main>
      <VisitFooter />
    </div>
  );
}
