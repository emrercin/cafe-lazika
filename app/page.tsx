import Link from "next/link";
import Image from "next/image";
import { HeroSection } from "@/components/hero-section";
import { CafeExperienceSection } from "@/components/cafe-experience-section";
import { CTASection } from "@/components/cta-section";
import { ImageGrid } from "@/components/image-grid";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { VideoOverflowSection } from "@/components/video-overflow-section";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { instagramGridImages, locations, menuCategories } from "@/lib/brand-data";
import { cn } from "@/lib/utils";

const featured = locations.slice(0, 3);
const menuTeaser = menuCategories.slice(0, 5);

export default function HomePage() {
  return (
    <main id="main">
      <HeroSection
        title="Where every pour feels like an invitation."
        statement="Cafe Lazika is a modern table for neighbors, travelers, and anyone who believes a small cup can hold a big moment."
        imageSrc="/images/istanbul1.jpg"
        imageAlt="Guests enjoying coffee in a sunlit Cafe Lazika interior"
        primaryCta={{ label: "Explore Our Cafés", href: "/cafes" }}
        secondaryCta={{ label: "Franchise With Us", href: "/franchise" }}
      />

      <VideoOverflowSection />

      <CafeExperienceSection />

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Menu highlights
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
              Roasted with precision. Served with heart.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Signature drinks, slow cold brews, and a pastry program that respects the seasons.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {menuTeaser.map((cat) => (
              <li key={cat.slug}>
                <Card className="h-full overflow-hidden border-border/90">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src="/images/istanbul4.jpg"
                      alt={`${cat.title} at Cafe Lazika`}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 33vw, 50vw"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="font-heading text-xl">{cat.title}</CardTitle>
                    <CardDescription className="text-base">{cat.description}</CardDescription>
                  </CardHeader>
                </Card>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Link
              href="/menu"
              className="inline-flex h-12 min-h-11 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-sm transition hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              View full menu
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/30 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Locations
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">Find us in the city</h2>
              <p className="mt-3 text-muted-foreground">
                Featured cafés below—search the full directory for hours and directions.
              </p>
            </div>
            <Link
              href="/cafes"
              className={cn(
                "inline-flex h-12 min-h-11 shrink-0 items-center justify-center rounded-full border border-border bg-background px-6 text-base font-medium transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              )}
            >
              All cafés
            </Link>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((loc) => (
              <li key={loc.id}>
                <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                  <div className="relative aspect-[16/10]">
                    <Image src={loc.image} alt={`${loc.name}`} fill className="object-cover" sizes="(min-width: 768px) 33vw, 100vw" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-lg font-semibold">{loc.name}</h3>
                    <p className="text-sm text-muted-foreground">{loc.city}</p>
                    <p className="mt-2 text-sm">{loc.address}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{loc.hours}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        eyebrow="Franchise"
        title="Bring Cafe Lazika to your next great street corner."
        description="Proven systems, elevated design, and a leadership team that treats every opening like a flagship. Let us explore your market together."
        primary={{ label: "Start franchise conversation", href: "/franchise#franchise-application" }}
        secondary={{ label: "Why partner with us", href: "/franchise#why-us" }}
        variant="dark"
      />

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              On the gram
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">Snapshots from our rooms</h2>
          </div>
          <ImageGrid images={instagramGridImages} />
        </div>
      </section>

      <NewsletterSignup />
    </main>
  );
}
