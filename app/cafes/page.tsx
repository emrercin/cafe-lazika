import { CafesPageClient } from "@/components/cafes-page-client";
import { locations } from "@/lib/brand-data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Our cafés & locations",
  description: "Discover Cafe Lazika locations, hours, and contact details.",
  path: "/cafes",
});

export default function CafesPage() {
  return <CafesPageClient locations={locations} />;
}
