/**
 * @license
 * Copyright 2026 SUTRA-X
 * PathSimulator - Look-ahead strategic reasoning
 */
import { AttackGraph } from '../memory/AttackGraph.js';
export interface AttackPath {
    nodes: string[];
    score: number;
    confidence: number;
    description: string;
}
export declare class PathSimulator {
    private graph;
    constructor(graph: AttackGraph);
    /**
     * Simulates potential attack paths from a starting node
     */
    simulate(startNodeId: string, depth?: number): AttackPath[];
    /**
     * Finds the single best strategic path available in the entire graph
     */
    findBestGlobalPath(): AttackPath | null;
}
//# sourceMappingURL=PathSimulator.d.ts.map