/**
 * @license
 * Copyright 2026 SUTRA-X
 * LearningCore - Cross-Mission Intelligence Evolution
 */
export interface ExploitStats {
    module: string;
    attempts: number;
    successes: number;
    avgReliability: number;
}
export declare class LearningCore {
    private history;
    recordOutcome(module: string, success: boolean): void;
    getKnowledgeBase(): Record<string, ExploitStats>;
}
//# sourceMappingURL=LearningCore.d.ts.map