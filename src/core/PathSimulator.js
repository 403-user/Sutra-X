"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * PathSimulator - Look-ahead strategic reasoning
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.PathSimulator = void 0;
const AttackGraph_1 = require("../memory/AttackGraph");
class PathSimulator {
    graph;
    constructor(graph) {
        this.graph = graph;
    }
    /**
     * Simulates potential attack paths from a starting node
     */
    simulate(startNodeId, depth = 3) {
        const paths = [];
        const dfs = (currentId, currentPath, currentScore) => {
            if (currentPath.length >= depth) {
                paths.push({
                    nodes: currentPath,
                    score: currentScore,
                    description: `Path: ${currentPath.join(' -> ')}`
                });
                return;
            }
            const neighbors = this.graph.getNeighbors(currentId);
            if (neighbors.length === 0) {
                paths.push({
                    nodes: currentPath,
                    score: currentScore,
                    description: `Terminal Path: ${currentPath.join(' -> ')}`
                });
                return;
            }
            for (const edge of neighbors) {
                const neighborNode = this.graph.nodes.get(edge.to);
                const nodeValue = neighborNode?.score || 0.1;
                dfs(edge.to, [...currentPath, edge.to], currentScore + nodeValue);
            }
        };
        dfs(startNodeId, [startNodeId], 0);
        return paths.map(p => ({
            ...p,
            confidence: 0.85
        })).sort((a, b) => b.score - a.score);
    }
    /**
     * Finds the single best strategic path available in the entire graph
     */
    findBestGlobalPath() {
        const allPaths = [];
        for (const node of this.graph.getAllNodes()) {
            if (node.type === 'host' || node.type === 'session') {
                allPaths.push(...this.simulate(node.id));
            }
        }
        return allPaths.sort((a, b) => b.score - a.score)[0] || null;
    }
}
exports.PathSimulator = PathSimulator;
//# sourceMappingURL=PathSimulator.js.map