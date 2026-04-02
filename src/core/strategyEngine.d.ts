/**
 * @license
 * Copyright 2026 SUTRA-X
 * Core Strategy Engine - The Brain of Sutra-X
 */
import { TargetNode } from '../memory/MemoryGraph.js';
export declare class StrategyEngine {
    private goal;
    private planner;
    private scorer;
    constructor(goal: string);
    /**
     * Brain of the system: Decides WHO and WHAT
     * @param context Current Target context from MemoryGraph
     */
    decide(context: TargetNode): Promise<any>;
}
//# sourceMappingURL=strategyEngine.d.ts.map