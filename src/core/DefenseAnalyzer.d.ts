/**
 * @license
 * Copyright 2026 SUTRA-X
 * DefenseAnalyzer - Autonomous Mitigation Reasoning
 */
import { AttackGraph } from '../memory/AttackGraph.js';
export interface Mitigation {
    nodeId: string;
    threat: string;
    action: string;
    priority: 'low' | 'medium' | 'high' | 'critical';
}
export declare class DefenseAnalyzer {
    private graph;
    constructor(graph: AttackGraph);
    /**
     * Identifies critical paths and suggests mitigations
     */
    analyzeVulnerabilities(): Mitigation[];
    /**
     * Proves the effectiveness of a mitigation by checking if it breaks the path
     */
    verifyMitigation(mitigation: Mitigation, simulator: import('./PathSimulator').PathSimulator): boolean;
    private priorityScore;
}
//# sourceMappingURL=DefenseAnalyzer.d.ts.map