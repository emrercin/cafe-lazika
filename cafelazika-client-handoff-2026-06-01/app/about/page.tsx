import { AboutPageClient } from "@/components/about-page-client";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About",
  description: "The story, values, and craft behind Cafe Lazika.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutPageClient />;
}
