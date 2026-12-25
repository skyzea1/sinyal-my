import type { MetadataRoute } from "next";
import { catalog } from "@/lib/catalog";
import { allGuides } from "@/lib/guides";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = catalog.meta.lastReviewed;
  const staticPages = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/plans/", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/providers/", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/guides/", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/about/", priority: 0.4, changeFrequency: "monthly" as const },
    { path: "/methodology/", priority: 0.5, changeFrequency: "monthly" as const },
  ];
  return [
    ...staticPages.map((page) => ({ url: `${siteUrl}${page.path}`, lastModified, changeFrequency: page.changeFrequency, priority: page.priority })),
    ...catalog.plans.map((plan) => ({ url: `${siteUrl}/plans/${plan.id}/`, lastModified, changeFrequency: "weekly" as const, priority: 0.65 })),
    ...catalog.providers.map((provider) => ({ url: `${siteUrl}/providers/${provider.id}/`, lastModified, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...allGuides.map((guide) => ({ url: `${siteUrl}/guides/${guide.slug}/`, lastModified: guide.updated, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
