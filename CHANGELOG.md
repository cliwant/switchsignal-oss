# Changelog

## Unreleased

- Added the missing `npm run capture-plan` script and included it in smoke
  coverage so the README quickstart command set stays runnable.
- Added proof tables, client delivery decisions, execution checklists, and quality scoring to OSS campaign packs.
- Added normalization so OpenRouter, Ollama, and OpenAI-compatible outputs fall back to deterministic client-delivery fields when models omit required sections.
- Expanded tests and docs for the client-ready campaign pack contract.

## 0.1.0 - 2026-05-21

- Initial public local-first OSS kit.
- Added category audit, evidence backlog, capture-plan, signal, deterministic campaign-pack, and local workspace persistence.
- Added optional OpenRouter, Ollama, and OpenAI-compatible generation.
- Added tests, fixture, quickstart, architecture, LLM provider, and security-boundary docs.
