#!/usr/bin/env node
import fs from "node:fs";
import { categories, findCategory } from "../data/categories.js";
import { auditPortfolio } from "../core/audit.js";
import { buildBacklog } from "../core/backlog.js";
import { buildCapturePlan } from "../core/capture-plan.js";
import { selectEvidenceRow, createSignalFromEvidence } from "../core/signal.js";
import { generatePack, type LlmProviderName } from "../llm/provider.js";
import { savePack, saveSignal } from "../core/storage.js";
import type { Signal } from "../core/types.js";
import { numberArg, parseArgs, stringArg } from "./args.js";

const command = process.argv[2] ?? "help";
const args = parseArgs(process.argv.slice(3));

function writeJson(value: unknown) {
  process.stdout.write(`${JSON.stringify(value, null, 2)}\n`);
}

function providerArg(): LlmProviderName {
  const provider = stringArg(args, "provider") ?? process.env.SWITCHSIGNAL_LLM_PROVIDER ?? "deterministic";
  if (["deterministic", "openrouter", "openai-compatible", "ollama"].includes(provider)) {
    return provider as LlmProviderName;
  }
  throw new Error(`Unknown provider: ${provider}`);
}

function loadSignalFromFixture(): Signal {
  const fixture = stringArg(args, "fixture");
  if (!fixture) throw new Error("--fixture is required");
  return JSON.parse(fs.readFileSync(fixture, "utf8")) as Signal;
}

async function main() {
  if (command === "help") {
    process.stdout.write(`SwitchSignal OSS local kit

Commands:
  demo       Print portfolio audit, backlog, and capture targets.
  audit      Print category audit.
  analyze    Create a local signal from category evidence.
  pack       Generate a campaign pack from a signal fixture.
  report     Generate a markdown client memo from a signal fixture.

Examples:
  npm run demo
  npm run analyze -- --category email-marketing --competitor MailerLite
  npm run pack -- --fixture examples/signals/mailerlite-free-tier.json --provider deterministic
  npm run pack -- --fixture examples/signals/mailerlite-free-tier.json --provider ollama --model llama3.1
`);
    return;
  }

  if (command === "demo") {
    writeJson({
      product: "SwitchSignal OSS local kit",
      purpose:
        "Run evidence-bound market dislocation analysis locally without a SwitchSignal hosted account.",
      audit: auditPortfolio(categories).summary,
      backlog: buildBacklog(categories).summary,
      capturePlan: buildCapturePlan(categories, undefined, 8).summary,
      firstTargets: buildCapturePlan(categories, undefined, 5).targets,
    });
    return;
  }

  if (command === "audit") {
    writeJson(auditPortfolio(categories));
    return;
  }

  if (command === "analyze") {
    const categoryInput = stringArg(args, "category");
    const competitor = stringArg(args, "competitor");
    const category = findCategory(categoryInput) ?? categories[0];
    const row = selectEvidenceRow(category, competitor);
    const signal = createSignalFromEvidence(category, row);
    saveSignal(signal);
    writeJson({ signal, savedTo: ".switchsignal/workspace.json" });
    return;
  }

  if (command === "pack") {
    const signal = loadSignalFromFixture();
    const pack = await generatePack(signal, {
      provider: providerArg(),
      model: stringArg(args, "model"),
    });
    savePack(signal.id, pack);
    writeJson({ pack, savedTo: ".switchsignal/workspace.json" });
    return;
  }

  if (command === "report") {
    const signal = loadSignalFromFixture();
    const pack = await generatePack(signal, {
      provider: providerArg(),
      model: stringArg(args, "model"),
    });
    process.stdout.write(`${pack.clientMemo}\n`);
    return;
  }

  if (command === "capture-plan") {
    writeJson(
      buildCapturePlan(
        categories,
        stringArg(args, "category"),
        numberArg(args, "limit")
      )
    );
    return;
  }

  throw new Error(`Unknown command: ${command}`);
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`switchsignal error: ${message}\n`);
  process.exitCode = 1;
});
