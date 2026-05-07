import type { Metadata } from "next";
import Link from "next/link";
import { HeroSection } from "@/components/hero-section";
import { MenuCategory } from "@/components/menu-category";
import { menuCategories } from "@/lib/brand-data";

export const metadata: Metadata = {
  title: "Menu",
  description: "Explore Cafe Lazika espresso, signature drinks, cold coffee, tea, pastries, and breakfast.",
};

export default function MenuPage() {
  return (
    <main id="main">
      <HeroSection
        compact
        title="A menu made for lingering."
        statement="Inspired plates and drinks—not a checkout flow. Visit us to taste what is on bar today."
        imageSrc="/images/rize2.avif"
        imageAlt="Barista pouring coffee at Cafe Lazika"
      />

      <nav
        className="sticky top-[7rem] z-30 border-b border-border bg-background/95 py-3 backdrop-blur-md lg:top-[7.5rem]"
        aria-label="Menu categories"
      >
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 pb-1 sm:px-6">
          {menuCategories.map((cat) => (
            <a
              key={cat.slug}
              href={`#${cat.slug}`}
              className="shrink-0 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition hover:border-accent/50 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {cat.title}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-6xl space-y-20 px-4 py-12 sm:px-6 sm:py-16 md:space-y-24">
        {menuCategories.map((category, index) => (
          <MenuCategory key={category.slug} category={category} index={index} />
        ))}
      </div>

      <section className="border-t border-border bg-secondary/35 py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-2xl font-semibold sm:text-3xl">Visit a café near you</h2>
          <p className="mt-3 text-muted-foreground">
            Menus may vary slightly by location and season—our teams love talking through dietary needs at the bar.
          </p>
          <Link
            href="/cafes"
            className="mt-8 inline-flex h-12 min-h-11 items-center justify-center rounded-full bg-primary px-10 text-base font-medium text-primary-foreground transition hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Find locations
          </Link>
        </div>
      </section>
    </main>
  );
}
