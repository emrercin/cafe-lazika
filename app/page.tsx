"use client";

import { useEffect, useMemo, useState } from "react";
import { ContactSection } from "@/components/sections/contact-section";
import { ImageMarquee } from "@/components/image-marquee";
import { SiteHeader } from "@/components/site-header";
import {
  istanbulCarouselImages,
  productCollectionItems,
  rizeCarouselImages,
} from "@/lib/site-images";
import { copyByLocale, type Locale } from "@/lib/translations";

const primaryVideoSource = {
  src: "/videos/hero-flower.mp4",
  poster: "/images/istanbul1.jpg",
} as const;

export default function Home() {
  const [locale, setLocale] = useState<Locale>("tr");
  const copy = useMemo(() => copyByLocale[locale], [locale]);

  useEffect(() => {
    document.documentElement.lang = locale === "tr" ? "tr" : "en";
  }, [locale]);

  const rizeMarqueeItems = useMemo(
    () =>
      rizeCarouselImages.map((img, i) => ({
        src: img.src,
        alt: `Cafe Lazika Rize — ${i + 1}`,
      })),
    [],
  );

  const istanbulMarqueeItems = useMemo(
    () =>
      istanbulCarouselImages.map((img, i) => ({
        src: img.src,
        alt:
          locale === "tr"
            ? `Cafe Lazika İstanbul — ${i + 1}`
            : `Cafe Lazika Istanbul — ${i + 1}`,
      })),
    [locale],
  );

  const productMarqueeItems = useMemo(
    () =>
      productCollectionItems.map((item) => ({
        src: item.src,
        alt: locale === "tr" ? item.titleTr : item.titleEn,
        caption: locale === "tr" ? item.titleTr : item.titleEn,
        href: item.collectionHref,
        linkAriaLabel:
          locale === "tr"
            ? `${item.titleTr} — lazika.com.tr koleksiyonunu yeni sekmede aç`
            : `Open ${item.titleEn} collection on lazika.com.tr in a new tab`,
      })),
    [locale],
  );
  const sideVideoCopy = useMemo(
    () => ({
      leftTitle: locale === "tr" ? "İstanbul Şubesi Atmosferi" : "Istanbul Branch Atmosphere",
      leftBody:
        locale === "tr"
          ? "Taze demlenmiş çayların ve sıcak sohbetlerin ritmini keşfet."
          : "Discover the rhythm of fresh tea and warm conversations.",
      rightTitle: locale === "tr" ? "Rize'den Gelen İlham" : "Inspiration From Rize",
      rightBody:
        locale === "tr"
          ? "Karadeniz'in doğasından ilham alan tatlar ve doğal deneyim."
          : "Flavors inspired by the Black Sea and a natural tea experience.",
    }),
    [locale],
  );

  return (
    <div id="cafelazika-liquid-snapshot" className="min-h-screen bg-[#f3f1e8] text-[#2b3e1e]">
      <SiteHeader locale={locale} onLocaleChange={setLocale} />

      <main className="relative z-0">
        <section className="relative overflow-hidden bg-black">
          <div className="relative min-h-[100svh] overflow-hidden">
            <video
              className="absolute inset-0 h-full w-full object-cover object-center"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={primaryVideoSource.poster}
              aria-hidden
              src={primaryVideoSource.src}
            >
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/40 to-black/65" aria-hidden />
            <div className="relative z-10 flex min-h-[100svh] items-end px-6 pb-12 pt-28 md:px-10 md:pb-16 md:pt-36">
              <div className="max-w-3xl text-white" data-liquid-dynamic>
                <h1 className="font-heading text-3xl leading-tight drop-shadow-[0_8px_30px_rgba(0,0,0,0.55)] md:text-5xl">
                  {copy.heroTagline}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 md:text-xl">
                  {copy.heroIntro}
                </p>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-[1920px]">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative min-h-[34svh] overflow-hidden md:min-h-[40svh]">
                <video
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  poster="/images/rize2.avif"
                  aria-hidden
                  src={primaryVideoSource.src}
                >
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60" aria-hidden />
                <div className="relative z-10 flex min-h-[34svh] items-end p-6 md:min-h-[40svh]">
                  <div className="max-w-xl text-white" data-liquid-dynamic>
                    <h2 className="font-heading text-2xl drop-shadow-[0_8px_30px_rgba(0,0,0,0.55)] md:text-3xl">
                      {sideVideoCopy.leftTitle}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-white/90 md:text-base">
                      {sideVideoCopy.leftBody}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[34svh] overflow-hidden md:min-h-[40svh]">
                <video
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  poster="/images/rize6.avif"
                  aria-hidden
                  src={primaryVideoSource.src}
                >
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60" aria-hidden />
                <div className="relative z-10 flex min-h-[34svh] items-end p-6 md:min-h-[40svh]">
                  <div className="max-w-xl text-white" data-liquid-dynamic>
                    <h2 className="font-heading text-2xl drop-shadow-[0_8px_30px_rgba(0,0,0,0.55)] md:text-3xl">
                      {sideVideoCopy.rightTitle}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-white/90 md:text-base">
                      {sideVideoCopy.rightBody}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#c8e3f3]">
          <div className="h-20 w-full bg-[radial-gradient(circle_at_20%_20%,#ffd37a_0_15%,transparent_17%),radial-gradient(circle_at_55%_40%,#a7d06b_0_12%,transparent_14%),radial-gradient(circle_at_80%_55%,#f09c4e_0_14%,transparent_16%)]" />
        </section>

        <section className="relative overflow-hidden bg-[#c8e3f3]">
          <div
            className="pointer-events-none absolute inset-0 opacity-90 motion-reduce:animate-none hero-mesh"
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24">
            <h1 className="font-heading text-3xl text-[#4f7527] md:text-5xl">{copy.heroTagline}</h1>
            <p className="mt-6 max-w-4xl text-lg leading-relaxed text-[#375224] md:text-xl">
              {copy.heroIntro}
            </p>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#375224] md:text-lg">
              {copy.heroFresh}
            </p>
            <a
              href="#basvuru"
              className="group mt-8 inline-flex rounded-full bg-[#5c7f2f] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_24px_-6px_rgba(60,90,35,0.55)] ring-1 ring-white/25 transition hover:-translate-y-0.5 hover:bg-[#4f6e28] hover:shadow-[0_14px_32px_-8px_rgba(60,90,35,0.5)] active:translate-y-0 motion-reduce:transform-none"
            >
              <span className="relative">{copy.heroCta}</span>
            </a>
          </div>
          <div className="h-20 w-full bg-[radial-gradient(circle_at_20%_20%,#ffd37a_0_15%,transparent_17%),radial-gradient(circle_at_55%_40%,#a7d06b_0_12%,transparent_14%),radial-gradient(circle_at_80%_55%,#f09c4e_0_14%,transparent_16%)]" />
        </section>

        <section className="bg-[#eef5df] px-6 py-16 md:px-10">
          <div className="mx-auto max-w-3xl space-y-14">
            <div>
              <h2 className="font-heading text-3xl text-[#4f7527] md:text-4xl">{copy.storyTastyTitle}</h2>
              <p className="mt-4 text-lg leading-relaxed text-[#3f5330]">{copy.storyTastyText}</p>
            </div>
            <div>
              <h2 className="font-heading text-3xl text-[#4f7527] md:text-4xl">{copy.storyTeaTitle}</h2>
              <p className="mt-4 text-lg leading-relaxed text-[#3f5330]">{copy.storyTeaText}</p>
            </div>
            <div>
              <h2 className="font-heading text-3xl text-[#4f7527] md:text-4xl">{copy.storyRegionalTitle}</h2>
              <p className="mt-4 text-lg leading-relaxed text-[#3f5330]">{copy.storyRegionalText}</p>
            </div>
          </div>
        </section>

        <section id="istanbul" className="bg-[#f3f1e8] px-6 py-16 md:px-10">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="font-heading text-4xl text-[#4f7527] md:text-5xl">{copy.menu.istanbul}</h2>
            <p className="mt-4 text-2xl font-bold text-[#2b3e1e]">{copy.istanbulTitle}</p>
            <p className="mx-auto mt-4 max-w-3xl text-[#4f5f3f]">{copy.istanbulText}</p>
          </div>
          <div className="relative left-1/2 mt-10 w-screen max-w-none -translate-x-1/2 overflow-hidden px-4 md:px-8">
            <ImageMarquee
              items={istanbulMarqueeItems}
              objectPosition="bottom"
              ariaLabel={locale === "tr" ? "İstanbul şubesi görselleri" : "Istanbul branch photos"}
            />
          </div>
        </section>

        <section id="rize" className="bg-[#d8e8bd] px-6 py-16 md:px-10">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-heading text-4xl text-[#4f7527] md:text-5xl">{copy.menu.rize}</h2>
            <p className="mt-3 text-xl font-semibold text-[#2b3e1e]">{copy.rizeTitle}</p>
            <p className="mt-5 text-lg leading-relaxed text-[#3f5330]">{copy.rizeText}</p>
            <p className="mt-6 text-base text-[#3f5330]">
              {copy.rizeInstagramLead}{" "}
              <a
                href={copy.rizeInstagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#4f7527] underline underline-offset-4 transition hover:opacity-80"
              >
                {copy.rizeInstagramHandle}
              </a>
            </p>
          </div>
          <div className="relative left-1/2 mt-10 w-screen max-w-none -translate-x-1/2 overflow-hidden px-4 md:px-8">
            <ImageMarquee
              items={rizeMarqueeItems}
              ariaLabel={locale === "tr" ? "Rize şubesi görselleri" : "Rize branch photos"}
            />
          </div>
        </section>

        <section id="urunler" className="bg-[#f3f1e8] px-6 py-16 md:px-10">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-8 text-center font-heading text-4xl text-[#4f7527] md:text-5xl">
              {copy.urunlerTitle}
            </h2>
          </div>
          <div className="relative left-1/2 w-screen max-w-none -translate-x-1/2 overflow-hidden px-4 md:px-8">
            <ImageMarquee
              items={productMarqueeItems}
              secondsPerImage={3.5}
              ariaLabel={locale === "tr" ? "Ürün koleksiyonları" : "Product collections"}
            />
          </div>
        </section>

        <ContactSection
          applicationHeading={copy.applicationHeading}
          applicationBody={copy.applicationBody}
          applicationFooter={copy.applicationFooter}
          contactPhoneDisplay={copy.contactPhoneDisplay}
          contactPhoneHref={copy.contactPhoneHref}
          contactEmails={copy.contactEmails}
          title={copy.formTitle}
          subtitle={copy.formSubtitle}
          consentLabel={copy.formLabels.consent}
          privacyHref="/privacy"
          labels={copy.formLabels}
          placeholders={copy.formPlaceholders}
          investmentOptions={copy.investmentLabels}
        />
      </main>

      <footer className="bg-[#5a7e2c] px-6 py-8 text-white md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm md:flex-row">
          <p>© {new Date().getFullYear()} Cafe Lazika</p>
          <p>{copy.footer}</p>
        </div>
      </footer>
    </div>
  );
}
