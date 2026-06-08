"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ShopifyMenuCategory } from "@/lib/shopify-menu-data";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/locale-context";

const tryPriceFormatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

export function MenuCategory({ category }: { category: ShopifyMenuCategory; index?: number }) {
  const { t } = useLocale();
  const categoryTotal = category.items.length;
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const showCarouselControls = category.items.length > 3;

  const updateScrollState = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    setCanScrollLeft(scroller.scrollLeft > 4);
    setCanScrollRight(scroller.scrollLeft + scroller.clientWidth < scroller.scrollWidth - 4);
  };

  useEffect(() => {
    updateScrollState();
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(scroller);
    scroller.addEventListener("scroll", updateScrollState, { passive: true });

    return () => {
      resizeObserver.disconnect();
      scroller.removeEventListener("scroll", updateScrollState);
    };
  }, [category.items.length]);

  const scrollProducts = (direction: "previous" | "next") => {
    const scroller = scrollerRef.current;
    const firstCard = scroller?.querySelector("li");
    if (!scroller || !firstCard) return;
    const gap = Number.parseFloat(window.getComputedStyle(scroller).columnGap || "0");
    const distance = firstCard.getBoundingClientRect().width + gap;
    scroller.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      id={category.slug}
      className="scroll-mt-36"
      aria-labelledby={`heading-${category.slug}`}
    >
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <h2 id={`heading-${category.slug}`} className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            {category.title}
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">{category.description}</p>
        </div>
        <Badge variant="outline" className="h-7 px-3 text-xs font-semibold uppercase tracking-[0.14em]">
          {categoryTotal} {t.menuPage.itemCount}
        </Badge>
      </div>

      <div className="relative">
        {showCarouselControls ? (
          <>
            <button
              type="button"
              onClick={() => scrollProducts("previous")}
              disabled={!canScrollLeft}
              className={cn(
                "absolute left-2 top-[42%] z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-lg backdrop-blur transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-35 sm:-left-5",
              )}
              aria-label={`${t.menuPage.previous} ${category.title}`}
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scrollProducts("next")}
              disabled={!canScrollRight}
              className="absolute right-2 top-[42%] z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-lg backdrop-blur transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-35 sm:-right-5"
              aria-label={`${t.menuPage.next} ${category.title}`}
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </>
        ) : null}

      <ul
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {category.items.map((item) => {
          const cardContent = (
            <>
                <div className="relative aspect-square overflow-hidden bg-secondary/40">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain p-6 transition duration-500 group-hover/product:scale-[1.035]"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                  {!item.available ? (
                    <span className="absolute left-3 top-3 rounded-full bg-background/95 px-3 py-1 text-xs font-semibold text-muted-foreground shadow-sm">
                      Sold out
                    </span>
                  ) : null}
                </div>
                <CardHeader className="border-t border-border/70 bg-card px-5 pb-3 pt-5">
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle className="font-sans text-[1.08rem] font-extrabold leading-snug text-foreground sm:text-lg">
                      {item.name}
                    </CardTitle>
                  </div>
                  {typeof item.price === "number" ? (
                    <p className="pt-1 text-sm font-semibold text-primary">
                      {t.menuPage.from} {tryPriceFormatter.format(item.price)}
                    </p>
                  ) : null}
                </CardHeader>
                <CardContent className="flex flex-1 flex-col px-5 pt-0">
                  <CardDescription className="text-base leading-relaxed">{item.description}</CardDescription>
                </CardContent>
            </>
          );

          return (
            <li
              key={item.name}
              className="min-w-0 shrink-0 snap-start basis-full sm:basis-[calc((100%_-_1rem)/2)] lg:basis-[calc((100%_-_2rem)/3)]"
            >
              <Card className="h-full border-border/80 bg-card pt-0 transition hover:border-accent/40 hover:shadow-md">
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group/product flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    aria-label={`${item.name} ${t.menuPage.productPage}`}
                  >
                    {cardContent}
                  </a>
                ) : (
                  <div className="group/product flex h-full flex-col">{cardContent}</div>
                )}
            </Card>
            </li>
          );
        })}
      </ul>
      </div>
    </section>
  );
}
