"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const HTML2CANVAS_SRC =
  "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";

/**
 * liquidGL target + inner `.content` per
 * https://github.com/naughtyduk/liquidGL/blob/main/README.md
 */
export function LiquidGlHeaderPill({
  children,
  scrolled = false,
  className,
}: {
  children: React.ReactNode;
  scrolled?: boolean;
  className?: string;
}) {
  const [html2canvasReady, setHtml2canvasReady] = useState(false);
  const [liquidGlScriptReady, setLiquidGlScriptReady] = useState(false);

  useEffect(() => {
    if (!html2canvasReady || !liquidGlScriptReady) return;

    let cancelled = false;
    let raf = 0;
    let tLate: number | undefined;
    let tImages: number | undefined;
    let tUnstick: number | undefined;

    const run = () => {
      if (cancelled) return;
      if (typeof window.html2canvas === "undefined" || typeof window.liquidGL !== "function") {
        return;
      }
      const snap = document.querySelector("#cafelazika-liquid-snapshot");
      const target = document.querySelector("#cafelazika-header-liquid-gl");
      if (!snap || !target || !document.body.contains(target)) return;

      try {
        window.liquidGL.dispose?.();
        window.liquidGL({
          snapshot: "#cafelazika-liquid-snapshot",
          target: "#cafelazika-header-liquid-gl",
          resolution: 1.35,
          refraction: 0,
          bevelDepth: 0.052,
          bevelWidth: 0.211,
          frost: 2,
          shadow: true,
          specular: true,
          reveal: "none",
          tilt: false,
          magnify: 1,
          on: {
            init() {
              const el = document.getElementById("cafelazika-header-liquid-gl");
              if (el) el.style.opacity = "1";
              const ren = window.__liquidGLRenderer__ as
                | { canvas?: HTMLCanvasElement }
                | undefined;
              if (ren?.canvas) {
                ren.canvas.style.opacity = "1";
                ren.canvas.style.visibility = "visible";
              }
            },
          },
        });

        /* Production: React runs this effect once. liquidGL’s first html2canvas often finishes before
         * webfonts + Next/Image layout settle, so the GL texture and lens UVs are wrong until something
         * forces a reflow — opening DevTools fires `resize` and liquidGL’s debounced handler recaptures.
         * Dev runs Strict Mode (mount → dispose → mount), so the second init usually wins. Synthetic
         * resize + late timers mirror that without depending on the inspector. */
        const syncLayout = () => {
          if (cancelled) return;
          window.dispatchEvent(new Event("resize"));
        };

        requestAnimationFrame(() => {
          requestAnimationFrame(syncLayout);
        });
        void document.fonts.ready.then(syncLayout);
        if (document.readyState === "complete") {
          syncLayout();
        } else {
          window.addEventListener("load", syncLayout, { once: true });
        }
        tLate = window.setTimeout(syncLayout, 600);
        tImages = window.setTimeout(syncLayout, 2000);

        /* If snapshot is slow or fails once, target can stay opacity:0 while nav stays clickable. */
        tUnstick = window.setTimeout(() => {
          if (cancelled) return;
          const el = document.getElementById("cafelazika-header-liquid-gl");
          if (el && getComputedStyle(el).opacity === "0") {
            el.style.opacity = "1";
          }
          const ren = window.__liquidGLRenderer__ as
            | { canvas?: HTMLCanvasElement }
            | undefined;
          if (ren?.canvas) {
            if (getComputedStyle(ren.canvas).opacity === "0") {
              ren.canvas.style.opacity = "1";
            }
            ren.canvas.style.visibility = "visible";
          }
          syncLayout();
        }, 2800);
      } catch (e) {
        console.error("liquidGL init failed", e);
      }
    };

    raf = requestAnimationFrame(run);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      if (tLate !== undefined) window.clearTimeout(tLate);
      if (tImages !== undefined) window.clearTimeout(tImages);
      if (tUnstick !== undefined) window.clearTimeout(tUnstick);
      window.liquidGL.dispose?.();
    };
  }, [html2canvasReady, liquidGlScriptReady]);

  return (
    <>
      <Script
        src={HTML2CANVAS_SRC}
        strategy="afterInteractive"
        onLoad={() => setHtml2canvasReady(true)}
      />
      {html2canvasReady ? (
        <Script
          src="/scripts/liquidGL.js"
          strategy="afterInteractive"
          onLoad={() => setLiquidGlScriptReady(true)}
        />
      ) : null}

      <div
        id="cafelazika-header-liquid-gl"
        className={cn(
          "liquidGL relative z-auto min-w-0 rounded-2xl p-px shadow-[0_14px_44px_-10px_rgba(43,62,30,0.22)] transition-shadow duration-500 md:rounded-[1.35rem]",
          scrolled && "shadow-[0_20px_56px_-12px_rgba(43,62,30,0.28)]",
          className,
        )}
      >
        <div className="content relative z-[20] isolate flex min-h-[44px] w-full min-w-0 flex-wrap items-center justify-center gap-x-2 gap-y-2 rounded-[inherit] px-2 py-2 pointer-events-auto [transform:translateZ(0)] sm:gap-x-3 sm:px-3 sm:py-2.5 md:min-h-[52px] md:gap-x-4 md:px-4">
          {children}
        </div>
      </div>
    </>
  );
}
