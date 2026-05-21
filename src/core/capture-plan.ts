import type { Category, EvidenceRow } from "./types.js";

export type CaptureTarget = {
  id: string;
  categoryId: string;
  category: string;
  tool: string;
  priority: "high" | "medium" | "low";
  sourceStatus: EvidenceRow["sourceStatus"];
  urls: string[];
  currentEvidence: string;
  captureReason: string;
  blockedClaim: string;
};

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function priority(row: EvidenceRow): CaptureTarget["priority"] {
  if (row.sourceStatus === "official_dated_change" && row.score >= 75) return "high";
  if (row.sourceStatus === "archived_before_after" && row.score >= 75) return "high";
  if (row.sourceStatus === "third_party_reported" && row.score >= 70) return "high";
  if (row.sourceStatus === "official_current" && row.score >= 70) return "high";
  return row.score >= 65 ? "medium" : "low";
}

function reason(row: EvidenceRow) {
  if (row.sourceStatus === "official_dated_change") {
    return "Archive the dated official source and set a future baseline for monitoring.";
  }
  if (row.sourceStatus === "archived_before_after") {
    return "Preserve the historical/current pair and capture fresh current state.";
  }
  if (row.sourceStatus === "official_current") {
    return "Capture a current baseline so a future diff can prove whether packaging changed.";
  }
  if (row.sourceStatus === "third_party_reported") {
    return "Find official or archived before/after evidence before using dated change language.";
  }
  return "Capture source context and review claim safety before publishing.";
}

function blockedClaim(row: EvidenceRow) {
  if (
    row.sourceStatus === "official_dated_change" ||
    row.sourceStatus === "archived_before_after" ||
    row.sourceStatus === "captured_snapshot"
  ) {
    return "No blocker for named-source dated change language after source review.";
  }
  return "Blocks dated price-shock, shrinkage, or reduction claims until before/after evidence is captured.";
}

export function buildCapturePlan(categories: Category[], categoryId?: string, limit?: number) {
  const scoped = categoryId
    ? categories.filter((category) => category.id.includes(categoryId))
    : categories;
  const targets = scoped
    .flatMap((category) =>
      category.evidenceRows
        .filter((row) => row.urls.length > 0)
        .map((row) => ({
          id: `${category.id}:capture-target:${slug(row.tool)}`,
          categoryId: category.id,
          category: category.category,
          tool: row.tool,
          priority: priority(row),
          sourceStatus: row.sourceStatus,
          urls: row.urls,
          currentEvidence: row.evidence,
          captureReason: reason(row),
          blockedClaim: blockedClaim(row),
        }))
    )
    .sort((a, b) => {
      const weight = { high: 3, medium: 2, low: 1 };
      return weight[b.priority] - weight[a.priority];
    });

  const selected = typeof limit === "number" && limit > 0 ? targets.slice(0, limit) : targets;
  return {
    summary: {
      totalCategories: scoped.length,
      totalTargets: selected.length,
      highPriorityTargets: selected.filter((target) => target.priority === "high").length,
      blockedDatedClaims: selected.filter((target) => target.blockedClaim.startsWith("Blocks")).length,
    },
    targets: selected,
  };
}
