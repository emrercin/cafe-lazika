"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type Faq = { question: string; answer: string };

export function FAQAccordion({ items, id }: { items: readonly Faq[]; id?: string }) {
  return (
    <Accordion id={id} className="divide-y divide-border rounded-2xl border border-border bg-card px-2">
      {items.map((item, i) => (
        <AccordionItem key={item.question} value={`faq-${i}`} className="border-0">
          <AccordionTrigger className="px-4 py-4 text-left text-base hover:no-underline">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4 text-muted-foreground">{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
