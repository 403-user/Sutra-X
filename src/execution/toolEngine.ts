/**
 * @license
 * Copyright 2026 SUTRA-X
 * Core Tool Engine - Handles abstraction of all offensive/recon tools
 */

import { SutraAction } from '../core/types.js';

export interface ToolResult {
  output: string;
  error?: string;
  data?: any;
}

export abstract class BaseTool {
  abstract name: string;
  abstract description: string;
  abstract execute(params: any): Promise<ToolResult>;
}

export class ToolEngine {
  private tools = new Map<string, BaseTool>();

  register(tool: BaseTool) {
    this.tools.set(tool.name, tool);
    console.log(`[ToolEngine] Registered: ${tool.name}`);
  }

  async run(action: SutraAction): Promise<ToolResult> {
    const tool = this.tools.get(action.tool);
    if (!tool) {
      throw new Error(`Tool not found: ${action.tool}`);
    }
    console.log(`[ToolEngine] Executing: ${action.tool}.${action.action}`);
    return await tool.execute({ ...action.params, action: action.action });
  }

  listTools() {
    return Array.from(this.tools.values()).map(t => ({ name: t.name, desc: t.description }));
  }
}
