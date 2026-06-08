import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import type { Location } from "@/lib/brand-data";
import { useLocale } from "@/lib/locale-context";
import { cn } from "@/lib/utils";

export function LocationCard({ location, className }: { location: Location; className?: string }) {
  const { locale } = useLocale();

  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm",
        className,
      )}
    >
      <div className="relative aspect-[16/10]">
        <Image
          src={location.image}
          alt={`${location.name} interior`}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-heading text-xl font-semibold text-foreground">{location.name}</h3>
        <p className="mt-1 text-sm font-medium text-muted-foreground">{location.city}</p>
        <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
          <li className="flex gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
            <span>{location.address}</span>
          </li>
          <li className="flex gap-2">
            <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
            <span>{locale === "tr" ? location.hours : location.hours.replace("Her gün", "Daily")}</span>
          </li>
          <li className="flex gap-2">
            <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
            <a
              href={`tel:${location.phone.replace(/\s/g, "")}`}
              className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {location.phone}
            </a>
          </li>
        </ul>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Link
            href={location.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-background px-5 text-sm font-medium transition hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {locale === "tr" ? "Google Maps'te aç" : "Open in Google Maps"}
          </Link>
        </div>
      </div>
    </article>
  );
}
