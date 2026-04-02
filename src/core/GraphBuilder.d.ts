/**
 * @license
 * Copyright 2026 SUTRA-X
 * GraphBuilder - Translating intelligence into relational nodes
 */
import { AttackGraph } from '../memory/AttackGraph.js';
import { TargetNode } from '../memory/MemoryGraph.js';
export declare class GraphBuilder {
    private graph;
    constructor(graph: AttackGraph);
    /**
     * Translates flat MemoryGraph targets into the AttackGraph
     */
    buildFromTarget(target: TargetNode): void;
}
//# sourceMappingURL=GraphBuilder.d.ts.map