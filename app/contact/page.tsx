import { ContactPageClient } from "@/components/contact-page-client";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact",
  description: "Contact Cafe Lazika headquarters or start a franchise conversation.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactPageClient />;
}
