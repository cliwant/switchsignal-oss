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
