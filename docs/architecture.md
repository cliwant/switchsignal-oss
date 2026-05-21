# Architecture

SwitchSignal OSS is a local TypeScript package. It has no hosted backend dependency and no SwitchSignal service dependency.

## Layers

- `src/data/categories.ts`: curated public category evidence and claim boundaries.
- `src/core/audit.ts`: category readiness and source-status audit.
- `src/core/backlog.ts`: evidence backlog for missing before/after, source archive, and reaction work.
- `src/core/capture-plan.ts`: capture targets for public source review.
- `src/core/signal.ts`: transforms a source row into a bounded migration-moment signal.
- `src/core/pack.ts`: deterministic campaign-pack generation.
- `src/core/storage.ts`: local `.switchsignal/workspace.json` persistence.
- `src/llm/provider.ts`: optional OpenRouter or OpenAI-compatible generation.
- `src/cli/index.ts`: local CLI entrypoint.

## Data Boundary

The bundled category data is public-source metadata, claim boundaries, and example evidence rows. It does not include hosted customer data, paid-only snapshots, production API keys, private prompts, or internal operator workflows.

## Local Workspace

CLI commands that create signals or packs save to:

```text
.switchsignal/workspace.json
```

This path is gitignored. Users can delete it at any time without affecting the repository.

## Hosted Service Boundary

The hosted SwitchSignal product adds account auth, tenant workspaces, billing, entitlement, usage metering, alerting, operator observability, and hosted MCP/API access. Those concerns are intentionally absent here so developers can run the core locally.
