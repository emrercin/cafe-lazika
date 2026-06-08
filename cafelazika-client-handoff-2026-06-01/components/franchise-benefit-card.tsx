"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function FranchiseBenefitCard({
  title,
  description,
  icon,
  delay = 0,
}: {
  title: string;
  description: string;
  icon?: ReactNode;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay }}
      className="rounded-2xl border border-border bg-card p-6 shadow-sm transition hover:border-accent/35 hover:shadow-md"
    >
      {icon ? <div className="mb-3 text-accent">{icon}</div> : null}
      <h3 className="font-heading text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </motion.div>
  );
}
