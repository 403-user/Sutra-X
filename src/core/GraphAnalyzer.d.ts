/**
 * @license
 * Copyright 2026 SUTRA-X
 * GraphAnalyzer - Strategic Pathfinding Algorithms
 */
import { AttackGraph, GraphNode } from '../memory/AttackGraph.js';
export declare class GraphAnalyzer {
    private graph;
    constructor(graph: AttackGraph);
    /**
     * Identifies hosts that are discovered but don't have an active session
     */
    findUnexploitedHosts(): GraphNode[];
    /**
     * Finds compromised hosts that lead to new networks
     */
    findPivotPaths(): GraphNode[];
    /**
     * Scores nodes based on their strategic value
     */
    scoreNodes(): void;
}
//# sourceMappingURL=GraphAnalyzer.d.ts.map