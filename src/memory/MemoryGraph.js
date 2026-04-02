"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * MemoryGraph - Persistent Target Intelligence
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemoryGraph = void 0;
class MemoryGraph {
    targets = {};
    getTarget(ip) {
        if (!this.targets[ip]) {
            this.targets[ip] = {
                ip,
                ports: [],
                services: {},
                vulns: [],
                exploitsTried: [],
                sessions: []
            };
        }
        return this.targets[ip];
    }
    update(ip, data) {
        const target = this.getTarget(ip);
        // Deep merge for specific fields if needed
        if (data.services) {
            target.services = { ...target.services, ...data.services };
        }
        if (data.exploitsTried) {
            target.exploitsTried = Array.from(new Set([...target.exploitsTried, ...data.exploitsTried]));
        }
        if (data.sessions) {
            target.sessions = Array.from(new Set([...target.sessions, ...data.sessions]));
        }
        // Standard assignment for others
        Object.assign(target, { ...data, services: target.services, exploitsTried: target.exploitsTried });
    }
    getAllTargets() {
        return Object.values(this.targets);
    }
}
exports.MemoryGraph = MemoryGraph;
//# sourceMappingURL=MemoryGraph.js.map