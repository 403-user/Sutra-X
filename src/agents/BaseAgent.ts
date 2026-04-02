/**
 * @license
 * Copyright 2026 SUTRA-X
 * BaseAgent - Standardized executor interface for all specialized agents
 */

import { ToolEngine, ToolResult } from '../execution/toolEngine.js';
import { MemoryGraph } from '../memory/MemoryGraph.js';

export interface AgentResult {
  memoryUpdate: Record<string, any>;
  goalAchieved?: boolean;
  error?: string;
}

export abstract class BaseAgent {
  constructor(
    protected toolEngine: ToolEngine,
    protected memory: MemoryGraph
  ) {}

  /**
   * Core execution logic for the agent
   * @param target The target IP/hostname
   * @param decision The parameters provided by the StrategyEngine
   */
  abstract run(target: string, decision: any): Promise<AgentResult>;
}
