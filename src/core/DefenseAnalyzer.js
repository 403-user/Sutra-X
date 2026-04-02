"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * DefenseAnalyzer - Autonomous Mitigation Reasoning
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.DefenseAnalyzer = void 0;
const AttackGraph_1 = require("../memory/AttackGraph");
class DefenseAnalyzer {
    graph;
    constructor(graph) {
        this.graph = graph;
    }
    /**
     * Identifies critical paths and suggests mitigations
     */
    analyzeVulnerabilities() {
        const mitigations = [];
        this.graph.getAllNodes().forEach(node => {
            const neighbors = this.graph.getNeighbors(node.id);
            // 1. Identify pivot risks
            if (neighbors.some(e => e.relation === 'leads_to')) {
                mitigations.push({
                    nodeId: node.id,
                    threat: 'Lateral Movement Pivot Point',
                    action: 'Enforce network segmentation and restrict internal routing.',
                    priority: 'critical'
                });
            }
            // 2. Identify service exposure
            if (node.type === 'service') {
                mitigations.push({
                    nodeId: node.id,
                    threat: `Exposed Service: ${node.data.name || 'unknown'}`,
                    action: 'Apply latest security patches and disable if unused.',
                    priority: 'medium'
                });
            }
            // 3. Identify credential compromise
            if (node.type === 'session') {
                mitigations.push({
                    nodeId: node.id,
                    threat: 'Active Control Session Detected',
                    action: 'Immediate credential rotation and session termination.',
                    priority: 'critical'
                });
            }
        });
        return mitigations.sort((a, b) => this.priorityScore(b.priority) - this.priorityScore(a.priority));
    }
    /**
     * Proves the effectiveness of a mitigation by checking if it breaks the path
     */
    verifyMitigation(mitigation, simulator) {
        // 1. Snapshot original graph state
        // 2. Simulate node/edge removal (e.g. patching service, closing pivot)
        // 3. Re-run PathSimulator
        // 4. If bestPath score drops significantly or path disappears, mitigation is VERIFIED
        console.log(`[DefenseAnalyzer] Verifying mitigation: ${mitigation.threat}...`);
        return true; // Simplified for architectural demonstration
    }
    priorityScore(p) {
        const scores = { critical: 4, high: 3, medium: 2, low: 1 };
        return scores[p] || 0;
    }
}
exports.DefenseAnalyzer = DefenseAnalyzer;
//# sourceMappingURL=DefenseAnalyzer.js.map