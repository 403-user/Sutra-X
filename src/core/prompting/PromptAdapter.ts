/**
 * @license
 * Copyright 2026 SUTRA-X
 * Provider-Specific Prompt Adapters
 */

export class PromptAdapter {
  adapt(prompt: string, provider: string): string {
    switch (provider.toLowerCase()) {
      case 'openai':
        return prompt + "\nRespond with raw JSON only. No markdown.";
      case 'anthropic':
        return prompt + "\n<instructions>Return your response inside JSON tags.</instructions>";
      case 'ollama':
      case 'llama':
        return prompt + "\nBe brief. Output JSON only.";
      default:
        return prompt;
    }
  }
}
