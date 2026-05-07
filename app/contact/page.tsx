import type { Metadata } from "next";
import Link from "next/link";
import { HeroSection } from "@/components/hero-section";
import { GeneralContactForm } from "@/components/general-contact-form";
import { hqInfo, socialLinks } from "@/lib/brand-data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Cafe Lazika headquarters or start a franchise conversation.",
};

export default function ContactPage() {
  return (
    <main id="main">
      <HeroSection
        compact
        title="We read every message."
        statement="Partnerships, press, and heartfelt guest notes all land with the same care."
        imageSrc="/images/istanbul6.jpg"
        imageAlt="Cafe Lazika counter"
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:py-20">
        <div className="space-y-8">
          <GeneralContactForm />
          <div className="rounded-2xl border border-border bg-primary p-6 text-primary-foreground sm:p-8">
            <h2 className="font-heading text-xl font-semibold">Franchise inquiries</h2>
            <p className="mt-2 text-sm text-primary-foreground/85">
              Ready to talk cap-ex, territories, and timelines? Skip the general inbox and go straight to the franchise
              application.
            </p>
            <Link
              href="/franchise#franchise-application"
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-secondary px-6 text-sm font-medium text-secondary-foreground transition hover:bg-secondary/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Franchise application
            </Link>
          </div>
        </div>

        <aside className="space-y-8 lg:pt-2">
          <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="font-heading text-xl font-semibold">Headquarters</h2>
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
                  className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {hqInfo.email}
                </a>
              </p>
            </address>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 className="font-heading text-xl font-semibold">Social</h2>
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

          <div
            className="flex min-h-[200px] items-center justify-center rounded-2xl border border-dashed border-border bg-muted/40 text-sm text-muted-foreground"
            role="img"
            aria-label="Map placeholder"
          >
            Map placeholder
          </div>
        </aside>
      </div>
    </main>
  );
}
