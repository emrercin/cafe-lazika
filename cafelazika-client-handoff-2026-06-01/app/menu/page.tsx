import { MenuPageClient } from "@/components/menu-page-client";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Products & Menu",
  description: "Explore Lazika teas, tea sets, cookies, accessories, and care products from the online collection.",
  path: "/menu",
});

export default function MenuPage() {
  return <MenuPageClient />;
}
