"use client";

import { motion, useReducedMotion } from "framer-motion";

type Step = { step: number; title: string; detail: string };

export function FranchiseTimeline({ steps }: { steps: readonly Step[] }) {
  const reduceMotion = useReducedMotion();

  return (
    <ol className="relative mx-auto max-w-3xl space-y-0 border-l border-border pl-8">
      {steps.map((s, i) => (
        <motion.li
          key={s.step}
          initial={reduceMotion ? false : { opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
          className="relative pb-12 last:pb-0"
        >
          <span className="absolute -left-[41px] flex size-8 items-center justify-center rounded-full border-2 border-accent bg-background text-sm font-bold text-foreground">
            {s.step}
          </span>
          <h3 className="font-heading text-lg font-semibold text-foreground">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.detail}</p>
        </motion.li>
      ))}
    </ol>
  );
}
