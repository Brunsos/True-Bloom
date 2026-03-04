import { Metadata } from "next";
import { SITE } from "./constants";

interface PageMeta {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}

export function generatePageMetadata({
  title,
  description,
  path = "",
  image,
}: PageMeta = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${SITE.name}`
    : `${SITE.name} — ${SITE.tagline}`;
  const fullDescription = description || SITE.description;
  const url = `${SITE.url}${path}`;
  const ogImage = image || "/Logo.png";

  return {
    metadataBase: new URL(SITE.url),
    title: fullTitle,
    description: fullDescription,
    keywords: [
      "tutoring Calgary",
      "tutoring Airdrie",
      "high school tutor Calgary",
      "university tutor Calgary",
      "math tutor Calgary",
      "science tutor Airdrie",
      "diploma exam prep Calgary",
      "personalized tutoring Alberta",
    ],
    authors: [{ name: SITE.owner.name }],
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      url,
      siteName: SITE.name,
      images: [{ url: ogImage, width: 1200, height: 630 }],
      locale: "en_CA",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: fullDescription,
      images: [ogImage],
    },
    alternates: { canonical: url },
    robots: { index: true, follow: true },
  };
}
