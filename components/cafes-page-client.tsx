"use client";

import { useMemo, useState } from "react";
import { LocationCard } from "@/components/location-card";
import { Button } from "@/components/ui/button";
import { CTASection } from "@/components/cta-section";
import type { Location } from "@/lib/brand-data";

export function CafesPageClient({ locations }: { locations: Location[] }) {
  const cities = useMemo(
    () => [...new Set(locations.map((l) => l.city))].sort((a, b) => a.localeCompare(b)),
    [locations],
  );
  const [city, setCity] = useState<string>("");

  const filtered = useMemo(
    () => (city ? locations.filter((l) => l.city === city) : locations),
    [city, locations],
  );

  return (
    <>
      <section className="border-b border-border bg-secondary/25 py-10 sm:py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div>
            <h2 className="font-heading text-2xl font-semibold sm:text-3xl" id="filter-heading">
              Find a café
            </h2>
            <p className="mt-2 text-muted-foreground">Filter by city or browse every Lazika room.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="city-filter" className="sr-only">
              Filter by city
            </label>
            <select
              id="city-filter"
              className="min-h-11 min-w-[200px] rounded-lg border border-input bg-background px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              aria-describedby="filter-heading"
            >
              <option value="">All cities</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {city ? (
              <Button type="button" variant="ghost" className="min-h-11" onClick={() => setCity("")}>
                Clear
              </Button>
            ) : null}
          </div>
        </div>
      </section>

      <section className="bg-background py-12 sm:py-16" aria-live="polite">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ul className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((loc) => (
              <li key={loc.id}>
                <LocationCard location={loc} />
              </li>
            ))}
          </ul>
          {filtered.length === 0 ? (
            <p className="mt-8 text-center text-muted-foreground">No cafés in that city yet.</p>
          ) : null}
        </div>
      </section>

      <section className="border-t border-border bg-muted/30 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-heading text-xl font-semibold sm:text-2xl">Area map</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            A live map experience is coming soon—use Google Maps links on each card for now.
          </p>
          <div
            className="mt-6 flex min-h-[220px] items-center justify-center rounded-2xl border border-dashed border-border bg-card text-sm text-muted-foreground"
            role="img"
            aria-label="Map placeholder"
          >
            Map placeholder
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Grow with us"
        title="Suggest a city for our next table."
        description="Developers and fans: tell us where Lazika should land next. Franchise leads from serious operators are prioritized."
        primary={{ label: "Franchise application", href: "/franchise#franchise-application" }}
        secondary={{ label: "Contact team", href: "/contact" }}
      />
    </>
  );
}
