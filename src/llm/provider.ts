import type { CampaignPack, Signal } from "../core/types.js";
import { buildDeterministicPack, normalizeCampaignPack } from "../core/pack.js";

export type LlmProviderName = "deterministic" | "openrouter" | "openai-compatible" | "ollama";

export type GenerateOptions = {
  provider: LlmProviderName;
  model?: string;
};

export async function generatePack(signal: Signal, options: GenerateOptions): Promise<CampaignPack> {
  if (options.provider === "deterministic") {
    return buildDeterministicPack(signal);
  }

  const generated =
    options.provider === "openrouter"
      ? await generateWithOpenRouter(signal, options.model)
      : await generateWithOpenAiCompatible(signal, options.provider, options.model);

  if (!generated) return buildDeterministicPack(signal);
  return normalizeCampaignPack(
    signal,
    generated,
    options.provider === "openrouter" ? "openrouter" : "openai-compatible"
  );
}

function promptFor(signal: Signal) {
  return [
    "Create a client-ready migration campaign pack as JSON only.",
    "Use only the supplied evidence. Do not invent dates, metrics, customer reaction, or churn.",
    "Required JSON keys: title, positioningAngle, landingBrief, comparisonBrief, searchKeywords, communityResponse, leadEmail, migrationChecklist, faqObjections, actionPlan, clientMemo, proofTable, clientDecision, executionChecklist, qualityScore, sourceBoundary, confidence, cannotClaim, outcomeFeedbackPath.",
    "confidence must be { level, rationale } where level is high, medium, or low.",
    "proofTable rows must be { claim, evidence, boundary, verificationStep }.",
    "clientDecision must be { recommendedDecision, reasonToActNow, reasonToWait, owner, dueWindow }.",
    "qualityScore must score specificity, evidenceQuality, actionability, businessRelevance, trustworthiness, repeatUsageValue from 1-5 and include average and verdict.",
    "clientMemo must contain explicit sections for Evidence, Source boundary, Before/after, Affected segment, Business impact, Proof table, Client delivery decision, Delivery quality score, Execution checklist, Outcome feedback path, and Cannot claim.",
    "Signal:",
    JSON.stringify(signal, null, 2),
  ].join("\n\n");
}

async function generateWithOpenRouter(signal: Signal, model?: string): Promise<Partial<CampaignPack> | null> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return null;
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "HTTP-Referer": "https://github.com/cliwant/switchsignal-oss",
      "X-Title": "SwitchSignal OSS",
    },
    body: JSON.stringify({
      model: model ?? process.env.OPENROUTER_MODEL ?? "anthropic/claude-sonnet-4.5",
      messages: [{ role: "user", content: promptFor(signal) }],
      response_format: { type: "json_object" },
      temperature: 0.2,
    }),
  });
  if (!response.ok) return null;
  const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> };
  return parsePack(data.choices?.[0]?.message?.content);
}

async function generateWithOpenAiCompatible(
  signal: Signal,
  provider: "openai-compatible" | "ollama",
  model?: string
): Promise<Partial<CampaignPack> | null> {
  const baseUrl =
    provider === "ollama"
      ? process.env.OLLAMA_BASE_URL ?? "http://localhost:11434/v1"
      : process.env.OPENAI_COMPATIBLE_BASE_URL;
  if (!baseUrl) return null;
  const apiKey =
    provider === "ollama"
      ? process.env.OLLAMA_API_KEY ?? "ollama"
      : process.env.OPENAI_COMPATIBLE_API_KEY ?? "local";
  const response = await fetch(`${baseUrl.replace(/\/$/, "")}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model:
        model ??
        (provider === "ollama"
          ? process.env.OLLAMA_MODEL ?? "llama3.1"
          : process.env.OPENAI_COMPATIBLE_MODEL ?? "local-model"),
      messages: [{ role: "user", content: promptFor(signal) }],
      temperature: 0.2,
    }),
  });
  if (!response.ok) return null;
  const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> };
  return parsePack(data.choices?.[0]?.message?.content);
}

function parsePack(content: string | undefined): Partial<CampaignPack> | null {
  if (!content) return null;
  const first = content.indexOf("{");
  const last = content.lastIndexOf("}");
  if (first === -1 || last === -1 || last <= first) return null;
  try {
    const value = JSON.parse(content.slice(first, last + 1)) as Partial<CampaignPack>;
    if (!value.title || !value.clientMemo || !Array.isArray(value.searchKeywords)) {
      return null;
    }
    return value;
  } catch {
    return null;
  }
}
