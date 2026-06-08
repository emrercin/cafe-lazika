"use client";

import { cn } from "@/lib/utils";

/**
 * CSS-only “liquid” glass: stacked, offset backdrop layers + specular sheen.
 * (True shader refraction isn’t available without WebGL / a snapshot pipeline.)
 */
export function HeaderGlassPill({
  children,
  scrolled = false,
}: {
  children: React.ReactNode;
  scrolled?: boolean;
}) {
  return (
    <div
      className={cn(
        "header-glass-pill-rim rounded-full p-px shadow-[0_14px_44px_-10px_rgba(43,62,30,0.22)] transition-shadow duration-500",
        scrolled && "shadow-[0_20px_56px_-12px_rgba(43,62,30,0.28)]",
      )}
    >
      <div
        className={cn(
          "header-glass-pill-surface relative flex min-h-[52px] min-w-[220px] max-w-[min(100vw-2rem,720px)] items-center rounded-full px-3 py-2 sm:px-5 sm:py-2.5",
          scrolled && "header-glass-pill-surface--scrolled",
        )}
      >
        <span className="header-glass-pill-echo header-glass-pill-echo-a rounded-full" aria-hidden />
        <span className="header-glass-pill-echo header-glass-pill-echo-b rounded-full" aria-hidden />
        <span className="header-glass-pill-echo header-glass-pill-echo-main rounded-full" aria-hidden />
        <span className="header-glass-pill-facet rounded-full" aria-hidden />
        <div className="header-glass-pill-chrome relative z-10 flex w-full max-w-full items-center gap-2 sm:gap-3">
          {children}
        </div>
      </div>
    </div>
  );
}
