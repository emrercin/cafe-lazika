import { SectionReveal } from "@/components/sections/section-reveal";

type StorySectionProps = {
  title: string;
  body: string;
};

export function StorySection({ title, body }: StorySectionProps) {
  return (
    <section id="story" className="px-6 py-20 md:px-10">
      <SectionReveal className="mx-auto w-full max-w-5xl rounded-3xl border border-border/60 bg-card p-10 shadow-sm">
        <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Brand Story</p>
        <h2 className="mt-4 font-heading text-3xl leading-tight md:text-5xl">{title}</h2>
        <p className="mt-6 max-w-3xl text-base text-muted-foreground md:text-lg">{body}</p>
      </SectionReveal>
    </section>
  );
}
