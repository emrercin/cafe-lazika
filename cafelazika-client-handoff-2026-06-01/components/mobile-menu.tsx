"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import { navLinks } from "@/lib/brand-data";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/site-copy";

type MobileMenuProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  open: boolean;
  onClose: () => void;
};

const mobileCopy = {
  en: {
    apply: "Online Store",
    close: "Close menu",
    language: "Language",
    menu: "Menu",
  },
  tr: {
    apply: "Online Mağaza",
    close: "Menüyü kapat",
    language: "Dil seçimi",
    menu: "Menü",
  },
} satisfies Record<Locale, Record<string, string>>;

export function MobileMenu({ locale, onLocaleChange, open, onClose }: MobileMenuProps) {
  const copy = mobileCopy[locale];

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label={copy.close}
            className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <motion.nav
            id="mobile-navigation"
            className={cn(
              "fixed top-0 right-0 z-50 flex h-full w-[min(100vw-2rem,22rem)] flex-col border-l border-border bg-background shadow-2xl md:hidden",
            )}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            aria-label="Mobile"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="font-heading text-lg tracking-tight text-foreground">{copy.menu}</span>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <ul className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-6">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="flex min-h-12 items-center rounded-lg px-3 text-base font-medium text-foreground transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {locale === "tr" ? item.labelTr : item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="space-y-4 border-t border-border p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <div
                className="grid h-11 grid-cols-2 rounded-full border border-border bg-card p-1"
                role="group"
                aria-label={copy.language}
              >
                {(["tr", "en"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onLocaleChange(option)}
                    className={cn(
                      "rounded-full text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      locale === option
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                    aria-pressed={locale === option}
                  >
                    {option.toUpperCase()}
                  </button>
                ))}
              </div>
              <Link
                href="https://lazika.com.tr"
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "flex h-12 w-full items-center justify-center rounded-full text-base",
                )}
              >
                {copy.apply}
              </Link>
            </div>
          </motion.nav>
        </>
      ) : null}
    </AnimatePresence>
  );
}
