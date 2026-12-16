export type LlmProviderId =
  | "9router"
  | "google_ai_studio"
  | "groq"
  | "mistral"
  | "openrouter";

export interface RouterTaskInput {
  topic: string;
  collectionTitle: string;
  targetAudience: string;
  mode: "outline_brief" | "full_monograph_sections";
}

export interface GeneratedMonographDraft {
  title: string;
  subtitle: string;
  editorialPresentation: string;
  questionsAnswered: string[];
  keyTakeaways: string[];
  contextSignals: string;
  emergingModels: string;
  strategicImplications: string;
  scenariosForesight: string;
  recommendations: string[];
}

export interface RouterExecutionResult {
  provider: LlmProviderId | "deterministic_template";
  model: string;
  fallbackTrail: string[];
  tokenUsage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  draft: GeneratedMonographDraft;
  notice: string;
}

export function getConfiguredProviders(): {
  id: LlmProviderId;
  name: string;
  configured: boolean;
  model: string;
}[] {
  return [
    {
      id: "9router",
      name: "9Router Gateway (Local / Self-Hosted)",
      configured: Boolean(process.env.NINE_ROUTER_BASE_URL),
      model: "auto-combo-free",
    },
    {
      id: "google_ai_studio",
      name: "Google AI Studio (Free Tier)",
      configured: Boolean(process.env.GEMINI_API_KEY),
      model: "gemini-2.5-flash",
    },
    {
      id: "groq",
      name: "Groq Cloud (Free Tier LPU)",
      configured: Boolean(process.env.GROQ_API_KEY),
      model: "llama-3.3-70b-versatile",
    },
    {
      id: "mistral",
      name: "Mistral La Plateforme (Experiment)",
      configured: Boolean(process.env.MISTRAL_API_KEY),
      model: "mistral-small-latest",
    },
    {
      id: "openrouter",
      name: "OpenRouter (:free catalog)",
      configured: Boolean(process.env.OPENROUTER_API_KEY),
      model: "openrouter/free",
    },
  ];
}

function buildCompactPrompt(input: RouterTaskInput): string {
  // Compact schema-driven prompt engineered to minimize input/output token waste
  return `Role: Senior strategic research editor for Rahmani-Roudès Insights (institutional analytical tone, no hype, no invented statistics or fake company case claims).
Topic: ${input.topic}
Collection: ${input.collectionTitle}
Audience: ${input.targetAudience}
Framework: RRI 5-stage (SCAN, ANALYZE, DECODE, ANTICIPATE, TRANSLATE).
Return ONLY valid JSON matching this exact shape (concise executive prose, no markdown fences):
{
  "title": "Concise authoritative monograph title",
  "subtitle": "Analytical subtitle",
  "editorialPresentation": "120-word executive framing without fabricated stats",
  "questionsAnswered": ["q1", "q2", "q3"],
  "keyTakeaways": ["t1", "t2", "t3"],
  "contextSignals": "100-word structural signals overview",
  "emergingModels": "100-word operating model patterns",
  "strategicImplications": "100-word executive governance implications",
  "scenariosForesight": "100-word 24-60 month trajectory scenarios",
  "recommendations": ["r1", "r2", "r3"]
}`;
}

function parseDraftJson(raw: string): GeneratedMonographDraft {
  const cleaned = raw
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();
  const parsed = JSON.parse(cleaned) as Partial<GeneratedMonographDraft>;
  if (!parsed.title || !parsed.editorialPresentation) {
    throw new Error("Incomplete JSON structure returned by model.");
  }
  return {
    title: parsed.title,
    subtitle: parsed.subtitle || "Strategic Organizational Analysis",
    editorialPresentation: parsed.editorialPresentation,
    questionsAnswered: Array.isArray(parsed.questionsAnswered) ? parsed.questionsAnswered.slice(0, 5) : [],
    keyTakeaways: Array.isArray(parsed.keyTakeaways) ? parsed.keyTakeaways.slice(0, 5) : [],
    contextSignals: parsed.contextSignals || "",
    emergingModels: parsed.emergingModels || "",
    strategicImplications: parsed.strategicImplications || "",
    scenariosForesight: parsed.scenariosForesight || "",
    recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations.slice(0, 5) : [],
  };
}

async function callGoogleAiStudio(prompt: string, maxTokens: number) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY missing");

  const model = "gemini-2.5-flash";
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
      key
    )}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: maxTokens,
          responseMimeType: "application/json",
        },
      }),
    }
  );
  if (!res.ok) {
    throw new Error(`Google AI Studio HTTP ${res.status}`);
  }
  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
    usageMetadata?: {
      promptTokenCount?: number;
      candidatesTokenCount?: number;
      totalTokenCount?: number;
    };
  };
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
  return {
    model,
    draft: parseDraftJson(text),
    tokenUsage: {
      promptTokens: data.usageMetadata?.promptTokenCount ?? 0,
      completionTokens: data.usageMetadata?.candidatesTokenCount ?? 0,
      totalTokens: data.usageMetadata?.totalTokenCount ?? 0,
    },
  };
}

async function callOpenAiCompatible(
  url: string,
  apiKey: string,
  model: string,
  prompt: string,
  maxTokens: number
) {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.35,
      max_tokens: maxTokens,
      messages: [
        {
          role: "system",
          content: "You are a concise strategic research editor. Output valid JSON only.",
        },
        { role: "user", content: prompt },
      ],
    }),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
    usage?: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number };
  };
  const text = data.choices?.[0]?.message?.content || "";
  return {
    model,
    draft: parseDraftJson(text),
    tokenUsage: {
      promptTokens: data.usage?.prompt_tokens ?? 0,
      completionTokens: data.usage?.completion_tokens ?? 0,
      totalTokens: data.usage?.total_tokens ?? 0,
    },
  };
}

export async function runFreeTierAgenticRouter(
  input: RouterTaskInput
): Promise<RouterExecutionResult> {
  const prompt = buildCompactPrompt(input);
  const maxTokens = input.mode === "outline_brief" ? 700 : 1400;
  const fallbackTrail: string[] = [];

  // 0. 9Router (Unified local or self-hosted OpenAI-compatible multi-provider gateway)
  if (process.env.NINE_ROUTER_BASE_URL) {
    try {
      const base = process.env.NINE_ROUTER_BASE_URL.replace(/\/$/, "");
      const res = await callOpenAiCompatible(
        `${base}/chat/completions`,
        process.env.NINE_ROUTER_API_KEY || "9router-local",
        "auto",
        prompt,
        maxTokens
      );
      return {
        provider: "9router",
        model: res.model,
        fallbackTrail,
        tokenUsage: res.tokenUsage,
        draft: res.draft,
        notice: "Synthesized via 9Router multi-provider gateway (token-optimized).",
      };
    } catch (err) {
      fallbackTrail.push(`9router failed (${err instanceof Error ? err.message : "error"})`);
    }
  } else {
    fallbackTrail.push("9router skipped (NINE_ROUTER_BASE_URL not set)");
  }

  // 1. Google AI Studio (Primary generous free tier)
  if (process.env.GEMINI_API_KEY) {
    try {
      const res = await callGoogleAiStudio(prompt, maxTokens);
      return {
        provider: "google_ai_studio",
        model: res.model,
        fallbackTrail,
        tokenUsage: res.tokenUsage,
        draft: res.draft,
        notice: "Synthesized via Google AI Studio free tier (token-capped JSON schema).",
      };
    } catch (err) {
      fallbackTrail.push(
        `google_ai_studio failed (${err instanceof Error ? err.message : "error"})`
      );
    }
  } else {
    fallbackTrail.push("google_ai_studio skipped (GEMINI_API_KEY not set)");
  }

  // 2. Groq Cloud (Ultra-fast LPU fallback)
  if (process.env.GROQ_API_KEY) {
    try {
      const res = await callOpenAiCompatible(
        "https://api.groq.com/openai/v1/chat/completions",
        process.env.GROQ_API_KEY,
        "llama-3.3-70b-versatile",
        prompt,
        maxTokens
      );
      return {
        provider: "groq",
        model: res.model,
        fallbackTrail,
        tokenUsage: res.tokenUsage,
        draft: res.draft,
        notice: "Synthesized via Groq Cloud free tier fallback.",
      };
    } catch (err) {
      fallbackTrail.push(`groq failed (${err instanceof Error ? err.message : "error"})`);
    }
  } else {
    fallbackTrail.push("groq skipped (GROQ_API_KEY not set)");
  }

  // 3. Mistral La Plateforme (EU Experiment tier)
  if (process.env.MISTRAL_API_KEY) {
    try {
      const res = await callOpenAiCompatible(
        "https://api.mistral.ai/v1/chat/completions",
        process.env.MISTRAL_API_KEY,
        "mistral-small-latest",
        prompt,
        maxTokens
      );
      return {
        provider: "mistral",
        model: res.model,
        fallbackTrail,
        tokenUsage: res.tokenUsage,
        draft: res.draft,
        notice: "Synthesized via Mistral La Plateforme free tier.",
      };
    } catch (err) {
      fallbackTrail.push(`mistral failed (${err instanceof Error ? err.message : "error"})`);
    }
  } else {
    fallbackTrail.push("mistral skipped (MISTRAL_API_KEY not set)");
  }

  // 4. OpenRouter :free
  if (process.env.OPENROUTER_API_KEY) {
    try {
      const res = await callOpenAiCompatible(
        "https://openrouter.ai/api/v1/chat/completions",
        process.env.OPENROUTER_API_KEY,
        "openrouter/free",
        prompt,
        maxTokens
      );
      return {
        provider: "openrouter",
        model: res.model,
        fallbackTrail,
        tokenUsage: res.tokenUsage,
        draft: res.draft,
        notice: "Synthesized via OpenRouter :free router.",
      };
    } catch (err) {
      fallbackTrail.push(`openrouter failed (${err instanceof Error ? err.message : "error"})`);
    }
  } else {
    fallbackTrail.push("openrouter skipped (OPENROUTER_API_KEY not set)");
  }

  // 5. Zero-token Deterministic Structural Template fallback (0 tokens spent)
  return {
    provider: "deterministic_template",
    model: "rri-structural-blueprint-v1",
    fallbackTrail,
    tokenUsage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
    notice:
      "No free-tier LLM API keys configured (GEMINI_API_KEY / GROQ_API_KEY). Generated a zero-token structural template draft ready for authoring.",
    draft: {
      title: input.topic,
      subtitle: `Structural Intelligence Monograph — ${input.collectionTitle}`,
      editorialPresentation: `Template Draft for "${input.topic}" prepared under the ${input.collectionTitle} pillar for ${input.targetAudience}. This structural blueprint applies the five-stage RRI Research Framework without inventing empirical claims.`,
      questionsAnswered: [
        `What structural bottlenecks govern ${input.topic} in large organizations?`,
        "How do decision rights, governance charters, and operating cadences adapt?",
        "Which measurable guardrails distinguish resilient models from fragile reorganizations?",
      ],
      keyTakeaways: [
        "Template Framing: Separate deterministic operational rules from ambiguous judgment loops.",
        "Template Framing: Align incentives and accountability around value streams rather than silos.",
        "Template Framing: Require verifiable primary evidence before publishing commercial findings.",
      ],
      contextSignals: `Evaluates structural signals shaping ${input.topic} across executive governance, capability design, and cross-functional coordination.`,
      emergingModels: `Contrasts classical functional hierarchy against modular capability pods and supervised human-AI operating architectures.`,
      strategicImplications: `Designed for ${input.targetAudience} evaluating structural trade-offs, capital allocation, and risk containment.`,
      scenariosForesight: `Assesses 24-month and 60-month operating trajectories under differing adoption and regulatory assumptions.`,
      recommendations: [
        "Define explicit decision-rights boundaries before scaling structural changes.",
        "Instrument measurable coordination latency and escalation checkpoints.",
        "Maintain transparent source attribution across all executive dossiers.",
      ],
    },
  };
}
