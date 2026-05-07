import Image from "next/image";
import Link from "next/link";
import { cafeShowcaseThemes } from "@/lib/brand-data";

export function CafeExperienceSection() {
  return (
    <section className="border-y border-border bg-card py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            The experience
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            A café that feels like a well-edited magazine—warm paper, rich espresso, and room to
            breathe.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            We design every Lazika as a neighborhood living room: calm acoustics, honest ingredients,
            and baristas who remember how you like your milk set. It is specialty coffee without the
            attitude—open early for commuters, soft in the afternoon for readers, and alive in the
            evening when creatives stack laptops beside first dates.
          </p>
        </div>

        <ul className="mt-14 grid list-none gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cafeShowcaseThemes.map((item) => (
            <li key={item.title}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition hover:border-accent/30 hover:shadow-md">
                <Link href="/menu" className="relative block aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.02]"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{item.description}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
