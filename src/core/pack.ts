import type { CampaignPack, Signal } from "./types.js";

export function buildDeterministicPack(signal: Signal): CampaignPack {
  const keywords = buildKeywords(signal);
  const affectedSegment = withoutTerminalPunctuation(signal.affectedSegment);
  const beforeAfter =
    signal.beforeValue && signal.afterValue
      ? `Before: ${signal.beforeValue}. After: ${signal.afterValue}.`
      : `Observed signal: ${signal.title}.`;
  const proofTable = buildProofTable(signal, beforeAfter);
  const clientDecision = buildClientDecision(signal);
  const executionChecklist = buildExecutionChecklist(signal);
  const qualityScore = buildQualityScore(signal);
  const clientMemo = [
    `# ${signal.competitorName} migration moment`,
    "",
    `## Situation`,
    `${signal.title}`,
    "",
    `## Evidence`,
    signal.evidence
      .map(
        (item) =>
          `- ${item.label}: ${item.quote}${item.url ? ` (${item.url})` : ""}`
      )
      .join("\n"),
    "",
    `## Source boundary`,
    signal.sourceBoundary,
    "",
    `## Confidence`,
    `${signal.confidence}. Score: ${signal.dislocationScore}/100.`,
    "",
    `## Before/after`,
    beforeAfter,
    "",
    `## Affected segment`,
    signal.affectedSegment,
    "",
    `## Business impact`,
    signal.whyItMatters,
    "",
    `## Recommended action`,
    signal.recommendedAngle,
    "",
    `## Proof table`,
    proofTable
      .map(
        (row) =>
          `- Claim: ${row.claim}\n  Evidence: ${row.evidence}\n  Boundary: ${row.boundary}\n  Verification: ${row.verificationStep}`
      )
      .join("\n"),
    "",
    `## Client delivery decision`,
    `Recommended decision: ${clientDecision.recommendedDecision}`,
    `Reason to act now: ${clientDecision.reasonToActNow}`,
    `Reason to wait: ${clientDecision.reasonToWait}`,
    `Owner: ${clientDecision.owner}`,
    `Due window: ${clientDecision.dueWindow}`,
    "",
    `## Delivery quality score`,
    `Average: ${qualityScore.average}/5. Verdict: ${qualityScore.verdict}`,
    `Specificity: ${qualityScore.specificity}/5. Evidence quality: ${qualityScore.evidenceQuality}/5. Actionability: ${qualityScore.actionability}/5. Business relevance: ${qualityScore.businessRelevance}/5. Trustworthiness: ${qualityScore.trustworthiness}/5. Repeat usage value: ${qualityScore.repeatUsageValue}/5.`,
    "",
    `## Execution checklist`,
    executionChecklist.map((item) => `- ${item}`).join("\n"),
    "",
    `## Next step`,
    signal.nextStep,
    "",
    `## Outcome feedback path`,
    "Record whether this became a landing page, comparison page, search campaign, community response, client meeting, pipeline, or revenue.",
    "",
    `## Cannot claim`,
    signal.cannotClaim.map((claim) => `- ${claim}`).join("\n"),
  ].join("\n");

  return {
    title: `${signal.competitorName} migration moment campaign`,
    positioningAngle: signal.recommendedAngle,
    landingBrief:
      `Lead with the exact trigger: ${signal.title}. Explain ${beforeAfter} Position the alternative as the calmer path for ${affectedSegment}. Keep claims inside this boundary: ${signal.sourceBoundary}`,
    comparisonBrief:
      `Compare the old workflow, the current constraint, and the migration path. Do not use a generic feature matrix. Make it clear when staying with ${signal.competitorName} still makes sense.`,
    searchKeywords: keywords,
    communityResponse:
      `Acknowledge the constraint, name the evidence boundary, and offer a migration checklist for ${affectedSegment}. Avoid claims about churn or backlash unless you attach direct public evidence.`,
    leadEmail:
      `Subject: ${signal.competitorName} migration angle\n\nHi {{first_name}},\n\nWe found a sourced ${signal.changeType.replaceAll("_", " ")} signal around ${signal.competitorName}. The practical angle is: ${signal.recommendedAngle}\n\nThe evidence boundary is narrow: ${signal.sourceBoundary}\n\nWorth reviewing a landing-page brief and migration checklist?`,
    migrationChecklist: [
      "Verify and archive the evidence source.",
      "Document the workflow users are losing, paying more for, or uncertainty-checking.",
      "Publish a focused alternative page tied to the specific trigger.",
      "Add a comparison section that explains who is and is not affected.",
      "Create one search ad group around alternative and pricing/change queries.",
      "Prepare a migration checklist or concierge switch offer.",
      "Record outcome feedback after the campaign is used.",
    ],
    faqObjections: [
      "Is this based on a confirmed dated source or a current-state pressure signal?",
      "Which customer segment is actually affected?",
      "Is switching cheaper than paying for the new plan?",
      "What claims are not supported by the evidence?",
    ],
    actionPlan: [
      "Day 1: verify evidence and capture an archive/screenshot.",
      "Day 1: draft the comparison-page outline.",
      "Day 2: publish the migration landing page.",
      "Day 3: launch exact-match alternative search tests.",
      "Day 4: prepare a community response with the source boundary visible.",
      "Day 7: review pipeline quality and adjust the offer.",
      "Day 14: keep, expand, or retire the angle based on outcome feedback.",
    ],
    clientMemo,
    proofTable,
    clientDecision,
    executionChecklist,
    qualityScore,
    sourceBoundary: signal.sourceBoundary,
    confidence: {
      level: signal.confidence,
      rationale:
        signal.confidence === "high"
          ? "The signal is backed by dated, archived, or captured evidence and is usable after source review."
          : "The signal is useful but must preserve caveats before external publication.",
    },
    cannotClaim: signal.cannotClaim,
    outcomeFeedbackPath:
      "Record action taken, channel, client response, meeting/pipeline/revenue signal, and whether the angle should repeat.",
    generationSource: "deterministic",
  };
}

export function normalizeCampaignPack(
  signal: Signal,
  generated: Partial<CampaignPack>,
  generationSource: CampaignPack["generationSource"]
): CampaignPack {
  const fallback = buildDeterministicPack(signal);
  return {
    ...fallback,
    ...generated,
    searchKeywords: nonEmptyArray(generated.searchKeywords, fallback.searchKeywords),
    migrationChecklist: nonEmptyArray(generated.migrationChecklist, fallback.migrationChecklist),
    faqObjections: nonEmptyArray(generated.faqObjections, fallback.faqObjections),
    actionPlan: nonEmptyArray(generated.actionPlan, fallback.actionPlan),
    proofTable: nonEmptyArray(generated.proofTable, fallback.proofTable),
    clientDecision: generated.clientDecision ?? fallback.clientDecision,
    executionChecklist: nonEmptyArray(generated.executionChecklist, fallback.executionChecklist),
    qualityScore: generated.qualityScore ?? fallback.qualityScore,
    sourceBoundary: generated.sourceBoundary ?? fallback.sourceBoundary,
    confidence: generated.confidence ?? fallback.confidence,
    cannotClaim: nonEmptyArray(generated.cannotClaim, fallback.cannotClaim),
    outcomeFeedbackPath: generated.outcomeFeedbackPath ?? fallback.outcomeFeedbackPath,
    generationSource,
  };
}

function nonEmptyArray<T>(value: T[] | undefined, fallback: T[]) {
  return Array.isArray(value) && value.length > 0 ? value : fallback;
}

function buildKeywords(signal: Signal) {
  const competitor = signal.competitorName;
  const base = [
    `${competitor} alternative`,
    `${competitor} pricing change`,
    `${competitor} migration`,
    `best ${competitor} alternative`,
    `${competitor} vs alternative`,
  ];
  const type = signal.changeType;
  if (type.includes("free")) {
    base.push(`${competitor} free plan limit`, `${competitor} free tier alternative`);
  }
  if (type.includes("bandwidth")) {
    base.push(`${competitor} bandwidth limit`, "website builder bandwidth alternative");
  }
  if (type.includes("ai")) {
    base.push(`${competitor} AI pricing`, "predictable AI support pricing");
  }
  if (type.includes("seat") || type.includes("collaboration")) {
    base.push(`${competitor} user limit`, `${competitor} seat limit`);
  }
  return Array.from(new Set(base)).slice(0, 12);
}

function buildProofTable(signal: Signal, beforeAfter: string): CampaignPack["proofTable"] {
  const affectedSegment = withoutTerminalPunctuation(signal.affectedSegment);
  const evidenceSummary =
    signal.evidence
      .map((item) => `${item.label}${item.url ? ` (${item.url})` : ""}`)
      .slice(0, 3)
      .join("; ") || "No external source attached.";
  return [
    {
      claim: `${signal.competitorName} has a migration trigger worth reviewing.`,
      evidence: evidenceSummary,
      boundary: signal.sourceBoundary,
      verificationStep: "Open each linked source and save a dated screenshot or archive before publishing.",
    },
    {
      claim: beforeAfter,
      evidence: signal.evidence[0]?.quote ?? signal.title,
      boundary: "Use the stated before/after only when both values are present in the supplied signal.",
      verificationStep: "Check the pricing or packaging page against the supplied before/after values.",
    },
    {
      claim: `${affectedSegment} is the first segment to target.`,
      evidence: signal.whyItMatters,
      boundary: "Treat this as an affected-segment hypothesis until campaign response data confirms it.",
      verificationStep: "Review support forums, search pages, and client CRM notes for matching user language.",
    },
    {
      claim: `The recommended campaign angle is: ${signal.recommendedAngle}`,
      evidence: `Dislocation score ${signal.dislocationScore}/100 with ${signal.confidence} confidence.`,
      boundary: "Do not claim churn, backlash, or purchase intent unless direct reaction evidence is attached.",
      verificationStep: "Launch a small landing/search/community test and log outcome feedback.",
    },
  ];
}

function buildClientDecision(signal: Signal): CampaignPack["clientDecision"] {
  const affectedSegment = withoutTerminalPunctuation(signal.affectedSegment);
  const readyToPublish = signal.confidence === "high" && signal.dislocationScore >= 75;
  return {
    recommendedDecision: readyToPublish
      ? "Approve a bounded migration campaign after source archiving."
      : "Use as a research-backed campaign candidate until one more source is verified.",
    reasonToActNow: `${signal.competitorName} has a visible ${signal.changeType.replaceAll("_", " ")} trigger for ${affectedSegment}. Timing matters before the category conversation moves on.`,
    reasonToWait:
      signal.cannotClaim[0] ??
      "The evidence does not support broad claims about competitor churn or market-wide dissatisfaction.",
    owner: "Growth lead or client strategy owner",
    dueWindow: readyToPublish ? "Within 48 hours of source verification" : "After one additional evidence pass",
  };
}

function buildExecutionChecklist(signal: Signal): string[] {
  const affectedSegment = withoutTerminalPunctuation(signal.affectedSegment);
  const recommendedAngle = withoutTerminalPunctuation(signal.recommendedAngle);
  return [
    "Archive the supplied source links and attach screenshots to the client folder.",
    `Approve the affected segment: ${affectedSegment}.`,
    `Publish one offer-led landing page using: ${recommendedAngle}.`,
    `Create one comparison section that names the ${signal.changeType.replaceAll("_", " ")} boundary and the cannot-claim guardrails.`,
    "Run a small search/community test before scaling paid spend.",
    "Record outcome feedback: meetings, qualified pipeline, campaign objections, and whether the angle should repeat.",
  ];
}

function withoutTerminalPunctuation(value: string) {
  return value.trim().replace(/[.;:]+$/u, "");
}

function buildQualityScore(signal: Signal): CampaignPack["qualityScore"] {
  const evidenceQuality =
    signal.confidence === "high" ? 5 : signal.confidence === "medium" ? 4 : 3;
  const specificity = signal.beforeValue && signal.afterValue ? 5 : 4;
  const actionability = signal.recommendedAngle && signal.nextStep ? 5 : 4;
  const businessRelevance = signal.dislocationScore >= 80 ? 5 : signal.dislocationScore >= 70 ? 4 : 3;
  const trustworthiness = signal.cannotClaim.length > 0 ? evidenceQuality : Math.max(3, evidenceQuality - 1);
  const repeatUsageValue = signal.dislocationScore >= 75 ? 5 : 4;
  const scores = [
    specificity,
    evidenceQuality,
    actionability,
    businessRelevance,
    trustworthiness,
    repeatUsageValue,
  ];
  const average = Number((scores.reduce((sum, score) => sum + score, 0) / scores.length).toFixed(1));
  return {
    specificity,
    evidenceQuality,
    actionability,
    businessRelevance,
    trustworthiness,
    repeatUsageValue,
    average,
    verdict:
      average >= 4.5
        ? "Client-ready after source archive."
        : "Usable as a campaign candidate after additional evidence review.",
  };
}
