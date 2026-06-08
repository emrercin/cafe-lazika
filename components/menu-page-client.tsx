"use client";

import { useMemo } from "react";
import Link from "next/link";
import { HeroSection } from "@/components/hero-section";
import { MenuCategory } from "@/components/menu-category";
import { shopifyMenuCategories, type ShopifyMenuCategory } from "@/lib/shopify-menu-data";
import { useLocale } from "@/lib/locale-context";
import { storeAssets } from "@/lib/store-assets";

const categoryCopy = {
  en: {
    "coffee-and-sandwiches": {
      title: "Café Coffee & Sandwiches",
      description: "Coffee and savory café staples served only at Cafe Lazika locations.",
    },
    "siyah-cay": {
      title: "Black Tea",
      description: "Rize and Lazika black tea classics, from daily brewing staples to special tins and blends.",
    },
    "yesil-cay": {
      title: "Green Tea",
      description: "Handmade green tea and aromatic green tea blends shaped by Lazika tea craft.",
    },
    "super-yesil-cay": {
      title: "Super Green Tea",
      description: "Functional green tea blends designed for focused daily rituals.",
    },
    "bitki-cayi": {
      title: "Herbal Tea",
      description: "Herbal blends for calm, energy, digestion, and everyday wellbeing.",
    },
    "kadin-cayi": {
      title: "Women’s Tea",
      description: "Botanical tea blends formulated for women’s daily rituals and life stages.",
    },
    "meyve-cayi": {
      title: "Fruit Tea",
      description: "Fruit-forward infusions built for warm cups and bright refreshment.",
    },
    "soguk-demleme-cay": {
      title: "Cold Brew Tea",
      description: "Cold brew tea sachets made for quick, clean, sugar-free refreshment.",
    },
    kurabiye: {
      title: "Cookies",
      description: "Cafe Lazika tea companions: cookies and small treats made for the cup beside them.",
    },
    hediyelik: {
      title: "Gifts",
      description: "Gift-ready Lazika products, curated tea boxes, and special-format tea selections.",
    },
    aksesuar: {
      title: "Accessories",
      description: "Handmade accessories and tea tools that complete the ritual.",
    },
    "dermo-lazika": {
      title: "Dermo Lazika",
      description: "Tea-inspired care products from the Dermo Lazika line.",
    },
  },
  tr: {
    "coffee-and-sandwiches": {
      title: "Kafe Kahveleri & Sandviçler",
      description: "Sadece Cafe Lazika şubelerinde servis edilen kahveler ve taze sandviçler.",
    },
    "siyah-cay": {
      title: "Siyah Çay",
      description: "Günlük demleme klasiklerinden özel kutulara Rize ve Lazika siyah çayları.",
    },
    "yesil-cay": {
      title: "Yeşil Çay",
      description: "Lazika'nın el emeğiyle hazırlanan yeşil çayları ve aromatik harmanları.",
    },
    "super-yesil-cay": {
      title: "Süper Yeşil Çay",
      description: "Günlük kullanıma uygun özel yeşil çay harmanları.",
    },
    "bitki-cayi": {
      title: "Bitki Çayı",
      description: "Günün farklı anlarına eşlik eden bitki çayı harmanları.",
    },
    "kadin-cayi": {
      title: "Kadın Çayı",
      description: "Kadınların farklı ihtiyaçları düşünülerek hazırlanan bitki çayı harmanları.",
    },
    "meyve-cayi": {
      title: "Meyve Çayı",
      description: "Sıcak ya da soğuk içilebilen meyveli çaylar.",
    },
    "soguk-demleme-cay": {
      title: "Soğuk Demleme Çay",
      description: "Pratik, ferah ve şekersiz soğuk demleme çaylar.",
    },
    kurabiye: {
      title: "Kurabiye",
      description: "Çayın yanına yakışan Cafe Lazika kurabiyeleri ve küçük lezzetler.",
    },
    hediyelik: {
      title: "Hediyelik",
      description: "Sevdiklerinize götürebileceğiniz özel Lazika çayları ve setleri.",
    },
    aksesuar: {
      title: "Aksesuar",
      description: "Çay keyfini tamamlayan el yapımı aksesuarlar ve yardımcı ürünler.",
    },
    "dermo-lazika": {
      title: "Dermo Lazika",
      description: "Dermo Lazika serisinden çaydan ilham alan bakım ürünleri.",
    },
  },
} as const;

const cafeItemCopy = {
  en: {
    "Lazika Espresso": {
      name: "Lazika Espresso",
      description: "A focused café classic with a rounded body and clean finish.",
    },
    "Fresh Latte": {
      name: "Fresh Latte",
      description: "Silky milk, balanced espresso, and a smooth everyday profile.",
    },
    "Cold Coffee": {
      name: "Cold Coffee",
      description: "Chilled coffee service for warm afternoons and long conversations.",
    },
    "Grilled Cheese Sandwich": {
      name: "Grilled Cheese Sandwich",
      description: "Warm, crisp, and made for the tea or coffee beside it.",
    },
    "Chicken Sandwich": {
      name: "Chicken Sandwich",
      description: "A fresh savory option for lunch breaks and café tables.",
    },
    "Seasonal Sandwich": {
      name: "Seasonal Sandwich",
      description: "Prepared with the day’s fresh ingredients at Cafe Lazika.",
    },
  },
  tr: {
    "Lazika Espresso": {
      name: "Lazika Espresso",
      description: "Dengeli içimli, yoğun aromalı klasik espresso.",
    },
    "Fresh Latte": {
      name: "Taze Latte",
      description: "Yumuşak içimli, sütlü klasik kahve.",
    },
    "Cold Coffee": {
      name: "Soğuk Kahve",
      description: "Ferah, dengeli ve gün boyu iyi giden soğuk kahve.",
    },
    "Grilled Cheese Sandwich": {
      name: "Izgara Peynirli Sandviç",
      description: "Çay ya da kahvenin yanında iyi giden sıcak ve çıtır bir sandviç.",
    },
    "Chicken Sandwich": {
      name: "Tavuklu Sandviç",
      description: "Öğle molası için pratik ve doyurucu bir seçenek.",
    },
    "Seasonal Sandwich": {
      name: "Mevsim Sandviç",
      description: "Cafe Lazika’da günün taze malzemeleriyle hazırlanır.",
    },
  },
} as const;

export function MenuPageClient() {
  const { locale, t } = useLocale();
  const categories = useMemo<ShopifyMenuCategory[]>(
    () =>
      shopifyMenuCategories.map((category) => {
        const localizedCategory = categoryCopy[locale][category.slug as keyof (typeof categoryCopy)[typeof locale]];
        return {
          ...category,
          title: localizedCategory?.title ?? category.title,
          description: localizedCategory?.description ?? category.description,
          items:
            category.slug === "coffee-and-sandwiches"
              ? category.items.map((item) => {
                  const localizedItem = cafeItemCopy[locale][item.name as keyof (typeof cafeItemCopy)[typeof locale]];
                  return localizedItem ? { ...item, ...localizedItem } : item;
                })
              : category.items,
        };
      }),
    [locale],
  );

  return (
    <main id="main">
      <HeroSection
        compact
        title={t.menuPage.heroTitle}
        statement={t.menuPage.heroStatement}
        imageSrc={storeAssets.greenTeaStill}
        imageAlt="Lazika green tea production"
      />

      <nav
        className="sticky top-[7rem] z-30 border-b border-border bg-background/95 py-3 backdrop-blur-md lg:top-[7.5rem]"
        aria-label={t.menuPage.navLabel}
      >
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 pb-1 sm:px-6">
          {categories.map((cat) => (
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
        {categories.map((category, index) => (
          <MenuCategory key={category.slug} category={category} index={index} />
        ))}
      </div>

      <section className="border-t border-border bg-secondary/35 py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-2xl font-semibold sm:text-3xl">{t.menuPage.shopTitle}</h2>
          <p className="mt-3 text-muted-foreground">{t.menuPage.shopText}</p>
          <Link
            href="https://lazika.com.tr/collections/all-products"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-12 min-h-11 items-center justify-center rounded-full bg-primary px-10 text-base font-medium text-primary-foreground transition hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {t.menuPage.shopCta}
          </Link>
        </div>
      </section>
    </main>
  );
}
