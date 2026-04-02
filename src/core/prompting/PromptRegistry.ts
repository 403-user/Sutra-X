/**
 * @license
 * Copyright 2026 SUTRA-X
 * PromptRegistry - Support for User Custom Overrides
 */

import { AGENT_TEMPLATES } from './AgentTemplates.js';
import { TOOL_TEMPLATES } from './ToolTemplates.js';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as os from 'node:os';

export class PromptRegistry {
  private customPromptDir: string;

  constructor() {
    this.customPromptDir = path.join(os.homedir(), '.sutra-x', 'prompts');
    if (!fs.existsSync(this.customPromptDir)) {
        fs.mkdirSync(this.customPromptDir, { recursive: true });
    }
  }

  getAgentTemplate(agent: string): string {
    const customPath = path.join(this.customPromptDir, `${agent.toLowerCase()}_custom.md`);
    if (fs.existsSync(customPath)) {
        return fs.readFileSync(customPath, 'utf-8');
    }
    return AGENT_TEMPLATES[agent] || '';
  }

  getToolTemplate(tool: string): string {
    const customPath = path.join(this.customPromptDir, `${tool.toLowerCase()}_custom.md`);
    if (fs.existsSync(customPath)) {
        return fs.readFileSync(customPath, 'utf-8');
    }
    return TOOL_TEMPLATES[tool] || '';
  }
}
