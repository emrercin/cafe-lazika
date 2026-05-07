"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { MenuCategoryData, MenuBadge } from "@/lib/brand-data";

const badgeCopy: Record<MenuBadge, string> = {
  vegan: "Vegan",
  "gluten-free": "Gluten-free",
  nuts: "Contains nuts",
  bestseller: "Bestseller",
};

export function MenuCategory({ category, index = 0 }: { category: MenuCategoryData; index?: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id={category.slug}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      className="scroll-mt-36"
      aria-labelledby={`heading-${category.slug}`}
    >
      <div className="mb-8 max-w-2xl">
        <h2 id={`heading-${category.slug}`} className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          {category.title}
        </h2>
        <p className="mt-3 text-lg text-muted-foreground">{category.description}</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {category.items.map((item) => (
          <li key={item.name}>
            <Card className="h-full border-border/80 bg-card transition hover:border-accent/40 hover:shadow-md">
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-start gap-2">
                  <CardTitle className="text-lg">{item.name}</CardTitle>
                </div>
                {item.badges && item.badges.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.badges.map((b) => (
                      <Badge
                        key={b}
                        variant={b === "bestseller" ? "default" : "secondary"}
                        className="text-[0.65rem] font-semibold uppercase tracking-wide"
                      >
                        {badgeCopy[b]}
                      </Badge>
                    ))}
                  </div>
                ) : null}
              </CardHeader>
              <CardContent className="pt-0">
                <CardDescription className="text-base leading-relaxed">{item.description}</CardDescription>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </motion.section>
  );
}
