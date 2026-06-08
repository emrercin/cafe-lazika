import Link from "next/link";
import { cn } from "@/lib/utils";

type CTASectionProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  variant?: "default" | "dark";
};

const primaryBtn =
  "inline-flex h-12 min-h-11 items-center justify-center rounded-full px-8 text-base font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function CTASection({ eyebrow, title, description, primary, secondary, variant = "default" }: CTASectionProps) {
  const dark = variant === "dark";

  return (
    <section
      className={cn(
        "relative overflow-hidden py-16 sm:py-20",
        dark
          ? "bg-stone-900 text-stone-100"
          : "border-y border-border bg-gradient-to-br from-secondary/60 via-background to-card",
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden>
        {!dark ? (
          <div className="absolute -right-20 -top-20 size-64 rounded-full bg-accent/25 blur-3xl" />
        ) : null}
      </div>
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        {eyebrow ? (
          <p
            className={cn(
              "text-xs font-semibold uppercase tracking-[0.2em]",
              dark ? "text-accent" : "text-muted-foreground",
            )}
          >
            {eyebrow}
          </p>
        ) : null}
        <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          {title}
        </h2>
        <p className={cn("mx-auto mt-4 max-w-2xl text-lg leading-relaxed", dark ? "text-stone-300" : "text-muted-foreground")}>
          {description}
        </p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
          <Link
            href={primary.href}
            className={cn(
              primaryBtn,
              dark
                ? "bg-accent text-accent-foreground hover:bg-accent/90"
                : "bg-primary text-primary-foreground hover:bg-primary/90",
            )}
          >
            {primary.label}
          </Link>
          {secondary ? (
            <Link
              href={secondary.href}
              className={cn(
                primaryBtn,
                dark
                  ? "border border-stone-500 bg-transparent text-stone-100 hover:bg-stone-800"
                  : "border border-border bg-secondary text-secondary-foreground hover:bg-secondary/80",
              )}
            >
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
