"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

export type MarqueeItem = {
  src: string;
  alt: string;
  caption?: string;
  /** External product/collection URL (opens in new tab) */
  href?: string;
  /** Screen reader label when `href` is set (e.g. locale-specific) */
  linkAriaLabel?: string;
};

type ImageMarqueeProps = {
  items: readonly MarqueeItem[];
  objectPosition?: "center" | "bottom";
  secondsPerImage?: number;
  className?: string;
  /** Accessible name for the scrolling gallery */
  ariaLabel?: string;
};

export function ImageMarquee({
  items,
  objectPosition = "center",
  secondsPerImage = 4.25,
  className,
  ariaLabel,
}: ImageMarqueeProps) {
  if (items.length === 0) return null;

  const durationSec = Math.max(24, items.length * secondsPerImage);
  const loop = [...items, ...items];

  return (
    <div
      className={cn("marquee-hover-pause w-full overflow-hidden", className)}
      role="region"
      aria-label={ariaLabel ?? "Image gallery"}
    >
      <div
        className="marquee-animate flex w-max gap-4 pr-4"
        style={{ animationDuration: `${durationSec}s` }}
      >
        {loop.map((item, i) => {
          const tile = (
            <>
              <div
                className={cn(
                  "relative aspect-square overflow-hidden rounded-2xl border border-black/10 bg-black/5 shadow-sm transition",
                  item.href && "group-hover:border-[#5a7e2c]/50 group-hover:shadow-md",
                )}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading={i < items.length ? "eager" : "lazy"}
                  sizes="(max-width: 640px) 176px, (max-width: 768px) 208px, 224px"
                  className={cn(
                    "object-cover transition group-hover:scale-[1.02]",
                    objectPosition === "bottom" ? "object-bottom" : "object-center",
                  )}
                />
              </div>
              {item.caption ? (
                <span className="line-clamp-2 text-center text-xs font-semibold text-[#36501e] sm:text-sm">
                  {item.caption}
                </span>
              ) : null}
            </>
          );

          return (
            <div
              key={`${item.src}-${i}`}
              className="flex w-44 shrink-0 flex-col gap-2 sm:w-52 md:w-56"
            >
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-2 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[#5a7e2c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f3f1e8]"
                  aria-label={
                    item.linkAriaLabel ??
                    (item.caption
                      ? `${item.caption} (opens Lazika shop in a new tab)`
                      : `${item.alt} (opens in a new tab)`)
                  }
                >
                  {tile}
                </a>
              ) : (
                <figure className="flex flex-col gap-2">{tile}</figure>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
