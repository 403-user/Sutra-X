/**
 * @license
 * Copyright 2026 SUTRA-X
 * Exhaustive AI Provider Catalog (OpenClaw Port)
 */

import { SutraModelDescriptor } from '../models/modelDescriptor.js';

export const EXHAUSTIVE_CATALOG: SutraModelDescriptor[] = [
  // --- NATIVE / TIER-1 ---
  { id: 'gpt-4o', provider: 'openai', displayName: 'OpenAI GPT-4o', type: 'chat', local: false, transport: 'rest', auth: { method: 'bearer-token' }, capabilities: { chat: true, vision: true, tools: true, stream: true, reasoning: false } },
  { id: 'claude-3-7-sonnet', provider: 'anthropic', displayName: 'Anthropic Claude 3.7', type: 'reasoning', local: false, transport: 'rest', auth: { method: 'api-key', header: 'x-api-key' }, capabilities: { chat: true, vision: true, tools: true, stream: true, reasoning: true } },
  { id: 'gemini-1.5-pro', provider: 'google', displayName: 'Google Gemini 1.5 Pro', type: 'reasoning', local: false, transport: 'sdk', auth: { method: 'api-key' }, capabilities: { chat: true, vision: true, tools: true, stream: true, reasoning: true } },
  
  // --- FREE / HIGH-SPEED ---
  { id: 'llama-3.3-70b-versatile', provider: 'groq', displayName: 'Groq: Llama 3.3 (Ultra Fast/Free)', type: 'chat', local: false, transport: 'rest', auth: { method: 'bearer-token' }, baseUrl: 'https://api.groq.com/openai/v1', capabilities: { chat: true, vision: false, tools: true, stream: true, reasoning: false } },
  { id: 'deepseek-reasoner', provider: 'deepseek', displayName: 'DeepSeek R1 (Reasoning/Free Tier)', type: 'reasoning', local: false, transport: 'rest', auth: { method: 'bearer-token' }, baseUrl: 'https://api.deepseek.com', capabilities: { chat: true, vision: false, tools: true, stream: true, reasoning: true } },
  
  // --- GATEWAYS / AGGREGATORS ---
  { id: 'openrouter/auto', provider: 'openrouter', displayName: 'OpenRouter (Any Model)', type: 'chat', local: false, transport: 'rest', auth: { method: 'bearer-token' }, baseUrl: 'https://openrouter.ai/api/v1', capabilities: { chat: true, vision: true, tools: true, stream: true, reasoning: true } },
  
  // --- REGIONAL & SPECIALIZED ---
  { id: 'mistral-large-latest', provider: 'mistral', displayName: 'Mistral Large', type: 'chat', local: false, transport: 'rest', auth: { method: 'bearer-token' }, baseUrl: 'https://api.mistral.ai/v1', capabilities: { chat: true, vision: false, tools: true, stream: true, reasoning: false } },
  { id: 'grok-2-latest', provider: 'xai', displayName: 'xAI Grok 2', type: 'chat', local: false, transport: 'rest', auth: { method: 'bearer-token' }, baseUrl: 'https://api.x.ai/v1', capabilities: { chat: true, vision: true, tools: true, stream: true, reasoning: true } },
  
  // --- LOCAL / SELF-HOSTED ---
  { id: 'ollama/llama3', provider: 'ollama', displayName: 'Local: Ollama Llama 3', type: 'chat', local: true, transport: 'rest', auth: { method: 'none' }, baseUrl: 'http://localhost:11434/v1', capabilities: { chat: true, vision: false, tools: false, stream: true, reasoning: false } },
  { id: 'vllm/model', provider: 'vllm', displayName: 'Local: vLLM Server', type: 'chat', local: true, transport: 'rest', auth: { method: 'none' }, baseUrl: 'http://localhost:8000/v1', capabilities: { chat: true, vision: true, tools: true, stream: true, reasoning: false } }
];
