import type { Metadata } from "next";

export const siteName = "Cafe Lazika";
export const siteUrl = "https://cafelazika.com";
export const siteDescription =
  "Cafe Lazika brings Lazika tea culture into warm cafes in Istanbul and Rize. Discover our menu, locations, story, and franchise opportunities.";

const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Cafe Lazika tea culture, cafes, and franchise opportunities",
};

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
};

export function createPageMetadata({ title, description, path }: PageMetadataOptions): Metadata {
  const socialTitle = `${title} | ${siteName}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      alternateLocale: ["en_US"],
      siteName,
      title: socialTitle,
      description,
      url: path,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage.url],
    },
  };
}
