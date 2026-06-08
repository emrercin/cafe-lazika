import { locations, socialLinks } from "@/lib/brand-data";
import { siteDescription, siteName, siteUrl } from "@/lib/seo";

function absoluteUrl(path: string) {
  return path.startsWith("http") ? path : `${siteUrl}${path}`;
}

export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteName,
        url: siteUrl,
        logo: absoluteUrl("/images/new-logo.png"),
        email: "info@lazika.com.tr",
        sameAs: socialLinks.map((link) => link.href),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: siteName,
        url: siteUrl,
        description: siteDescription,
        inLanguage: ["tr-TR", "en-US"],
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
      },
      ...locations.map((location) => ({
        "@type": "CafeOrCoffeeShop",
        "@id": `${siteUrl}/cafes#${location.id}`,
        name: location.name,
        url: `${siteUrl}/cafes#${location.id}`,
        image: absoluteUrl(location.image),
        telephone: location.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: location.address,
          addressCountry: "TR",
        },
        hasMap: location.mapUrl,
        parentOrganization: {
          "@id": `${siteUrl}/#organization`,
        },
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
