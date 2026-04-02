/**
 * @license
 * Copyright 2026 SUTRA-X
 * PostAgent - Basic System Enumeration after compromise
 */

import { BaseAgent, AgentResult } from './BaseAgent.js';

export class PostAgent extends BaseAgent {
  async run(target: string): Promise<AgentResult> {
    const context = this.memory.getTarget(target);
    const session = context.sessions[0] || '1'; // Default session ID for simulation

    console.log(`[PostAgent] Gathers system info for ${target} (Session: ${session})...`);

    const result = await this.toolEngine.run({
      tool: 'metasploit',
      action: 'session_cmd',
      params: { session, command: 'sysinfo' }
    });

    return {
      memoryUpdate: {
        lastAction: 'post-enumeration',
        systemInfo: result.output
      }
    };
  }
}
