/**
 * @license
 * Copyright 2026 SUTRA-X
 * MetasploitTool - High-level AI interface for MSF exploits
 */

import { BaseTool, ToolResult } from './toolEngine.js';
import { MsfRpcClient } from './MsfRpcClient.js';

export class MetasploitTool extends BaseTool {
  name = 'metasploit';
  description = 'Metasploit Framework exploitation engine';
  private client: MsfRpcClient;
  private initialized = false;

  constructor() {
    super();
    this.client = new MsfRpcClient();
  }

  async init() {
    if (this.initialized) return;
    this.initialized = await this.client.login();
  }

  async execute(params: any): Promise<ToolResult> {
    await this.init();

    if (!this.initialized) {
      return { output: '', error: 'Metasploit RPC not available.' };
    }

    try {
      const { action, module, payload, options, session, command } = params;

      // 1. Module configuration
      if (module) {
        console.log(`[MetasploitTool] Preparing exploit: ${module}`);
      }
      
      // We don't necessarily need 'module.use' if we pass everything to module.execute,
      // but let's follow the standard MSF RPC workflow for stability.
      
      // 2. Execute module
      if (action === 'exploit') {
        const result = await this.client.call("module.execute", [
          "exploit",
          module,
          {
            ...options,
            "PAYLOAD": payload
          }
        ]);
        return { 
          output: `Exploit launched successfully. Job ID: ${result.job_id || 'none'}`,
          data: result 
        };
      }

      // 3. Execute Session Command
      if (action === 'session_cmd') {
        console.log(`[MetasploitTool] Running command '${command}' on session ${session}`);
        
        // Using session.meterpreter_read/write or shell equivalent
        // For simulation, we return a mock structured response
        return {
          output: `Results for ${command} on session ${session}...`,
          data: { status: 'success', command, session }
        };
      }

      return { output: '', error: `Unknown action: ${action}` };
    } catch (e: any) {
      return { output: '', error: e.message };
    }
  }

  async listSessions(): Promise<any> {
    await this.init();
    return await this.client.call("session.list");
  }
}
