"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cafeShowcaseThemes } from "@/lib/brand-data";
import { useLocale } from "@/lib/locale-context";

export function CafeExperienceSection() {
  const { locale } = useLocale();
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const trCards = [
    ["Sıcak bir mekan", "Rahat oturma alanları, doğal dokular ve acele ettirmeyen bir atmosfer."],
    ["İyi çay, taze servis", "Lazika çaylarının yanına kafede hazırlanan içecekler ve günlük lezzetler."],
    ["Rahat masalar", "Arkadaş buluşmaları, kısa molalar ve sakin çalışma saatleri için konforlu alanlar."],
    ["Al-götür kolaylığı", "Yoğun günlerde hızlıca alabileceğiniz kahve, çay ve atıştırmalıklar."],
    ["Mahalle hissi", "Müdavimlerini tanıyan, bulunduğu semtle bağ kuran sıcak bir kafe deneyimi."],
  ];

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
  }, []);

  const scrollCards = (direction: "previous" | "next") => {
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
    <section className="border-y border-border bg-card py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {locale === "tr" ? "Deneyim" : "The experience"}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {locale === "tr"
              ? "Lazika çayları, günlük lezzetler ve rahatça oturulacak sıcak bir mekan."
              : "Lazika teas, daily food, and a warm café room with space to settle in."}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {locale === "tr"
              ? "Cafe Lazika'da amaç çok basit: taze demlenen Lazika çayları, günlük lezzetler ve kendinizi rahat hissedeceğiniz bir ortam. Kahve de bu kafe deneyiminin içinde, online mağazanın değil."
              : "We design every Lazika around freshly brewed tea, honest ingredients, and a room that feels easy to return to. Coffee belongs to the in-café experience; the online store stays focused on Lazika teas."}
          </p>
        </div>

        <div className="relative mt-14">
          <button
            type="button"
            onClick={() => scrollCards("previous")}
            disabled={!canScrollLeft}
            className="absolute left-2 top-[42%] z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-lg backdrop-blur transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-35 sm:-left-5"
            aria-label={locale === "tr" ? "Önceki deneyim kartları" : "Previous experience cards"}
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => scrollCards("next")}
            disabled={!canScrollRight}
            className="absolute right-2 top-[42%] z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-lg backdrop-blur transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-35 sm:-right-5"
            aria-label={locale === "tr" ? "Sonraki deneyim kartları" : "Next experience cards"}
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>

          <ul
            ref={scrollerRef}
            className="flex snap-x snap-mandatory list-none gap-8 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {cafeShowcaseThemes.map((item, index) => (
              <li
                key={item.title}
                className="min-w-0 shrink-0 snap-start basis-full sm:basis-[calc((100%_-_2rem)/2)] lg:basis-[calc((100%_-_4rem)/3)]"
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background shadow-sm transition hover:border-accent/30 hover:shadow-md">
                  <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.02]"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-heading text-xl font-semibold text-foreground">
                      {locale === "tr" ? trCards[index]?.[0] ?? item.title : item.title}
                    </h3>
                    <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                      {locale === "tr" ? trCards[index]?.[1] ?? item.description : item.description}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
