import { NextResponse } from "next/server";
import { BRAND } from "@/lib/data/seed";
import { getCollections, getOffers, getPublishedReports } from "@/lib/db/store";
import { getSiteUrl } from "@/lib/env";

export async function GET() {
  const baseUrl = getSiteUrl();
  const collections = getCollections();
  const reports = getPublishedReports(false);
  const offers = getOffers();

  const lines = [
    `# ${BRAND.name}`,
    `> ${BRAND.positioning} — ${BRAND.tagline}`,
    "",
    `Base URL: ${baseUrl}`,
    `Methodology: ${BRAND.frameworkName} (SCAN, ANALYZE, DECODE, ANTICIPATE, TRANSLATE)`,
    "",
    "## Collections",
    ...collections.map((c) => `- ${c.title}: ${baseUrl}/collections/${c.slug}`),
    "",
    "## Offers",
    ...offers.map((o) => `- ${o.name}: €${o.priceEur} (${o.billingPeriod})`),
    "",
    "## Cataloged Reports",
    ...reports.map(
      (r) => `- ${r.title} (${r.isDemo ? "Demo/Preview" : "Published"}): ${baseUrl}/reports/${r.slug}`
    ),
  ];

  return new NextResponse(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
