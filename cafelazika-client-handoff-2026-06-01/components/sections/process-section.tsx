import { SectionReveal } from "@/components/sections/section-reveal";

type ProcessStep = {
  title: string;
  description: string;
};

type ProcessSectionProps = {
  steps: ProcessStep[];
};

export function ProcessSection({ steps }: ProcessSectionProps) {
  return (
    <section id="process" className="px-6 py-20 md:px-10">
      <div className="mx-auto w-full max-w-6xl">
        <SectionReveal className="mb-10">
          <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">How It Works</p>
          <h2 className="mt-4 font-heading text-3xl leading-tight md:text-5xl">
            A clear 4-step path from inquiry to launch.
          </h2>
        </SectionReveal>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <SectionReveal key={step.title} delay={index * 0.07}>
              <div className="grid gap-4 rounded-3xl border border-border/70 bg-card/80 p-6 md:grid-cols-[130px_1fr] md:items-start">
                <p className="text-sm font-semibold tracking-wide text-primary">
                  STEP {String(index + 1).padStart(2, "0")}
                </p>
                <div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-muted-foreground">{step.description}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
