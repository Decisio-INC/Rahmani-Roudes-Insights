import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { getCollectionBySlug, upsertReport } from "@/lib/db/store";
import { getConfiguredProviders, runFreeTierAgenticRouter } from "@/lib/ai/router";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin privileges required." }, { status: 403 });
  }
  return NextResponse.json({ providers: getConfiguredProviders() });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin privileges required." }, { status: 403 });
  }

  try {
    const body = (await req.json()) as {
      topic?: string;
      collectionSlug?: string;
      targetAudience?: string;
      publishImmediately?: boolean;
    };

    const topic = (body.topic || "").trim();
    const collectionSlug = (body.collectionSlug || "organization-design").trim();
    const targetAudience = (body.targetAudience || "Chief Strategy Officers & COOs").trim();

    if (!topic) {
      return NextResponse.json({ error: "Research topic is required." }, { status: 400 });
    }

    const collection = getCollectionBySlug(collectionSlug);
    if (!collection) {
      return NextResponse.json({ error: "Collection not found." }, { status: 404 });
    }

    const execution = await runFreeTierAgenticRouter({
      topic,
      collectionTitle: collection.title,
      targetAudience,
      mode: "full_monograph_sections",
    });

    const slugBase = execution.draft.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 64);
    const slug = `${slugBase || "strategic-monograph"}-${Date.now().toString().slice(-4)}`;

    const saved = upsertReport({
      slug,
      title: execution.draft.title,
      subtitle: execution.draft.subtitle,
      collectionSlug: collection.slug,
      status: body.publishImmediately ? "published" : "in_review",
      isDemo: true,
      isExecutiveOnly: false,
      editorialPresentation: execution.draft.editorialPresentation,
      questionsAnswered: execution.draft.questionsAnswered,
      keyTakeaways: execution.draft.keyTakeaways,
      targetAudience: targetAudience.split(",").map((s) => s.trim()).filter(Boolean),
      topics: [topic, collection.title],
      format: "Digital PDF (A4) · AI-Assisted Template Draft",
      pageCount: 32,
      priceEur: 79,
      hasFreeSample: true,
      sampleAvailableNow: true,
      fullAvailableNow: true,
      customSections: {
        contextSignals: execution.draft.contextSignals,
        emergingModels: execution.draft.emergingModels,
        strategicImplications: execution.draft.strategicImplications,
        scenariosForesight: execution.draft.scenariosForesight,
        recommendations: execution.draft.recommendations,
      },
      aiGeneratedProvider: `${execution.provider} (${execution.model})`,
      coverTheme: collection.colorHex,
    });

    return NextResponse.json({
      ok: true,
      report: saved,
      routerResult: {
        provider: execution.provider,
        model: execution.model,
        fallbackTrail: execution.fallbackTrail,
        tokenUsage: execution.tokenUsage,
        notice: execution.notice,
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to generate report.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
