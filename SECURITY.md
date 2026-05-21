# Security Policy

Report security concerns privately through GitHub security advisories for this repository.

## Public Boundary

This repository should contain only public, local-first code and example data. It must not contain hosted service credentials, customer data, production environment values, private infrastructure, or proprietary operator workflows.

## Supported Use

The local kit is intended for offline or user-controlled execution. If you use an external LLM provider, your prompts and evidence are sent to that provider according to your own configuration.

## Do Not Report As Vulnerabilities

- The deterministic generator not using an LLM.
- Local `.switchsignal/workspace.json` being readable by the local user.
- Hosted MCP features being absent from this repo.

Hosted MCP issues should be reported against the hosted service or connector repository.
