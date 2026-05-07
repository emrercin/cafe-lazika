"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type HeroSectionProps = {
  title: string;
  statement: string;
  imageSrc: string;
  imageAlt: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  /** When true, use a shorter min-height for inner pages */
  compact?: boolean;
};

export function HeroSection({
  title,
  statement,
  imageSrc,
  imageAlt,
  primaryCta,
  secondaryCta,
  compact,
}: HeroSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-stone-900">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-900/55 to-stone-900/25"
        aria-hidden
      />
      <div
        className={cn(
          "relative mx-auto flex max-w-6xl flex-col justify-end px-4 pb-14 pt-32 sm:px-6 sm:pb-16 sm:pt-40",
          compact ? "min-h-[55vh]" : "min-h-[88vh] min-h-[88svh]",
        )}
      >
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl text-primary-foreground"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Cafe Lazika
          </p>
          <h1 className="mt-4 font-heading text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-200 sm:text-lg">
            {statement}
          </p>
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {primaryCta ? (
                <Link
                  href={primaryCta.href}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-12 min-h-11 justify-center rounded-full px-8 text-base",
                  )}
                >
                  {primaryCta.label}
                </Link>
              ) : null}
              {secondaryCta ? (
                <Link
                  href={secondaryCta.href}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-12 min-h-11 justify-center rounded-full border-stone-400/60 bg-stone-950/20 px-8 text-base text-stone-50 backdrop-blur-sm hover:bg-stone-950/35 hover:text-white",
                  )}
                >
                  {secondaryCta.label}
                </Link>
              ) : null}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
