import { FranchisePageClient } from "@/components/franchise-page-client";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Franchise",
  description: "Partner with Cafe Lazika—training, design, supply chain, and marketing support for serious operators.",
  path: "/franchise",
});

export default function FranchisePage() {
  return <FranchisePageClient />;
}
