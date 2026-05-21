import type { CampaignPack, Signal } from "./types.js";

export function buildDeterministicPack(signal: Signal): CampaignPack {
  const keywords = buildKeywords(signal);
  const beforeAfter =
    signal.beforeValue && signal.afterValue
      ? `Before: ${signal.beforeValue}. After: ${signal.afterValue}.`
      : `Observed signal: ${signal.title}.`;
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
      `Lead with the exact trigger: ${signal.title}. Explain ${beforeAfter} Position the alternative as the calmer path for ${signal.affectedSegment}. Keep claims inside this boundary: ${signal.sourceBoundary}`,
    comparisonBrief:
      `Compare the old workflow, the current constraint, and the migration path. Do not use a generic feature matrix. Make it clear when staying with ${signal.competitorName} still makes sense.`,
    searchKeywords: keywords,
    communityResponse:
      `Acknowledge the constraint, name the evidence boundary, and offer a migration checklist for ${signal.affectedSegment}. Avoid claims about churn or backlash unless you attach direct public evidence.`,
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
