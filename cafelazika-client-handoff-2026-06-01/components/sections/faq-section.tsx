import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FAQItem } from "@/lib/site-content";
import { SectionReveal } from "@/components/sections/section-reveal";

type FAQSectionProps = {
  faqs: FAQItem[];
};

export function FAQSection({ faqs }: FAQSectionProps) {
  return (
    <section id="faq" className="px-6 py-20 md:px-10">
      <div className="mx-auto w-full max-w-4xl">
        <SectionReveal className="mb-8">
          <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">FAQ</p>
          <h2 className="mt-4 font-heading text-3xl leading-tight md:text-5xl">
            Common franchise questions, answered.
          </h2>
        </SectionReveal>
        <SectionReveal delay={0.1}>
          <Accordion className="w-full rounded-3xl border border-border/70 bg-card/90 p-6">
            {faqs.map((item, index) => (
              <AccordionItem value={`faq-${index}`} key={item.question} className="border-border/70">
                <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </SectionReveal>
      </div>
    </section>
  );
}
