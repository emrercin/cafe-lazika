import type { Metadata } from "next";
import Link from "next/link";
import { HeroSection } from "@/components/hero-section";
import { MenuCategory } from "@/components/menu-category";
import { shopifyMenuCategories } from "@/lib/shopify-menu-data";

export const metadata: Metadata = {
  title: "Products & Menu",
  description: "Explore Lazika teas, tea sets, cookies, accessories, and care products from the online collection.",
};

export default function MenuPage() {
  return (
    <main id="main">
      <HeroSection
        compact
        title="Lazika products, gathered for the café table."
        statement="Browse the teas, gift sets, cookies, and ritual objects from Lazika’s online collection. Product links open the Lazika shop."
        imageSrc="/images/rize2.avif"
        imageAlt="Lazika tea service and products"
      />

      <nav
        className="sticky top-[7rem] z-30 border-b border-border bg-background/95 py-3 backdrop-blur-md lg:top-[7.5rem]"
        aria-label="Menu categories"
      >
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 pb-1 sm:px-6">
          {shopifyMenuCategories.map((cat) => (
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
        {shopifyMenuCategories.map((category, index) => (
          <MenuCategory key={category.slug} category={category} index={index} />
        ))}
      </div>

      <section className="border-t border-border bg-secondary/35 py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-2xl font-semibold sm:text-3xl">Prefer the full shop experience?</h2>
          <p className="mt-3 text-muted-foreground">
            Product availability and prices are mirrored from Lazika’s collection snapshot. Checkout still happens on the Lazika store.
          </p>
          <Link
            href="https://lazika.com.tr/collections/all-products"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-12 min-h-11 items-center justify-center rounded-full bg-primary px-10 text-base font-medium text-primary-foreground transition hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Open Lazika shop
          </Link>
        </div>
      </section>
    </main>
  );
}
