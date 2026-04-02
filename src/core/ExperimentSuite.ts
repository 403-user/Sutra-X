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

export class ExperimentSuite {
  private results: ExperimentResult[] = [];

  constructor(private orchestrator: Orchestrator) {}

  /**
   * Runs a controlled experiment across multiple iterations
   */
  async runExperiment(config: ExperimentConfig, target: string): Promise<ExperimentResult> {
    console.log(`[ExperimentSuite] Starting Experiment: ${config.name}`);
    console.log(`[ExperimentSuite] Strategy: ${config.strategy} | Iterations: ${config.iterations}`);

    let totalSuccesses = 0;
    const startTime = Date.now();

    for (let i = 0; i < config.iterations; i++) {
      console.log(`  -> Trial ${i + 1}/${config.iterations}...`);
      
      // In a real experiment, we would reset the AttackGraph here
      // to ensure independence between trials.
      await this.orchestrator.run(target, 5);
      
      const metrics = this.orchestrator.getMetrics();
      if (metrics.successfulChains > 0) totalSuccesses++;
    }

    const result: ExperimentResult = {
      config,
      aggregateMetrics: this.orchestrator.getMetrics(),
      successRate: totalSuccesses / config.iterations,
      timestamp: new Date().toISOString()
    };

    this.results.push(result);
    return result;
  }

  getReport() {
    return JSON.stringify(this.results, null, 2);
  }
}
