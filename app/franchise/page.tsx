import type { Metadata } from "next";
import Link from "next/link";
import { Award, Boxes, GraduationCap, LineChart, MapPinned, Palette, Megaphone } from "lucide-react";
import { FAQAccordion } from "@/components/faq-accordion";
import { FranchiseApplicationForm } from "@/components/franchise-application-form";
import { FranchiseBenefitCard } from "@/components/franchise-benefit-card";
import { FranchiseTimeline } from "@/components/franchise-timeline";
import { HeroSection } from "@/components/hero-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  franchiseBenefits,
  franchiseFaqs,
  franchiseModels,
  franchiseTimeline,
  idealPartnerTraits,
} from "@/lib/brand-data";
import { FranchiseStickyCta } from "@/components/franchise-sticky-cta";

const icons = [Award, LineChart, GraduationCap, Palette, Boxes, Megaphone, MapPinned];

export const metadata: Metadata = {
  title: "Franchise",
  description: "Partner with Cafe Lazika—training, design, supply chain, and marketing support for serious operators.",
};

export default function FranchisePage() {
  return (
    <main id="main" className="pb-24 md:pb-0">
      <HeroSection
        title="Open a Cafe Lazika in your city."
        statement="We franchise with operators who care about craft, culture, and the long arc of a neighborhood brand."
        imageSrc="/images/istanbul7.jpg"
        imageAlt="Cafe Lazika bar and guests"
        primaryCta={{ label: "Start franchise application", href: "#franchise-application" }}
        secondaryCta={{ label: "Download overview", href: "/contact" }}
      />

      <section id="why-us" className="border-y border-border bg-card py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="max-w-2xl font-heading text-3xl font-semibold sm:text-4xl md:text-5xl">
            Why franchise with us
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            You bring local leadership; we bring systems that protect the guest experience while letting each café feel
            personal.
          </p>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {franchiseBenefits.map((b, i) => (
              <FranchiseBenefitCard
                key={b.title}
                title={b.title}
                description={b.description}
                icon={<IconFor index={i} />}
                delay={i * 0.04}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Franchise models</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">Choose the stage that fits your trade zone and capital plan.</p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {franchiseModels.map((m) => (
              <li key={m.title}>
                <Card className="h-full border-border bg-card">
                  <CardHeader>
                    <CardTitle className="font-heading text-xl">{m.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{m.description}</p>
                    <p className="mt-4 text-sm font-medium text-foreground">{m.footnote}</p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/30 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 sm:px-6">
          <div>
            <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Ideal partner</h2>
            <ul className="mt-6 space-y-3 text-muted-foreground">
              {idealPartnerTraits.map((t) => (
                <li key={t} className="flex gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="font-heading text-xl">Investment range</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-muted-foreground">
              <p>
                Indicative totals span <strong className="text-foreground">USD $250k–$650k</strong> depending on format,
                capex, and local construction costs.
              </p>
              <p>Itemized figures arrive after market review, layout approval, and vendor bids—no surprises late in process.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Process timeline</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">Six calm gates from hello to opening day support.</p>
          <div className="mt-12">
            <FranchiseTimeline steps={franchiseTimeline} />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-center font-heading text-3xl font-semibold sm:text-4xl">Franchise FAQ</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
            Answers to common questions from investors and multi-unit owners.
          </p>
          <div className="mt-10">
            <FAQAccordion items={franchiseFaqs} />
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <FranchiseApplicationForm />
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Prefer email?{" "}
            <Link href="/contact" className="font-medium text-foreground underline-offset-4 hover:underline">
              Reach headquarters
            </Link>
            .
          </p>
        </div>
      </section>

      <FranchiseStickyCta />
    </main>
  );
}

function IconFor({ index }: { index: number }) {
  const Icon = icons[index % icons.length];
  return <Icon className="size-6" aria-hidden />;
}
