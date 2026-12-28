import type { MetadataRoute } from "next";
import { TOURS } from "@/data/tours";

const BASE_URL = "https://www.bethellanka.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: new Date(), priority: 1.0 },
    { url: `${BASE_URL}/tours`, lastModified: new Date(), priority: 0.9 },
    { url: `${BASE_URL}/ai-planner`, lastModified: new Date(), priority: 0.8 },
    { url: `${BASE_URL}/homestay`, lastModified: new Date(), priority: 0.8 },
    { url: `${BASE_URL}/reviews`, lastModified: new Date(), priority: 0.7 },
  ];

  const tourPages: MetadataRoute.Sitemap = TOURS.map((tour) => ({
    url: `${BASE_URL}/tours/${tour.slug}`,
    lastModified: new Date(),
    priority: 0.85,
  }));

  return [...staticPages, ...tourPages];
}