/**
 * @license
 * Copyright 2026 SUTRA-X
 * Gemini Integration - Real Reasoning Version
 */

import { SutraStep } from './types.js';
import { SYSTEM_PROMPT } from './prompts.js';
import { ProviderBridge } from './providers/providerBridge.js';

export class GeminiPlanner {
  private bridge: ProviderBridge;

  constructor(bridge?: ProviderBridge) {
    this.bridge = bridge || new ProviderBridge();
  }

  async plan(goal: string, memory: any, history: SutraStep[]): Promise<SutraStep> {
    const prompt = `
${SYSTEM_PROMPT}

MISSION GOAL: ${goal}
CURRENT TARGET CONTEXT:
${JSON.stringify(memory, null, 2)}

MISSION HISTORY:
${history.map(s => `- Thought: ${s.thought}\n  Tool: ${s.plan.tool}(${JSON.stringify(s.plan.params)})`).join('\n')}

Based on the mission history and current context, decide the next logical step.
Respond in JSON format:
{
  "thought": "your reasoning here",
  "plan": {
    "tool": "nmap|metasploit|shell|DONE",
    "action": "action_name",
    "params": { ... }
  }
}
`;

    try {
      // Find a Gemini model
      const models = this.bridge.getAuthenticatedModels();
      const geminiModel = models.find(m => m.provider === 'google') || models[0];
      
      if (!geminiModel) {
          throw new Error("No AI models authenticated.");
      }

      const response = await this.bridge.callModel(geminiModel.id, prompt);
      
      // Basic JSON extraction from markdown
      const jsonStr = response.match(/\{[\s\S]*\}/)?.[0] || response;
      return JSON.parse(jsonStr);
    } catch (e: any) {
      console.error(`[GeminiPlanner] API Error, falling back to heuristic: ${e.message}`);
      return this.heuristicPlan(goal, memory, history);
    }
  }

  private heuristicPlan(goal: string, memory: any, history: SutraStep[]): SutraStep {
    // Fallback logic for when API is down or not authenticated
    const isEnumerationGoal = goal.toLowerCase().includes('port') || goal.toLowerCase().includes('service');
    const alreadyScanned = history.some(s => s.plan.tool === 'nmap');

    if (isEnumerationGoal && alreadyScanned) {
      return {
        thought: "I have successfully identified the open ports and services. Mission Complete.",
        plan: { tool: 'shell', action: 'shell', params: { command: 'echo "Task Completed"' } }
      };
    }

    if (history.length === 0) {
      return {
        thought: "Initiating reconnaissance.",
        plan: {
          tool: 'nmap',
          action: 'scan',
          params: { target: memory.ip || '127.0.0.1', flags: '-sV' }
        }
      };
    }

    return {
      thought: "Mission complete.",
      plan: { tool: 'shell', action: 'shell', params: { command: 'echo "Done"' } }
    };
  }
}
