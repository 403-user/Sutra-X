"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * PostAgent - Basic System Enumeration after compromise
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostAgent = void 0;
const BaseAgent_1 = require("./BaseAgent");
class PostAgent extends BaseAgent_1.BaseAgent {
    async run(target) {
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
exports.PostAgent = PostAgent;
//# sourceMappingURL=PostAgent.js.map