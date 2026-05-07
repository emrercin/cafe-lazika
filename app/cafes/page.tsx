import type { Metadata } from "next";
import { HeroSection } from "@/components/hero-section";
import { CafesPageClient } from "@/components/cafes-page-client";
import { locations } from "@/lib/brand-data";

export const metadata: Metadata = {
  title: "Our cafés & locations",
  description: "Discover Cafe Lazika locations, hours, and contact details.",
};

export default function CafesPage() {
  return (
    <main id="main">
      <HeroSection
        compact
        title="Every Lazika is a love letter to its block."
        statement="Step inside for calm light, honest coffee, and the small details that make a day feel upgraded."
        imageSrc="/images/istanbul2.jpg"
        imageAlt="Cafe Lazika interior with guests"
      />
      <CafesPageClient locations={locations} />
    </main>
  );
}
