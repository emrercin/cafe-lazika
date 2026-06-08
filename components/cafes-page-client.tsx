"use client";

import { LocationCard } from "@/components/location-card";
import { CTASection } from "@/components/cta-section";
import { HeroSection } from "@/components/hero-section";
import type { Location } from "@/lib/brand-data";
import { useLocale } from "@/lib/locale-context";

export function CafesPageClient({ locations }: { locations: Location[] }) {
  const { t } = useLocale();

  return (
    <main id="main">
      <HeroSection
        compact
        title={t.cafes.heroTitle}
        statement={t.cafes.heroStatement}
        imageSrc="/images/istanbul2.jpg"
        imageAlt="Cafe Lazika interior with guests"
      />

      <section className="bg-background py-12 sm:py-16" aria-live="polite">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ul className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {locations.map((loc) => (
              <li key={loc.id}>
                <LocationCard location={loc} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        eyebrow={t.cafes.ctaEyebrow}
        title={t.cafes.ctaTitle}
        description={t.cafes.ctaText}
        primary={{ label: t.cafes.ctaPrimary, href: "/franchise#franchise-application" }}
        secondary={{ label: t.cafes.ctaSecondary, href: "/contact" }}
      />
    </main>
  );
}
