"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * GraphAnalyzer - Strategic Pathfinding Algorithms
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.GraphAnalyzer = void 0;
const AttackGraph_1 = require("../memory/AttackGraph");
class GraphAnalyzer {
    graph;
    constructor(graph) {
        this.graph = graph;
    }
    /**
     * Identifies hosts that are discovered but don't have an active session
     */
    findUnexploitedHosts() {
        return this.graph.getAllNodes().filter(node => {
            if (node.type !== 'host')
                return false;
            const neighbors = this.graph.getNeighbors(node.id);
            const hasSession = neighbors.some(e => e.relation === 'exploited_by');
            return !hasSession;
        });
    }
    /**
     * Finds compromised hosts that lead to new networks
     */
    findPivotPaths() {
        return this.graph.getAllNodes().filter(node => {
            const neighbors = this.graph.getNeighbors(node.id);
            return neighbors.some(e => e.relation === 'leads_to');
        });
    }
    /**
     * Scores nodes based on their strategic value
     */
    scoreNodes() {
        this.graph.getAllNodes().forEach(node => {
            let score = 0.5; // Base score
            const neighbors = this.graph.getNeighbors(node.id);
            if (neighbors.some(e => e.relation === 'leads_to'))
                score += 0.4; // High value pivot
            if (node.type === 'session')
                score += 0.3; // Active control
            node.score = Math.min(score, 1.0);
        });
    }
}
exports.GraphAnalyzer = GraphAnalyzer;
//# sourceMappingURL=GraphAnalyzer.js.map