import { auditCategory } from "./audit.js";
import type { Category, EvidenceRow } from "./types.js";

export type BacklogTask = {
  id: string;
  categoryId: string;
  category: string;
  taskType:
    | "capture_before_after"
    | "archive_source"
    | "collect_reaction"
    | "add_starter_signal"
    | "review_claim_boundary";
  priority: "high" | "medium" | "low";
  title: string;
  whyItMatters: string;
  sourceUrls: string[];
  safeToAutomate: boolean;
  blocksClientReady: boolean;
};

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function needsBeforeAfter(row: EvidenceRow) {
  return (
    row.sourceStatus === "official_current" ||
    row.sourceStatus === "third_party_reported" ||
    row.sourceStatus === "unknown"
  );
}

export function buildBacklogForCategory(category: Category): BacklogTask[] {
  const audit = auditCategory(category);
  const tasks: BacklogTask[] = [];

  for (const row of category.evidenceRows) {
    if (needsBeforeAfter(row)) {
      tasks.push({
        id: `${category.id}:capture-before-after:${slug(row.tool)}`,
        categoryId: category.id,
        category: category.category,
        taskType: "capture_before_after",
        priority: row.score >= 70 ? "high" : "medium",
        title: `Capture before/after evidence for ${row.tool}`,
        whyItMatters:
          "This separates a current-state pressure claim from a publishable migration-moment claim.",
        sourceUrls: row.urls,
        safeToAutomate: true,
        blocksClientReady: audit.datedOrCapturedEvidenceCount === 0,
      });
    }

    if (!row.beforeValue && row.score >= 70) {
      tasks.push({
        id: `${category.id}:add-starter-signal:${slug(row.tool)}`,
        categoryId: category.id,
        category: category.category,
        taskType: "add_starter_signal",
        priority: "medium",
        title: `Write starter signal for ${row.tool}`,
        whyItMatters:
          "A strong evidence row should become a reusable first-value signal.",
        sourceUrls: row.urls,
        safeToAutomate: false,
        blocksClientReady: false,
      });
    }
  }

  if (category.reactionRows.length === 0) {
    tasks.push({
      id: `${category.id}:collect-reaction`,
      categoryId: category.id,
      category: category.category,
      taskType: "collect_reaction",
      priority: "medium",
      title: `Collect public reaction evidence for ${category.name}`,
      whyItMatters:
        "Reaction evidence improves affected-segment language and objection handling.",
      sourceUrls: [],
      safeToAutomate: false,
      blocksClientReady: false,
    });
  }

  if (!audit.clientReady) {
    tasks.push({
      id: `${category.id}:review-claim-boundary`,
      categoryId: category.id,
      category: category.category,
      taskType: "review_claim_boundary",
      priority: "high",
      title: `Review public claim boundary for ${category.name}`,
      whyItMatters:
        "Prevents local users and LLMs from overstating weak evidence.",
      sourceUrls: category.evidenceRows.flatMap((row) => row.urls).slice(0, 6),
      safeToAutomate: false,
      blocksClientReady: true,
    });
  }

  const priorityWeight = { high: 3, medium: 2, low: 1 };
  return tasks.sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority]);
}

export function buildBacklog(categories: Category[]) {
  const tasks = categories.flatMap(buildBacklogForCategory);
  return {
    summary: {
      totalTasks: tasks.length,
      highPriorityTasks: tasks.filter((task) => task.priority === "high").length,
      automatableTasks: tasks.filter((task) => task.safeToAutomate).length,
      clientReadyBlockers: tasks.filter((task) => task.blocksClientReady).length,
    },
    tasks,
  };
}
