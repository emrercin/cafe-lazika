import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "Read the Cafe Lazika privacy policy for submitted inquiries and personal data.",
  path: "/privacy",
});

export default function PrivacyLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
