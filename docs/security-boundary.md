# Security Boundary

This repository is designed to be public.

## Included

- public category evidence metadata
- deterministic generation logic
- optional local/external LLM adapters
- local file persistence
- public examples and fixtures
- tests and documentation

## Excluded

- hosted SwitchSignal credentials
- customer data
- tenant workspaces
- production snapshots
- billing or subscription records
- API keys
- private infrastructure configuration
- paid-only operator workflows
- proprietary internal prompts
- bulk outreach execution

## OSS Versus Hosted MCP

OSS users run the intelligence workflow locally and control their own model provider. Hosted MCP users connect an external agent to the paid SwitchSignal service. The hosted service enforces API-key scopes, subscription entitlement, MCP usage metering, rate limits, and audit logs.

Public MCP connector: [cliwant/switchsignal-mcp](https://github.com/cliwant/switchsignal-mcp)

## Secret Handling

- `.env`, `.env.local`, and `.switchsignal/` are ignored.
- Example env files must contain placeholders only.
- Tests use deterministic generation by default.
- The repository should never include live tokens, customer records, production database URLs, private keys, or hosted service API keys.
