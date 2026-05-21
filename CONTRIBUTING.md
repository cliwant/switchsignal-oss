# Contributing

Contributions should improve evidence quality, local developer experience, output trustworthiness, or public documentation without crossing the hosted-service boundary.

## Local Setup

```bash
npm install
npm run test
npm run type-check
npm run build
npm run smoke
```

## Good Contributions

- new public-source category evidence with clear source status
- safer claim-boundary wording
- better deterministic campaign-pack structure
- local LLM provider improvements
- tests for evidence quality and cannot-claim guardrails
- documentation that makes local use easier

## Not Accepted Here

- hosted service secrets
- customer data
- proprietary internal prompts
- bulk outreach automation
- code that requires a paid SwitchSignal account to run local examples

## Pull Request Checklist

- Tests pass.
- New evidence rows include source URLs and source status.
- Unsupported claims are explicitly listed as cannot-claim guardrails.
- No `.env`, token, customer data, or private infra reference is included.
