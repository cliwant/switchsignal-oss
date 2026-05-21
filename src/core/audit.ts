import type { Category, EvidenceRow, SourceStatus } from "./types.js";

export type CoverageGrade =
  | "client_ready"
  | "campaign_hypothesis"
  | "watchlist_only"
  | "insufficient";

export type CategoryAudit = {
  id: string;
  name: string;
  category: string;
  publishabilityScore: number;
  evidenceCount: number;
  reactionCount: number;
  starterDraftCount: number;
  averageEvidenceScore: number;
  topEvidenceScore: number;
  sourceStatusCounts: Record<SourceStatus, number>;
  datedOrCapturedEvidenceCount: number;
  officialCurrentEvidenceCount: number;
  coverageGrade: CoverageGrade;
  clientReady: boolean;
  publishableClaim: string;
  blockers: string[];
  nextActions: string[];
};

const sourceStatuses: SourceStatus[] = [
  "official_dated_change",
  "archived_before_after",
  "captured_snapshot",
  "official_current",
  "third_party_reported",
  "public_reaction",
  "unknown",
];

function countBySourceStatus(rows: EvidenceRow[]) {
  const counts = Object.fromEntries(sourceStatuses.map((status) => [status, 0])) as Record<
    SourceStatus,
    number
  >;
  for (const row of rows) counts[row.sourceStatus] += 1;
  return counts;
}

function round(value: number) {
  return Math.round(value * 10) / 10;
}

export function auditCategory(category: Category): CategoryAudit {
  const sourceStatusCounts = countBySourceStatus(category.evidenceRows);
  const scores = category.evidenceRows.map((row) => row.score);
  const topEvidenceScore = scores.length ? Math.max(...scores) : 0;
  const averageEvidenceScore = scores.length
    ? scores.reduce((sum, score) => sum + score, 0) / scores.length
    : 0;
  const starterDraftCount = category.evidenceRows.filter(
    (row) => row.beforeValue && row.afterValue && row.affectedSegment
  ).length;
  const datedOrCapturedEvidenceCount =
    sourceStatusCounts.official_dated_change +
    sourceStatusCounts.archived_before_after +
    sourceStatusCounts.captured_snapshot;
  const officialCurrentEvidenceCount = sourceStatusCounts.official_current;

  const blockers: string[] = [];
  if (category.evidenceRows.length < 1) {
    blockers.push("Needs at least one evidence row before this category can be audited.");
  }
  if (starterDraftCount === 0) {
    blockers.push("Needs at least one starter signal with before/after and affected segment.");
  }
  if (datedOrCapturedEvidenceCount === 0) {
    blockers.push("Needs dated, archived, or captured before/after evidence before using change language.");
  }
  if (category.publishabilityScore < 60) {
    blockers.push("Publishability score is below public campaign threshold.");
  }

  let coverageGrade: CoverageGrade = "insufficient";
  if (datedOrCapturedEvidenceCount > 0 && starterDraftCount > 0 && topEvidenceScore >= 75) {
    coverageGrade = "client_ready";
  } else if (
    category.publishabilityScore >= 60 &&
    (officialCurrentEvidenceCount > 0 || starterDraftCount > 0)
  ) {
    coverageGrade = "campaign_hypothesis";
  } else if (category.evidenceRows.length > 0) {
    coverageGrade = "watchlist_only";
  }

  const publishableClaim =
    coverageGrade === "client_ready"
      ? "Can support a client-facing migration campaign after source review."
      : coverageGrade === "campaign_hypothesis"
        ? "Safe as a bounded current-state pressure hypothesis; do not claim dated change."
        : coverageGrade === "watchlist_only"
          ? "Useful for monitoring setup, not yet strong enough for customer-facing campaign copy."
          : "Not enough evidence for use.";

  return {
    id: category.id,
    name: category.name,
    category: category.category,
    publishabilityScore: category.publishabilityScore,
    evidenceCount: category.evidenceRows.length,
    reactionCount: category.reactionRows.length,
    starterDraftCount,
    averageEvidenceScore: round(averageEvidenceScore),
    topEvidenceScore,
    sourceStatusCounts,
    datedOrCapturedEvidenceCount,
    officialCurrentEvidenceCount,
    coverageGrade,
    clientReady: coverageGrade === "client_ready",
    publishableClaim,
    blockers,
    nextActions: category.nextEvidenceActions.slice(0, 6),
  };
}

export function auditPortfolio(categories: Category[]) {
  const audits = categories.map(auditCategory);
  const countsByGrade = audits.reduce(
    (counts, audit) => {
      counts[audit.coverageGrade] += 1;
      return counts;
    },
    {
      client_ready: 0,
      campaign_hypothesis: 0,
      watchlist_only: 0,
      insufficient: 0,
    } satisfies Record<CoverageGrade, number>
  );
  return {
    summary: {
      totalCategories: audits.length,
      countsByGrade,
      clientReadyCategories: countsByGrade.client_ready,
      datedOrCapturedEvidenceRows: audits.reduce(
        (sum, audit) => sum + audit.datedOrCapturedEvidenceCount,
        0
      ),
      starterDrafts: audits.reduce((sum, audit) => sum + audit.starterDraftCount, 0),
    },
    categories: audits,
  };
}
