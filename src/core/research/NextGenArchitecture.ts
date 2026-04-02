/**
 * @license
 * Copyright 2026 SUTRA-X
 * Research Asset: Next-Generation Architecture Blueprint
 */

export const NEXT_GEN_ARCHITECTURE_PLAN = `
# SUTRA-X Next-Generation Architecture Blueprint

## Current State vs. Target State
- **Current**: \`models.json -> provider=openai/google -> if/else dispatch -> authMethod\`
- **Target**: \`models.json -> Provider Registry -> Auth Adapter -> Transport Adapter -> Capability Layer -> Unified Runtime\`

## 1. The Strong Schema (Capability-Aware)
Models are no longer just strings; they are comprehensive operational profiles.
\`\`\`json
{
  "id": "claude-proxy",
  "provider": "anthropic",
  "transport": "openai-compatible",
  "baseUrl": "https://openrouter.ai/api/v1",
  "auth": {
    "method": "api-key",
    "source": "env",
    "key": "OPENROUTER_API_KEY"
  },
  "capabilities": {
    "chat": true, "vision": true, "tools": true, "reasoning": true
  }
}
\`\`\`

## 2. Pluggable Registries (Eliminating if/else)
- **Provider Registry**: \`OpenAICompatibleAdapter\`, \`GoogleGeminiAdapter\`, \`AnthropicAdapter\`, \`OllamaAdapter\`.
- **Auth Plugins**: \`ApiKey\`, \`BearerToken\`, \`OAuthRefreshToken\`, \`BrowserSession\`, \`DeviceCode\`.
- **Transport Abstraction**: \`REST\`, \`SSE Streaming\`, \`WebSocket\`, \`gRPC\`, \`Local Pipe\`.

## 3. Automatic Provider Discovery (Zero-Config)
Instead of forcing users to write JSON, SUTRA-X will scan common local ports:
- \`http://localhost:11434\` -> Auto-mount Ollama
- \`http://localhost:1234/v1/models\` -> Auto-mount LM Studio
- \`http://localhost:8000/v1/models\` -> Auto-mount vLLM

## 4. Capability-Based Routing (The Ultimate AI Feature)
SUTRA-X agents will no longer request a specific model (e.g., "Use GPT-4"). Instead, they will request capabilities:
\`routeTask({ needsVision: true, needsTools: true, maxLatency: 500 })\`
The Kernel dynamically selects the optimal model (e.g., routing to local Llama for speed, or Cloud Claude for heavy reasoning).

## 5. Security Finalization
Move credentials out of \`models.json\` entirely.
Use secure references: \`"credentialRef": "keychain://sutra/openrouter"\`

## Recommended Upgrade Order
1. Rich Auth Object (Done)
2. Adapter Registry (Pending)
3. Auth Plugins (Pending)
4. Transport Abstraction (Pending)
5. Auto-Discovery (Pending)
6. Capability Routing (Pending)
7. Plugin Install System (Pending)
8. Encrypted Credential Store (Pending)
`;
