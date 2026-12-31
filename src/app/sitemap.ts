import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { MODELS } from "@/lib/models";
import { SHOWROOMS } from "@/lib/showrooms";
import { HAS_OFFERS } from "@/lib/offers";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const statics: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/models`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    // only listed while offers are actually running
    ...(HAS_OFFERS
      ? [
          {
            url: `${SITE.url}/offers`,
            lastModified: now,
            changeFrequency: "weekly" as const,
            priority: 0.9,
          },
        ]
      : []),
    { url: `${SITE.url}/showrooms`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/service`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/book-test-drive`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
  ];

  const models: MetadataRoute.Sitemap = MODELS.map((m) => ({
    url: `${SITE.url}/models/${m.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const showrooms: MetadataRoute.Sitemap = SHOWROOMS.map((s) => ({
    url: `${SITE.url}/showroom/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...statics, ...models, ...showrooms];
}
