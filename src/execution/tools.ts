/**
 * @license
 * Copyright 2026 SUTRA-X
 * Core Tools Implementations (Nmap, Shell)
 */

import { BaseTool, ToolResult } from './toolEngine.js';
import { exec } from 'node:child_process';
import { promisify } from 'node:util';

const execPromise = promisify(exec);

export class ShellTool extends BaseTool {
  name = 'shell';
  description = 'Direct shell access (Unix-style)';

  async execute(params: { command: string }): Promise<ToolResult> {
    try {
      const { stdout, stderr } = await execPromise(params.command);
      return { output: stdout, error: stderr || undefined };
    } catch (e: any) {
      return { output: '', error: e.message };
    }
  }
}

export class NmapTool extends BaseTool {
  name = 'nmap';
  description = 'Network scanner for recon';

  async execute(params: { target: string, flags?: string }): Promise<ToolResult> {
    const flags = params.flags || '-sV -T4';
    const command = `nmap ${flags} ${params.target}`;
    try {
      const { stdout, stderr } = await execPromise(command);
      return { output: stdout, error: stderr || undefined };
    } catch (e: any) {
      return { output: '', error: e.message };
    }
  }
}
