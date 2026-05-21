import assert from "node:assert/strict";
import fs from "node:fs";
import { auditPortfolio, buildBacklog, buildCapturePlan, categories, createSignalFromEvidence, generatePack } from "../src/index.js";
import { selectEvidenceRow } from "../src/core/signal.js";

async function run() {
  const packageJson = JSON.parse(fs.readFileSync("package.json", "utf8")) as {
    scripts?: Record<string, string>;
  };
  const readme = fs.readFileSync("README.md", "utf8");
  assert.ok(packageJson.scripts?.["capture-plan"]);
  assert.ok(readme.includes("npm run capture-plan"));

  const audit = auditPortfolio(categories);
  assert.equal(audit.summary.totalCategories, 6);
  assert.ok(audit.summary.clientReadyCategories >= 6);
  assert.ok(audit.summary.datedOrCapturedEvidenceRows >= 6);

  const backlog = buildBacklog(categories);
  assert.ok(backlog.summary.totalTasks > 0);
  assert.ok(backlog.tasks.every((task) => Array.isArray(task.sourceUrls)));

  const capturePlan = buildCapturePlan(categories, "email-marketing", 3);
  assert.equal(capturePlan.summary.totalCategories, 1);
  assert.ok(capturePlan.targets.some((target) => target.tool === "MailerLite"));

  const email = categories.find((category) => category.id === "email-marketing-free-tier");
  assert.ok(email);
  const row = selectEvidenceRow(email, "MailerLite");
  const signal = createSignalFromEvidence(email, row);
  assert.equal(signal.competitorName, "MailerLite");
  assert.equal(signal.changeType, "free_tier_shrinkage");
  assert.equal(signal.confidence, "high");
  assert.ok(signal.beforeValue?.includes("1,000"));
  assert.ok(signal.afterValue?.includes("500"));
  assert.ok(signal.sourceBoundary.includes("official_dated_change"));
  assert.ok(signal.cannotClaim.length >= 2);

  const pack = await generatePack(signal, { provider: "deterministic" });
  assert.equal(pack.generationSource, "deterministic");
  assert.ok(pack.clientMemo.includes("## Evidence"));
  assert.ok(pack.clientMemo.includes("## Source boundary"));
  assert.ok(pack.clientMemo.includes("## Proof table"));
  assert.ok(pack.clientMemo.includes("## Client delivery decision"));
  assert.ok(pack.clientMemo.includes("## Delivery quality score"));
  assert.ok(pack.clientMemo.includes("## Execution checklist"));
  assert.ok(pack.clientMemo.includes("## Outcome feedback path"));
  assert.ok(pack.proofTable.length >= 4);
  assert.ok(pack.proofTable.every((row) => row.claim && row.evidence && row.boundary && row.verificationStep));
  assert.ok(pack.clientDecision.recommendedDecision.includes("campaign"));
  assert.ok(pack.clientDecision.reasonToActNow.includes("MailerLite"));
  assert.ok(pack.executionChecklist.length >= 5);
  assert.ok(pack.qualityScore.average >= 4);
  assert.ok(pack.qualityScore.verdict.includes("Client-ready"));
  assert.ok(pack.searchKeywords.some((keyword) => keyword.includes("MailerLite")));
  assert.ok(pack.migrationChecklist.length >= 5);
  assert.ok(pack.cannotClaim.includes("Do not say all email marketing free tiers are shrinking."));

  process.stdout.write("switchsignal-oss core tests passed\n");
}

run().catch((error) => {
  process.stderr.write(`${error instanceof Error ? error.stack ?? error.message : String(error)}\n`);
  process.exitCode = 1;
});
