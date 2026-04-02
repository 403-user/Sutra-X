/**
 * @license
 * Copyright 2026 SUTRA-X
 * ExperimentSuite - Strategic Benchmarking Framework
 */
import { Orchestrator } from './Orchestrator.js';
import { missionMetrics } from './MetricsEngine.js';
export interface ExperimentConfig {
    name: string;
    strategy: 'greedy' | 'path_simulation';
    iterations: number;
    environment: string;
}
export interface ExperimentResult {
    config: ExperimentConfig;
    aggregateMetrics: missionMetrics;
    successRate: number;
    timestamp: string;
}
export declare class ExperimentSuite {
    private orchestrator;
    private results;
    constructor(orchestrator: Orchestrator);
    /**
     * Runs a controlled experiment across multiple iterations
     */
    runExperiment(config: ExperimentConfig, target: string): Promise<ExperimentResult>;
    getReport(): string;
}
//# sourceMappingURL=ExperimentSuite.d.ts.map