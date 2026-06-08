"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useState } from "react";
import { AnnouncementBar } from "@/components/announcement-bar";
import { MobileMenu } from "@/components/mobile-menu";
import { buttonVariants } from "@/components/ui/button";
import { navLinks } from "@/lib/brand-data";
import { cn } from "@/lib/utils";
import { logoPath } from "@/lib/site-images";
import { useLocale } from "@/lib/locale-context";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { locale, setLocale, t } = useLocale();

  return (
    <>
      <div className="sticky top-0 z-40 w-full">
        <AnnouncementBar />
        <header className="border-b border-border/80 bg-background/90 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-background/75">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
            <Link
              href="/"
              className="flex shrink-0 items-center gap-2 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Image
                src={logoPath}
                alt="Cafe Lazika"
                width={160}
                height={54}
                className="h-11 w-auto object-contain sm:h-12"
                priority
              />
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              {navLinks.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      active && "bg-muted text-foreground",
                    )}
                  >
                    {locale === "tr" ? item.labelTr : item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <div
                className="hidden h-10 shrink-0 items-stretch rounded-full border border-border bg-card p-1 shadow-sm sm:flex"
                role="group"
                aria-label={t.chrome.language}
              >
                {(["tr", "en"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setLocale(option)}
                    className={cn(
                      "min-w-10 rounded-full px-2 text-xs font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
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
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "hidden rounded-full px-5 sm:inline-flex",
                )}
              >
                {t.chrome.apply}
              </Link>
              <button
                type="button"
                className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-foreground lg:hidden"
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                onClick={() => setMobileOpen(true)}
              >
                <Menu className="size-5" aria-hidden />
                <span className="sr-only">{t.chrome.openMenu}</span>
              </button>
            </div>
          </div>
        </header>
      </div>
      <MobileMenu
        locale={locale}
        onLocaleChange={setLocale}
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
