import { ArrowRight, Coffee } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { SiteStat } from "@/lib/site-content";
import { SectionReveal } from "@/components/sections/section-reveal";

type HeroSectionProps = {
  name: string;
  tagline: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
  stats: SiteStat[];
};

export function HeroSection(props: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden px-6 pt-28 pb-20 md:px-10">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(196,149,86,0.2),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(60,39,20,0.4),transparent_30%)]" />
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <SectionReveal>
          <Badge className="mb-6 rounded-full bg-accent px-4 py-1 text-xs tracking-wide text-accent-foreground">
            {props.tagline}
          </Badge>
          <h1 className="font-heading text-4xl leading-tight md:text-6xl">{props.headline}</h1>
          <p className="mt-6 max-w-xl text-base text-muted-foreground md:text-lg">{props.subheadline}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground transition hover:bg-primary/85"
            >
              {props.primaryCta}
              <ArrowRight className="ml-2 size-4" />
            </a>
            <a
              href="#franchise"
              className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-background px-8 text-sm font-medium transition hover:bg-muted"
            >
              {props.secondaryCta}
            </a>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <div className="rounded-3xl border border-border/60 bg-card/90 p-8 shadow-xl backdrop-blur">
            <div className="mb-8 flex items-center gap-3">
              <Coffee className="size-5 text-primary" />
              <span className="font-medium">{props.name}</span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {props.stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-border/60 bg-background/70 p-4"
                >
                  <p className="text-2xl font-semibold">{item.value}</p>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
