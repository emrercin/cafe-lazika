"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ShoppingBag } from "lucide-react";
import { LiquidGlHeaderPill } from "@/components/liquid-gl-header-pill";
import { logoPath } from "@/lib/site-images";
import { copyByLocale, type Locale } from "@/lib/translations";
import { cn } from "@/lib/utils";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

type SiteHeaderProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
};

const glassNavClass =
  "rounded-lg px-1.5 py-0.5 text-xs font-semibold transition sm:text-sm md:text-[0.95rem] liquid-glass-chrome-text hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f7527]/35";

export function SiteHeader({ locale, onLocaleChange }: SiteHeaderProps) {
  const [branchesOpen, setBranchesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const desktopBranchesRef = useRef<HTMLDivElement>(null);
  const mobileBranchesRef = useRef<HTMLDivElement>(null);
  const copy = useMemo(() => copyByLocale[locale], [locale]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!branchesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBranchesOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [branchesOpen]);

  useEffect(() => {
    if (!branchesOpen) return;
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (desktopBranchesRef.current?.contains(t)) return;
      if (mobileBranchesRef.current?.contains(t)) return;
      setBranchesOpen(false);
    };
    window.addEventListener("pointerdown", onPointer);
    return () => window.removeEventListener("pointerdown", onPointer);
  }, [branchesOpen]);

  const closeBranches = useCallback(() => setBranchesOpen(false), []);

  return (
    <header className="fixed inset-x-0 top-0 z-[100] px-3 py-3 md:px-8 md:py-4">
      <div className="mx-auto grid w-full max-w-[1920px] grid-cols-1 items-center gap-3 md:grid-cols-[minmax(0,11rem)_minmax(60vw,1fr)_minmax(0,11rem)]">
        <div className="flex justify-start">
          <Link
            href="/"
            className="pointer-events-auto shrink-0 rounded-lg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4f7527]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
            onClick={closeBranches}
          >
            <span className="logo-mix-difference inline-block leading-none">
              <Image
                src={logoPath}
                alt="Cafe Lazika"
                width={180}
                height={54}
                className="h-9 w-auto max-w-[120px] object-contain object-left contrast-[1.12] sm:h-11 sm:max-w-[150px] md:h-12 md:max-w-[168px]"
                priority
              />
            </span>
          </Link>
        </div>

        <div className="flex min-w-0 justify-center md:col-start-2">
          <LiquidGlHeaderPill
            scrolled={scrolled}
            className="w-full max-w-[min(100%,92vw)] md:max-w-none md:min-w-[60vw]"
          >
            <nav
              className="flex w-full flex-wrap items-center justify-center gap-x-2 gap-y-2 sm:gap-x-3 md:gap-x-5"
              aria-label={locale === "tr" ? "Site menüsü" : "Site menu"}
            >
              <Link href="#urunler" className={glassNavClass} onClick={closeBranches}>
                {copy.menu.urunler}
              </Link>
              <a
                href="https://lazika.com.tr"
                target="_blank"
                rel="noopener noreferrer"
                className={glassNavClass}
                onClick={closeBranches}
              >
                {copy.menu.magaza}
              </a>
              <Link href="#basvuru" className={glassNavClass} onClick={closeBranches}>
                {copy.menu.basvuru}
              </Link>

              <div ref={desktopBranchesRef} className="relative z-[120] max-md:hidden">
                <button
                  type="button"
                  onClick={() => setBranchesOpen((o) => !o)}
                  className={cn(glassNavClass, "inline-flex items-center gap-1")}
                  aria-expanded={branchesOpen}
                  aria-haspopup="true"
                  aria-controls="site-branches-dropdown"
                  id="site-branches-trigger"
                >
                  {copy.menu.branches}
                  <ChevronDown
                    className={cn("size-3.5 shrink-0 opacity-80 md:size-4", branchesOpen && "rotate-180")}
                    aria-hidden
                  />
                </button>
                <div
                  id="site-branches-dropdown"
                  role="region"
                  aria-labelledby="site-branches-trigger"
                  data-liquid-ignore
                  className={cn(
                    "absolute top-[calc(100%+10px)] left-1/2 z-[130] w-52 -translate-x-1/2 rounded-2xl border border-[#2b3e1e]/12 bg-[#faf8f0]/98 py-2 shadow-[0_16px_40px_-12px_rgba(43,62,30,0.28)] backdrop-blur-md transition-[opacity,transform] duration-200 motion-reduce:transition-none",
                    branchesOpen
                      ? "pointer-events-auto translate-y-0 opacity-100"
                      : "pointer-events-none -translate-y-1 opacity-0",
                  )}
                >
                  <Link
                    href="#istanbul"
                    className="block px-4 py-2.5 text-center text-base font-semibold text-[#2b3e1e] transition hover:bg-[#2b3e1e]/[0.06]"
                    onClick={closeBranches}
                  >
                    {copy.menu.istanbul}
                  </Link>
                  <Link
                    href="#rize"
                    className="block px-4 py-2.5 text-center text-base font-semibold text-[#2b3e1e] transition hover:bg-[#2b3e1e]/[0.06]"
                    onClick={closeBranches}
                  >
                    {copy.menu.rize}
                  </Link>
                </div>
              </div>

              <div ref={mobileBranchesRef} className="relative z-[120] md:hidden">
                <button
                  type="button"
                  onClick={() => setBranchesOpen((o) => !o)}
                  className={cn(glassNavClass, "inline-flex items-center gap-0.5")}
                  aria-expanded={branchesOpen}
                  aria-haspopup="true"
                  aria-controls="site-branches-dropdown-mobile"
                  id="site-branches-trigger-mobile"
                >
                  {copy.menu.branches}
                  <ChevronDown className={cn("size-3.5 opacity-80", branchesOpen && "rotate-180")} aria-hidden />
                </button>
                <div
                  id="site-branches-dropdown-mobile"
                  role="region"
                  aria-labelledby="site-branches-trigger-mobile"
                  data-liquid-ignore
                  className={cn(
                    "absolute top-[calc(100%+8px)] left-1/2 z-[130] w-48 -translate-x-1/2 rounded-2xl border border-[#2b3e1e]/12 bg-[#faf8f0]/98 py-2 shadow-[0_16px_40px_-12px_rgba(43,62,30,0.28)] backdrop-blur-md transition-[opacity,transform] duration-200 motion-reduce:transition-none",
                    branchesOpen
                      ? "pointer-events-auto translate-y-0 opacity-100"
                      : "pointer-events-none -translate-y-1 opacity-0",
                  )}
                >
                  <Link
                    href="#istanbul"
                    className="block px-4 py-2 text-center text-sm font-semibold text-[#2b3e1e] hover:bg-[#2b3e1e]/[0.06]"
                    onClick={closeBranches}
                  >
                    {copy.menu.istanbul}
                  </Link>
                  <Link
                    href="#rize"
                    className="block px-4 py-2 text-center text-sm font-semibold text-[#2b3e1e] hover:bg-[#2b3e1e]/[0.06]"
                    onClick={closeBranches}
                  >
                    {copy.menu.rize}
                  </Link>
                </div>
              </div>

              <span className="mx-0.5 hidden h-5 w-px shrink-0 bg-[#2b3e1e]/15 sm:mx-1 sm:inline-block" aria-hidden />

              <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
                <a
                  href={copy.rizeInstagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-icon-btn scale-90 sm:scale-100"
                  aria-label="Instagram — @cafelazika"
                >
                  <InstagramIcon className="size-4 sm:size-5" />
                </a>
                <a
                  href="https://lazika.com.tr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-icon-btn scale-90 sm:scale-100"
                  aria-label={locale === "tr" ? "Lazika online mağaza" : "Lazika online store"}
                >
                  <ShoppingBag className="size-4 sm:size-5" strokeWidth={1.75} />
                </a>
              </div>

              <span className="mx-0.5 hidden h-5 w-px shrink-0 bg-[#2b3e1e]/15 sm:mx-1 sm:inline-block" aria-hidden />

              <div
                className="relative flex h-9 w-[5.25rem] shrink-0 items-stretch rounded-full bg-[#2b3e1e]/[0.12] p-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-[2px] sm:h-10 sm:w-[6.25rem] md:h-11 md:w-[6.75rem]"
                role="group"
                aria-label={locale === "tr" ? "Dil seçimi" : "Language"}
              >
                <span
                  className={cn(
                    "pointer-events-none absolute top-0.5 bottom-0.5 w-[calc(50%-4px)] rounded-full bg-white/65 shadow-[0_2px_10px_rgba(43,62,30,0.12)] ring-1 ring-white/50 backdrop-blur-md transition-[left] duration-300 ease-out motion-reduce:transition-none",
                    locale === "tr" ? "left-0.5" : "left-[calc(50%+2px)]",
                  )}
                  aria-hidden
                />
                <button
                  type="button"
                  onClick={() => onLocaleChange("tr")}
                  className={cn(
                    "relative z-10 flex flex-1 items-center justify-center rounded-full text-[10px] font-bold tracking-wide transition-colors sm:text-xs md:text-sm",
                    locale === "tr" ? "liquid-glass-chrome-text" : "liquid-glass-chrome-muted",
                  )}
                >
                  TR
                </button>
                <button
                  type="button"
                  onClick={() => onLocaleChange("en")}
                  className={cn(
                    "relative z-10 flex flex-1 items-center justify-center rounded-full text-[10px] font-bold tracking-wide transition-colors sm:text-xs md:text-sm",
                    locale === "en" ? "liquid-glass-chrome-text" : "liquid-glass-chrome-muted",
                  )}
                >
                  EN
                </button>
              </div>
            </nav>
          </LiquidGlHeaderPill>
        </div>

        <div className="hidden md:block" aria-hidden />
      </div>
    </header>
  );
}
