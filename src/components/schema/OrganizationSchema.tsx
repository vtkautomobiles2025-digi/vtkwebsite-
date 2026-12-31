import { SITE } from "@/lib/site";
import { SHOWROOMS } from "@/lib/showrooms";

export default function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoDealer",
        "@id": `${SITE.url}/#dealer`,
        name: SITE.name,
        legalName: SITE.legalName,
        url: SITE.url,
        description: SITE.description,
        telephone: SITE.phone,
        ...(SITE.email ? { email: SITE.email } : {}),
        brand: { "@type": "Brand", name: "Citroën" },
        areaServed: [
          { "@type": "City", name: "Chennai" },
          { "@type": "State", name: "Tamil Nadu" },
        ],
        department: SHOWROOMS.map((s) => ({ "@id": `${SITE.url}/showroom/${s.slug}#location` })),
        sameAs: [SITE.social.instagram, SITE.social.facebook, SITE.social.youtube],
      },
      ...SHOWROOMS.map((s) => ({
        "@type": "AutoDealer",
        "@id": `${SITE.url}/showroom/${s.slug}#location`,
        name: s.name,
        url: `${SITE.url}/showroom/${s.slug}`,
        parentOrganization: { "@id": `${SITE.url}/#dealer` },
        telephone: s.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: s.addressLine,
          addressLocality: s.locality,
          addressRegion: s.state,
          postalCode: s.postalCode,
          addressCountry: "IN",
        },
        geo: { "@type": "GeoCoordinates", latitude: s.geo.lat, longitude: s.geo.lng },
        openingHoursSpecification: s.openingHoursSpec.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.days,
          opens: h.opens,
          closes: h.closes,
        })),
        ...(s.reviewCount > 0
          ? {
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: s.rating,
                reviewCount: s.reviewCount,
              },
            }
          : {}),
        areaServed: s.areasServed.map((a) => ({ "@type": "Place", name: a })),
      })),
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        publisher: { "@id": `${SITE.url}/#dealer` },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
