import type { Metadata } from "next";
import { HeroSection } from "@/components/hero-section";

export const metadata: Metadata = {
  title: "About",
  description: "The story, values, and craft behind Cafe Lazika.",
};

export default function AboutPage() {
  return (
    <main id="main">
      <HeroSection
        compact
        title="Born from slow mornings and honest tables."
        statement="Cafe Lazika started as a simple promise: specialty coffee that welcomes everyone—no pretense, no rush, just real hospitality."
        imageSrc="/images/rize5.avif"
        imageAlt="Coffee and pastries at Cafe Lazika"
      />

      <section className="border-b border-border bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Our story</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              We built Lazika around the rituals people actually keep: the early espresso before work, the afternoon
              pause with a book, the late cup shared with a friend. Each café is tuned to its block—same standards,
              different heartbeat.
            </p>
            <p>
              Ingredients are sourced with transparency, pastries are laminated in small batches, and our training teams
              obsess over texture, timing, and the micro-moments that make guests feel seen.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-card py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Values</h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              {
                title: "Warmth first",
                body: "Hospitality is a skill we train daily—eye contact, clean glass, confident answers.",
              },
              {
                title: "Craft with clarity",
                body: "We translate specialty sourcing into language anyone can understand and enjoy.",
              },
              {
                title: "Neighborhood belonging",
                body: "We design spaces where students, founders, and families share the same light.",
              },
            ].map((v) => (
              <li key={v.title} className="rounded-2xl border border-border bg-background p-6">
                <h3 className="font-heading text-xl font-semibold">{v.title}</h3>
                <p className="mt-3 text-muted-foreground">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/25 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-heading text-3xl font-semibold sm:text-4xl">Retail & online</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Beans, gifts, and pantry favorites live with our retail partner—this site is for the in-café experience and
            franchise conversations.
          </p>
        </div>
      </section>
    </main>
  );
}
