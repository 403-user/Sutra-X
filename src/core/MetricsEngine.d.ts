/**
 * @license
 * Copyright 2026 SUTRA-X
 * MetricsEngine - Measuring Decision Quality
 */
export interface missionMetrics {
    decisions: number;
    successfulChains: number;
    wastedActions: number;
    totalTimeMs: number;
    averagePathScore: number;
}
export declare class MetricsEngine {
    private current;
    recordDecision(score: number): void;
    recordResult(success: boolean): void;
    getMetrics(): missionMetrics;
}
//# sourceMappingURL=MetricsEngine.d.ts.map