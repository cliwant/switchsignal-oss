import { randomUUID } from "node:crypto";
import type { Category, EvidenceRow, Signal } from "./types.js";

function confidenceFor(row: EvidenceRow): Signal["confidence"] {
  if (["official_dated_change", "archived_before_after", "captured_snapshot"].includes(row.sourceStatus)) {
    return "high";
  }
  if (["official_current", "third_party_reported", "public_reaction"].includes(row.sourceStatus)) {
    return "medium";
  }
  return "low";
}

function changeTypeFor(row: EvidenceRow) {
  const haystack = `${row.status} ${row.evidence} ${row.angle}`.toLowerCase();
  if (haystack.includes("bandwidth")) return "bandwidth_packaging_change";
  if (haystack.includes("seat") || haystack.includes("user")) return "seat_or_collaboration_limit";
  if (haystack.includes("response")) return "free_response_limit_shrinkage";
  if (haystack.includes("free")) return "free_tier_shrinkage";
  if (/\bai\b/.test(haystack) || haystack.includes("automated resolution") || haystack.includes("resolution")) {
    return "ai_usage_pricing";
  }
  return "packaging_pressure";
}

export function createSignalFromEvidence(category: Category, row: EvidenceRow): Signal {
  const beforeValue = row.beforeValue ?? null;
  const afterValue = row.afterValue ?? null;
  const affectedSegment = row.affectedSegment ?? category.firstSegment;
  const whyItMatters = row.whyItMatters ?? row.evidence;
  const confidence = confidenceFor(row);
  const sourceBoundary =
    `${category.claimBoundary} Evidence source status: ${row.sourceStatus}. Use only the named ${row.tool} evidence unless more sources are attached.`;

  return {
    id: randomUUID(),
    categoryId: category.id,
    category: category.category,
    competitorName: row.tool,
    title: `${row.tool}: ${row.status}`,
    changeType: changeTypeFor(row),
    beforeValue,
    afterValue,
    affectedSegment,
    whyItMatters,
    recommendedAngle: row.angle,
    evidence: [
      {
        label: `${row.tool} evidence`,
        url: row.urls[0] ?? null,
        quote: row.evidence,
        sourceStatus: row.sourceStatus,
      },
    ],
    dislocationScore: row.score,
    sourceBoundary,
    confidence,
    cannotClaim: category.unsafeClaims,
    nextStep: category.nextEvidenceActions[0] ?? "Review the evidence source before publishing.",
  };
}

export function selectEvidenceRow(category: Category, competitor?: string): EvidenceRow {
  if (competitor) {
    const match = category.evidenceRows.find((row) =>
      row.tool.toLowerCase().includes(competitor.toLowerCase())
    );
    if (match) return match;
  }
  return [...category.evidenceRows].sort((a, b) => b.score - a.score)[0];
}
