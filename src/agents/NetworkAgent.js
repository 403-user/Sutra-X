"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * NetworkAgent - Discovering internal network architecture
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkAgent = void 0;
const BaseAgent_1 = require("./BaseAgent");
class NetworkAgent extends BaseAgent_1.BaseAgent {
    async run(target) {
        const context = this.memory.getTarget(target);
        const session = context.sessions[0] || '1';
        console.log(`[NetworkAgent] Discovering internal network for ${target}...`);
        const result = await this.toolEngine.run({
            tool: 'metasploit',
            action: 'session_cmd',
            params: { session, command: 'ipconfig' }
        });
        return {
            memoryUpdate: {
                lastAction: 'internal-network-discovery',
                internalNetwork: ['10.10.10.11', '10.10.10.12'] // Mock discovery
            }
        };
    }
}
exports.NetworkAgent = NetworkAgent;
//# sourceMappingURL=NetworkAgent.js.map