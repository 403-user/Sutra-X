/**
 * @license
 * Copyright 2026 SUTRA-X
 * ScoringEngine - Decisions Based on Performance Metrics
 */
export interface ExploitOption {
    name: string;
    reliability: number;
    matchScore: number;
    reason?: string;
}
export declare class ScoringEngine {
    /**
     * Rank exploits by reliability * matchScore
     */
    score(exploits: ExploitOption[]): ExploitOption[];
    getBest(exploits: ExploitOption[]): ExploitOption | null;
}
//# sourceMappingURL=ScoringEngine.d.ts.map