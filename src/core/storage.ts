import fs from "node:fs";
import path from "node:path";
import type { CampaignPack, Signal } from "./types.js";

export type Workspace = {
  createdAt: string;
  signals: Signal[];
  packs: Array<{ signalId: string; pack: CampaignPack; createdAt: string }>;
};

export function workspacePath(cwd = process.cwd()) {
  return path.join(cwd, ".switchsignal", "workspace.json");
}

export function loadWorkspace(cwd = process.cwd()): Workspace {
  const file = workspacePath(cwd);
  if (!fs.existsSync(file)) {
    return { createdAt: new Date().toISOString(), signals: [], packs: [] };
  }
  return JSON.parse(fs.readFileSync(file, "utf8")) as Workspace;
}

export function saveWorkspace(workspace: Workspace, cwd = process.cwd()) {
  const file = workspacePath(cwd);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(workspace, null, 2)}\n`);
}

export function saveSignal(signal: Signal, cwd = process.cwd()) {
  const workspace = loadWorkspace(cwd);
  workspace.signals = workspace.signals.filter((existing) => existing.id !== signal.id);
  workspace.signals.push(signal);
  saveWorkspace(workspace, cwd);
}

export function savePack(signalId: string, pack: CampaignPack, cwd = process.cwd()) {
  const workspace = loadWorkspace(cwd);
  workspace.packs.push({ signalId, pack, createdAt: new Date().toISOString() });
  saveWorkspace(workspace, cwd);
}
