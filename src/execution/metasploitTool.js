"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * MetasploitTool - High-level AI interface for MSF exploits
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetasploitTool = void 0;
const toolEngine_1 = require("./toolEngine");
const MsfRpcClient_1 = require("./MsfRpcClient");
class MetasploitTool extends toolEngine_1.BaseTool {
    name = 'metasploit';
    description = 'Metasploit Framework exploitation engine';
    client;
    initialized = false;
    constructor() {
        super();
        this.client = new MsfRpcClient_1.MsfRpcClient();
    }
    async init() {
        if (this.initialized)
            return;
        this.initialized = await this.client.login();
    }
    async execute(params) {
        await this.init();
        if (!this.initialized) {
            return { output: '', error: 'Metasploit RPC not available.' };
        }
        try {
            const { module, payload, options } = params;
            // 1. Module configuration
            console.log(`[MetasploitTool] Preparing exploit: ${module}`);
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
                const { session, command } = params;
                console.log(`[MetasploitTool] Running command '${command}' on session ${session}`);
                // Using session.meterpreter_read/write or shell equivalent
                // For simulation, we return a mock structured response
                return {
                    output: `Results for ${command} on session ${session}...`,
                    data: { status: 'success', command, session }
                };
            }
            return { output: '', error: `Unknown action: ${action}` };
        }
        catch (e) {
            return { output: '', error: e.message };
        }
    }
    async listSessions() {
        await this.init();
        return await this.client.call("session.list");
    }
}
exports.MetasploitTool = MetasploitTool;
//# sourceMappingURL=metasploitTool.js.map