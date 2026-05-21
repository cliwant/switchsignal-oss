export { categories, findCategory } from "./data/categories.js";
export { auditCategory, auditPortfolio } from "./core/audit.js";
export { buildBacklog, buildBacklogForCategory } from "./core/backlog.js";
export { buildCapturePlan } from "./core/capture-plan.js";
export { createSignalFromEvidence, selectEvidenceRow } from "./core/signal.js";
export { buildDeterministicPack } from "./core/pack.js";
export { generatePack } from "./llm/provider.js";
export type { CampaignPack, Category, EvidenceRow, Signal } from "./core/types.js";
