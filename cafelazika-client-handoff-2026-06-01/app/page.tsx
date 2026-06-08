"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HeroSection } from "@/components/hero-section";
import { CafeExperienceSection } from "@/components/cafe-experience-section";
import { CTASection } from "@/components/cta-section";
import { ImageGrid } from "@/components/image-grid";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LocationCard } from "@/components/location-card";
import { instagramGridImages, locations } from "@/lib/brand-data";
import { storeAssets } from "@/lib/store-assets";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";

const featured = locations.slice(0, 3);
const menuTeaser = [
  {
    slug: "siyah-cay",
    title: "Black Tea",
    titleTr: "Siyah Çay",
    description: "Rize and Lazika black tea classics for daily brewing and special tables.",
    descriptionTr: "Günlük demleme ve özel sofralar için Rize ve Lazika siyah çayları.",
    image: "/images/siyah-çaylar.webp",
  },
  {
    slug: "yesil-cay",
    title: "Green Tea",
    titleTr: "Yeşil Çay",
    description: "Handmade green teas and aromatic Lazika blends.",
    descriptionTr: "El emeği yeşil çaylar ve Lazika'nın aromatik harmanları.",
    image: "/images/yeşil-çaylar.webp",
  },
  {
    slug: "bitki-cayi",
    title: "Herbal Tea",
    titleTr: "Bitki Çayı",
    description: "Herbal blends for different moments of the day.",
    descriptionTr: "Günün farklı anlarına eşlik eden bitki çayı harmanları.",
    image: "/images/bitki-çayları.webp",
  },
  {
    slug: "hediyelik",
    title: "Tea Gifts",
    titleTr: "Hediyelik",
    description: "Gift-ready Lazika teas, curated boxes, and special sets.",
    descriptionTr: "Sevdiklerinize götürebileceğiniz Lazika çayları, kutular ve özel setler.",
    image: "/images/hediyelik-çaylar.webp",
  },
  {
    slug: "cafe-lezzetleri",
    title: "Café Service",
    titleTr: "Kafe Lezzetleri",
    description: "Fresh tea service, sandwiches, sweets, and coffee served only in our cafés.",
    descriptionTr: "Taze çay servisi, sandviçler, tatlılar ve sadece kafelerde sunduğumuz kahveler.",
    image: "/images/çayın-yanında.webp",
  },
];

export default function HomePage() {
  const { locale, t } = useLocale();
  const menuScrollerRef = useRef<HTMLUListElement>(null);
  const [canMenuScrollLeft, setCanMenuScrollLeft] = useState(false);
  const [canMenuScrollRight, setCanMenuScrollRight] = useState(false);
  const updateMenuScrollState = () => {
    const scroller = menuScrollerRef.current;
    if (!scroller) return;
    setCanMenuScrollLeft(scroller.scrollLeft > 4);
    setCanMenuScrollRight(scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 4);
  };

  useEffect(() => {
    updateMenuScrollState();
    const scroller = menuScrollerRef.current;
    if (!scroller) return;
    const resizeObserver = new ResizeObserver(updateMenuScrollState);
    resizeObserver.observe(scroller);
    scroller.addEventListener("scroll", updateMenuScrollState, { passive: true });
    return () => {
      resizeObserver.disconnect();
      scroller.removeEventListener("scroll", updateMenuScrollState);
    };
  }, []);

  const scrollMenu = (direction: "previous" | "next") => {
    const scroller = menuScrollerRef.current;
    const firstCard = scroller?.querySelector("li");
    if (!scroller || !firstCard) return;
    const gap = Number.parseFloat(window.getComputedStyle(scroller).columnGap || "0");
    const distance = firstCard.getBoundingClientRect().width + gap;
    scroller.scrollBy({ left: direction === "next" ? distance : -distance, behavior: "smooth" });
  };

  return (
    <main id="main">
      <HeroSection
        title={t.home.heroTitle}
        statement={t.home.heroStatement}
        imageSrc={storeAssets.teaHero}
        imageAlt="Lazika tea products and tea leaves"
        videoSrc="/videos/home-hero.m4v"
        actionsOnly
        primaryCta={{ label: t.home.heroPrimary, href: "/cafes" }}
        secondaryCta={{ label: t.home.heroSecondary, href: "https://lazika.com.tr" }}
      />

      <CafeExperienceSection />

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {t.home.menuEyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                {t.home.menuTitle}
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                {t.home.menuText}
              </p>
            </div>
            <Link
              href="/menu"
              className="inline-flex h-12 min-h-11 shrink-0 items-center justify-center rounded-full border border-border bg-background px-6 text-base font-medium transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {t.home.viewMenu}
            </Link>
          </div>
          <div className="relative mt-12">
            <button
              type="button"
              onClick={() => scrollMenu("previous")}
              disabled={!canMenuScrollLeft}
              className="absolute left-2 top-[42%] z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-lg backdrop-blur transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-35 sm:-left-5"
              aria-label={locale === "tr" ? "Önceki menü kartları" : "Previous menu cards"}
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scrollMenu("next")}
              disabled={!canMenuScrollRight}
              className="absolute right-2 top-[42%] z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-lg backdrop-blur transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-35 sm:-right-5"
              aria-label={locale === "tr" ? "Sonraki menü kartları" : "Next menu cards"}
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          <ul
            ref={menuScrollerRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {menuTeaser.map((cat) => (
              <li
                key={cat.slug}
                className="min-w-0 shrink-0 snap-start basis-full sm:basis-[calc((100%_-_1rem)/2)] lg:basis-[calc((100%_-_2rem)/3)]"
              >
                <Card className="h-full overflow-hidden border-border/90">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={cat.image}
                      alt={`${cat.title} at Cafe Lazika`}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 33vw, 50vw"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="font-heading text-xl">{locale === "tr" ? cat.titleTr : cat.title}</CardTitle>
                    <CardDescription className="text-base">
                      {locale === "tr" ? cat.descriptionTr : cat.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/30 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {t.home.locationsEyebrow}
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">{t.home.locationsTitle}</h2>
              <p className="mt-3 text-muted-foreground">
                {t.home.locationsText}
              </p>
            </div>
            <Link
              href="/cafes"
              className={cn(
                "inline-flex h-12 min-h-11 shrink-0 items-center justify-center rounded-full border border-border bg-background px-6 text-base font-medium transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              )}
            >
              {t.home.allCafes}
            </Link>
          </div>
          <ul className="mt-10 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((loc) => (
              <li key={loc.id} className="flex">
                <LocationCard location={loc} className="w-full" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        eyebrow={t.home.ctaEyebrow}
        title={t.home.ctaTitle}
        description={t.home.ctaText}
        primary={{ label: t.home.ctaPrimary, href: "/franchise#franchise-application" }}
        secondary={{ label: t.home.ctaSecondary, href: "/franchise#why-us" }}
        variant="dark"
      />

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {t.home.socialEyebrow}
            </p>
            <h2 className="mt-3 font-heading text-3xl font-semibold sm:text-4xl">{t.home.socialTitle}</h2>
          </div>
          <ImageGrid images={instagramGridImages} />
        </div>
      </section>

      <NewsletterSignup />
    </main>
  );
}
