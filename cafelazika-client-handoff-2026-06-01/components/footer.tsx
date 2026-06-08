"use client";

import Image from "next/image";
import Link from "next/link";
import { navLinks, hqInfo, socialLinks } from "@/lib/brand-data";
import { useLocale } from "@/lib/locale-context";
import { logoPath } from "@/lib/site-images";

export function Footer() {
  const year = new Date().getFullYear();
  const { locale, t } = useLocale();

  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-flex focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Image
                src={logoPath}
                alt="Cafe Lazika"
                width={150}
                height={70}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-primary-foreground/85">
              {t.chrome.footer}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{t.chrome.explore}</p>
            <nav className="mt-4 flex flex-col gap-2 text-sm" aria-label="Footer">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-primary-foreground/90 transition hover:text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {locale === "tr" ? l.labelTr : l.label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{t.chrome.headquarters}</p>
            <address className="mt-4 not-italic text-sm leading-relaxed text-primary-foreground/85">
              {hqInfo.name}
              <br />
              {hqInfo.addressLines.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
              <a
                href={hqInfo.phoneHref}
                className="mt-2 inline-block font-medium underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {hqInfo.phoneDisplay}
              </a>
            </address>
            <div className="mt-4 flex flex-col gap-2 text-sm">
              {socialLinks.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/90 hover:text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-primary-foreground/15 pt-8 text-xs text-primary-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Cafe Lazika. {t.chrome.rights}</p>
          <Link
            href="/privacy"
            className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {t.chrome.privacy}
          </Link>
        </div>
      </div>
    </footer>
  );
}
