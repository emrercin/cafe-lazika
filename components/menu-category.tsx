import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ShopifyMenuCategory } from "@/lib/shopify-menu-data";

const tryPriceFormatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

export function MenuCategory({ category }: { category: ShopifyMenuCategory; index?: number }) {
  const categoryTotal = category.items.length;

  return (
    <section
      id={category.slug}
      className="scroll-mt-36"
      aria-labelledby={`heading-${category.slug}`}
    >
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <h2 id={`heading-${category.slug}`} className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            {category.title}
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">{category.description}</p>
        </div>
        <Badge variant="outline" className="h-7 px-3 text-xs font-semibold uppercase tracking-[0.14em]">
          {categoryTotal} products
        </Badge>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {category.items.map((item) => (
          <li key={item.name}>
            <Card className="h-full border-border/80 bg-card pt-0 transition hover:border-accent/40 hover:shadow-md">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group/product flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                aria-label={`${item.name} product page on Lazika store`}
              >
                <div className="relative aspect-square overflow-hidden bg-secondary/40">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain p-5 transition duration-500 group-hover/product:scale-[1.035]"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                  {!item.available ? (
                    <span className="absolute left-3 top-3 rounded-full bg-background/95 px-3 py-1 text-xs font-semibold text-muted-foreground shadow-sm">
                      Sold out
                    </span>
                  ) : null}
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-3">
                    <CardTitle className="text-lg leading-tight">{item.name}</CardTitle>
                    <ExternalLink className="mt-0.5 size-4 shrink-0 text-muted-foreground transition group-hover/product:text-foreground" />
                  </div>
                  <p className="pt-1 text-sm font-semibold text-primary">
                    From {tryPriceFormatter.format(item.price)}
                  </p>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col pt-0">
                  <CardDescription className="text-base leading-relaxed">{item.description}</CardDescription>
                </CardContent>
              </a>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
