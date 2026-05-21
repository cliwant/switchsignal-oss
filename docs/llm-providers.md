# LLM Providers

The local kit works with no LLM API by using deterministic generation.

## Deterministic

```bash
npm run pack -- --fixture examples/signals/mailerlite-free-tier.json --provider deterministic
```

Use this for tests, examples, and no-secret demos.

## OpenRouter

```bash
SWITCHSIGNAL_LLM_PROVIDER=openrouter
OPENROUTER_API_KEY=...
OPENROUTER_MODEL=anthropic/claude-sonnet-4.5
npm run pack -- --fixture examples/signals/mailerlite-free-tier.json --provider openrouter
```

The prompt tells the model to use only supplied evidence and return JSON. If generation fails, the CLI falls back to deterministic output.

LLM output is normalized against the deterministic contract. If a provider omits proof rows, client decision fields, execution checklist items, quality scoring, cannot-claim guardrails, or outcome feedback path, the kit fills those fields from the local deterministic builder before returning the pack.

## Ollama

```bash
ollama serve
ollama pull llama3.1
SWITCHSIGNAL_LLM_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434/v1
npm run pack -- --fixture examples/signals/mailerlite-free-tier.json --provider ollama --model llama3.1
```

## LM Studio Or Other OpenAI-Compatible Servers

```bash
SWITCHSIGNAL_LLM_PROVIDER=openai-compatible
OPENAI_COMPATIBLE_BASE_URL=http://localhost:1234/v1
OPENAI_COMPATIBLE_API_KEY=local
OPENAI_COMPATIBLE_MODEL=local-model
npm run pack -- --fixture examples/signals/mailerlite-free-tier.json --provider openai-compatible
```

Do not commit `.env` files or real provider keys.

## Required Output Shape

Every provider-generated campaign pack must preserve:

- client memo sections for Evidence, Source boundary, Before/after, Affected segment, Business impact, Proof table, Client delivery decision, Delivery quality score, Execution checklist, Outcome feedback path, and Cannot claim
- `proofTable[]` rows with `claim`, `evidence`, `boundary`, and `verificationStep`
- `clientDecision` with `recommendedDecision`, `reasonToActNow`, `reasonToWait`, `owner`, and `dueWindow`
- `executionChecklist[]`
- `qualityScore` with six 1-5 dimensions, average, and verdict

This makes local OpenRouter, Ollama, LM Studio, and deterministic runs comparable for OSS adoption demos.
