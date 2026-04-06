import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { FranchiseBlock } from "@/lib/site-content";
import { SectionReveal } from "@/components/sections/section-reveal";

type FranchiseSectionProps = {
  items: FranchiseBlock[];
};

export function FranchiseSection({ items }: FranchiseSectionProps) {
  return (
    <section id="franchise" className="px-6 py-20 md:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <SectionReveal className="mb-10">
          <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Franchise Value</p>
          <h2 className="mt-4 font-heading text-3xl leading-tight md:text-5xl">
            Built for premium guest experience and operational confidence.
          </h2>
        </SectionReveal>
        <div className="grid gap-5 md:grid-cols-2">
          {items.map((item, index) => (
            <SectionReveal key={item.title} delay={index * 0.08}>
              <Card className="h-full rounded-3xl border-border/70 bg-card/90 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">{item.description}</CardContent>
              </Card>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
