import { SITE } from "@/lib/constants";

export function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "EducationalOrganization"],
        name: SITE.name,
        description: SITE.description,
        url: SITE.url,
        telephone: SITE.phone,
        email: SITE.email,
        foundingDate: "2022",
        founder: { "@type": "Person", name: SITE.owner.name },
        areaServed: [
          {
            "@type": "City",
            name: "Calgary",
            containedInPlace: {
              "@type": "AdministrativeArea",
              name: "Alberta",
            },
          },
          {
            "@type": "City",
            name: "Airdrie",
            containedInPlace: {
              "@type": "AdministrativeArea",
              name: "Alberta",
            },
          },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Calgary",
          addressRegion: "AB",
          addressCountry: "CA",
        },
        sameAs: [SITE.tiktok],
        image: `${SITE.url}/Logo.png`,
        priceRange: "$$",
      },
      {
        "@type": "WebSite",
        name: SITE.name,
        url: SITE.url,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
