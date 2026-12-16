import type { MetadataRoute } from "next";
import { getCollections, getPublishedReports } from "@/lib/db/store";
import { getSiteUrl } from "@/lib/env";
import { LEGAL_DOCS } from "@/lib/data/legal";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const collections = getCollections();
  const reports = getPublishedReports(false);

  const staticRoutes = ["", "/library", "/collections", "/membership", "/methodology", "/about"];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1.0 : 0.8,
    })),
    ...collections.map((c) => ({
      url: `${baseUrl}/collections/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...reports.map((r) => ({
      url: `${baseUrl}/reports/${r.slug}`,
      lastModified: new Date(r.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...LEGAL_DOCS.map((doc) => ({
      url: `${baseUrl}/legal/${doc.slug}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
