"use client";

import Link from "next/link";
import { HeroSection } from "@/components/hero-section";
import { GeneralContactForm } from "@/components/general-contact-form";
import { hqInfo, socialLinks } from "@/lib/brand-data";
import { useLocale } from "@/lib/locale-context";
import { storeAssets } from "@/lib/store-assets";

export function ContactPageClient() {
  const { t } = useLocale();

  return (
    <main id="main">
      <HeroSection
        compact
        title={t.contact.heroTitle}
        statement={t.contact.heroStatement}
        imageSrc={storeAssets.imece}
        imageAlt="Lazika local production and tea community"
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:py-20">
        <div className="space-y-8">
          <GeneralContactForm />
          <div className="rounded-xl border border-border bg-primary p-6 text-primary-foreground sm:p-8">
            <h2 className="font-heading text-xl font-semibold">{t.contact.franchiseTitle}</h2>
            <p className="mt-2 text-sm text-primary-foreground/85">{t.contact.franchiseText}</p>
            <Link
              href="/franchise#franchise-application"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-secondary px-6 text-sm font-medium text-secondary-foreground transition hover:bg-secondary/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {t.contact.franchiseCta}
            </Link>
          </div>
        </div>

        <aside className="space-y-8 lg:pt-2">
          <section className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <h2 className="font-heading text-xl font-semibold">{t.contact.headquarters}</h2>
            <address className="mt-4 not-italic text-muted-foreground">
              <p className="font-medium text-foreground">{hqInfo.name}</p>
              {hqInfo.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <p className="mt-4">
                <a
                  href={hqInfo.phoneHref}
                  className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {hqInfo.phoneDisplay}
                </a>
              </p>
              <p className="mt-1">
                <a
                  href={`mailto:${hqInfo.email}`}
                  className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {hqInfo.email}
                </a>
              </p>
            </address>
          </section>

          <section className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <h2 className="font-heading text-xl font-semibold">{t.contact.social}</h2>
            <ul className="mt-4 space-y-2">
              {socialLinks.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </main>
  );
}
