/**
 * @license
 * Copyright 2026 SUTRA-X
 * DynamicBuilder - NextGen Intent-Based Prompter (Layer 9)
 */

import { BASE_SYSTEM_PROMPT } from './BasePrompt.js';
import { PromptRegistry } from './PromptRegistry.js';
import { MissionMemory } from '../orchestration/nextgen/MissionMemory.js';
import { CommandBuilder } from '../orchestration/nextgen/CommandBuilder.js';
import { PromptAdapter } from './PromptAdapter.js';

export class DynamicBuilder {
  private registry = new PromptRegistry();
  private adapter = new PromptAdapter();
  private cmdBuilder = new CommandBuilder();

  build(agent: string, memory: MissionMemory, goal: string, provider: string = 'ollama'): string {
    const base = BASE_SYSTEM_PROMPT;
    const agentTpl = this.registry.getAgentTemplate(agent);
    
    // Layer 6: Inject Structured Memory
    const runtime = `
Target: ${memory.state.target}
Known Facts: ${JSON.stringify(memory.state.known_facts)}
Completed Steps: ${JSON.stringify(memory.state.completed_steps)}
Blocked Tools: ${JSON.stringify(memory.state.blocked_tools)}
Last Observation: ${memory.state.last_observation}
    `.trim();

    // Layer 9: Inject Command Templates
    const templates = this.cmdBuilder.getAvailableTemplatesString();

    const prompt = `
${base}

[ROLE]
${agentTpl}

[AVAILABLE TOOL TEMPLATES]
You must select one of these exact templates. Do not invent commands.
${templates}

[MISSION MEMORY]
${runtime}

[SCHEMA]
Return ONLY a JSON object:
{
  "thought": "your reasoning based on the last observation",
  "tool": "the exact tool name",
  "template": "the exact template name from the list above",
  "confidence": 1.0
}

[TASK]
Goal: ${goal}
Response: 
`.trim();

    return this.adapter.adapt(prompt, provider);
  }
}
