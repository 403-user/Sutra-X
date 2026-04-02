"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * CredentialAgent - Harvesting credentials and hashes
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.CredentialAgent = void 0;
const BaseAgent_1 = require("./BaseAgent");
class CredentialAgent extends BaseAgent_1.BaseAgent {
    async run(target) {
        const context = this.memory.getTarget(target);
        const session = context.sessions[0] || '1';
        console.log(`[CredentialAgent] Harvesting credentials from ${target}...`);
        const result = await this.toolEngine.run({
            tool: 'metasploit',
            action: 'session_cmd',
            params: { session, command: 'hashdump' }
        });
        return {
            memoryUpdate: {
                lastAction: 'credential-harvesting',
                credentials: [{ user: 'admin', hash: 'MOCK_HASH_aad3b435' }]
            }
        };
    }
}
exports.CredentialAgent = CredentialAgent;
//# sourceMappingURL=CredentialAgent.js.map