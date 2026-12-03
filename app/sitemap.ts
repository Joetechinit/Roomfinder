import type { MetadataRoute } from "next";
import { getHalls, getProperties } from "@/lib/data";

const BASE = "https://roomfinder.ng";

/**
 * Sitemap: the main pages plus every hotel and event-hall URL, so
 * search engines find each listing. Listings come from the same data
 * layer as the site (live database, demo data as fallback).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [properties, halls] = await Promise.all([
    getProperties(),
    getHalls(),
  ]);
  const now = new Date();

  return [
    {
      url: `${BASE}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${BASE}/hotels`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE}/event-halls`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE}/deals`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${BASE}/destinations`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...properties.map((hotel) => ({
      url: `${BASE}/hotels/${hotel.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...halls.map((hall) => ({
      url: `${BASE}/event-halls/${hall.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
