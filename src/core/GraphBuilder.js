"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * GraphBuilder - Translating intelligence into relational nodes
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.GraphBuilder = void 0;
const AttackGraph_1 = require("../memory/AttackGraph");
const MemoryGraph_1 = require("../memory/MemoryGraph");
class GraphBuilder {
    graph;
    constructor(graph) {
        this.graph = graph;
    }
    /**
     * Translates flat MemoryGraph targets into the AttackGraph
     */
    buildFromTarget(target) {
        // 1. Add Host Node
        this.graph.addNode({
            id: target.ip,
            type: 'host',
            data: { ip: target.ip, os: target.systemInfo }
        });
        // 2. Add Service Nodes
        if (target.ports) {
            target.ports.forEach(port => {
                const serviceId = `${target.ip}:${port}`;
                this.graph.addNode({
                    id: serviceId,
                    type: 'service',
                    data: { port, name: target.services[port] }
                });
                this.graph.addEdge({
                    from: target.ip,
                    to: serviceId,
                    relation: 'has_port'
                });
            });
        }
        // 3. Add Session Nodes
        if (target.sessions) {
            target.sessions.forEach(sid => {
                const sessionId = `session:${sid}`;
                this.graph.addNode({
                    id: sessionId,
                    type: 'session',
                    data: { sid }
                });
                this.graph.addEdge({
                    from: target.ip,
                    to: sessionId,
                    relation: 'exploited_by'
                });
            });
        }
        // 4. Add Pivot Links
        const internalNet = target.internalNetwork || [];
        internalNet.forEach((neighbor) => {
            this.graph.addNode({
                id: neighbor,
                type: 'host',
                data: { ip: neighbor, discoveredVia: target.ip }
            });
            this.graph.addEdge({
                from: target.ip,
                to: neighbor,
                relation: 'leads_to'
            });
        });
    }
}
exports.GraphBuilder = GraphBuilder;
//# sourceMappingURL=GraphBuilder.js.map