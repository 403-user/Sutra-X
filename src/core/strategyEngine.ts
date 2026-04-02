/**
 * @license
 * Copyright 2026 SUTRA-X
 * Core Strategy Engine - The Brain of Sutra-X
 */

import { GeminiPlanner } from './gemini.js';
import { MemoryGraph, TargetNode } from '../memory/MemoryGraph.js';
import { ScoringEngine, ExploitOption } from './ScoringEngine.js';
import { ProviderBridge } from './providers/providerBridge.js';

export class StrategyEngine {
  private planner: GeminiPlanner;
  private scorer: ScoringEngine;

  constructor(private goal: string, bridge?: ProviderBridge) {
    this.planner = new GeminiPlanner(bridge);
    this.scorer = new ScoringEngine();
  }

  /**
   * Brain of the system: Decides WHO and WHAT
   * @param context Current Target context from MemoryGraph
   */
  async decide(context: TargetNode): Promise<any> {
    // 1. Get strategic plan from Gemini
    const step = await this.planner.plan(
      this.goal,
      context,
      []
    );

    // 2. Map to Agent
    let agent = 'recon';
    if (step.plan.tool === 'metasploit') {
        agent = 'exploit';
        if (step.plan.action === 'session_cmd') {
            if (step.plan.params.command === 'sysinfo') agent = 'post';
            if (step.plan.params.command === 'hashdump') agent = 'credential';
            if (step.plan.params.command === 'ipconfig') agent = 'network';
        }
    }
    if (step.plan.tool === 'shell') agent = 'recon';

    return {
      agent,
      thought: step.thought,
      params: step.plan.params,
      options: step.options
    };
  }
}
