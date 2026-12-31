import { SITE } from "./site";
import type { CarModel } from "./models";

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE.url}${t.path}`,
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function vehicleSchema(model: CarModel) {
  return {
    "@context": "https://schema.org",
    "@type": "Car",
    name: model.fullName,
    brand: { "@type": "Brand", name: "Citroën" },
    model: model.name,
    bodyType: model.bodyStyle,
    vehicleSeatingCapacity: model.seating,
    fuelType: model.fuel,
    vehicleTransmission: model.transmission,
    url: `${SITE.url}/models/${model.slug}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: model.priceFromNumeric,
      availability: "https://schema.org/InStock",
      seller: { "@id": `${SITE.url}/#dealer` },
      areaServed: { "@type": "City", name: "Chennai" },
    },
  };
}

