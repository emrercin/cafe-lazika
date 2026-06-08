"use client";

import Image from "next/image";
import { HeroSection } from "@/components/hero-section";
import { useLocale } from "@/lib/locale-context";
import { storeAssets } from "@/lib/store-assets";

export function AboutPageClient() {
  const { t } = useLocale();

  return (
    <main id="main">
      <HeroSection
        compact
        title={t.about.heroTitle}
        statement={t.about.heroStatement}
        imageSrc={storeAssets.aboutSecondSlide}
        imageAlt="Lazika tea visuals from the Hakkımızda store slider"
      />

      <section className="border-b border-border bg-background py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div>
            <h2 className="font-heading text-3xl font-semibold sm:text-4xl">{t.about.storyTitle}</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              {t.about.storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:sticky lg:top-28">
            {[
              { src: storeAssets.greenTeaStill, alt: "Lazika green tea production" },
              { src: storeAssets.imece, alt: "Lazika local production and community work" },
            ].map((image) => (
              <div key={image.src} className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(min-width: 1024px) 260px, 50vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#16130f] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-xl border border-white/15 bg-black shadow-[0_28px_80px_-28px_rgba(0,0,0,0.8)]">
            <video
              className="aspect-video w-full object-cover"
              controls
              playsInline
              preload="metadata"
              poster={storeAssets.aboutGarden}
            >
              <source src="/videos/lazika-story.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      <section className="bg-card py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">{t.about.valuesTitle}</h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-3">
            {t.about.values.map((v) => (
              <li key={v.title} className="rounded-xl border border-border bg-background p-6">
                <h3 className="font-heading text-xl font-semibold">{v.title}</h3>
                <p className="mt-3 text-muted-foreground">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

    </main>
  );
}
