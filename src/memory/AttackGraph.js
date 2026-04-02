"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * AttackGraph - Relational Intelligence Model
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttackGraph = void 0;
class AttackGraph {
    nodes = new Map();
    edges = [];
    addNode(node) {
        if (!this.nodes.has(node.id)) {
            this.nodes.set(node.id, node);
        }
    }
    addEdge(edge) {
        const exists = this.edges.some(e => e.from === edge.from && e.to === edge.to && e.relation === edge.relation);
        if (!exists) {
            this.edges.push(edge);
        }
    }
    getNeighbors(nodeId) {
        return this.edges.filter(e => e.from === nodeId);
    }
    getAllNodes() {
        return Array.from(this.nodes.values());
    }
    toJSON() {
        return {
            nodes: this.getAllNodes(),
            edges: this.edges
        };
    }
}
exports.AttackGraph = AttackGraph;
//# sourceMappingURL=AttackGraph.js.map