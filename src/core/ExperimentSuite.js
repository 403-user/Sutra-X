"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * ExperimentSuite - Strategic Benchmarking Framework
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExperimentSuite = void 0;
const Orchestrator_1 = require("./Orchestrator");
const MetricsEngine_1 = require("./MetricsEngine");
class ExperimentSuite {
    orchestrator;
    results = [];
    constructor(orchestrator) {
        this.orchestrator = orchestrator;
    }
    /**
     * Runs a controlled experiment across multiple iterations
     */
    async runExperiment(config, target) {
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
            if (metrics.successfulChains > 0)
                totalSuccesses++;
        }
        const result = {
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
exports.ExperimentSuite = ExperimentSuite;
//# sourceMappingURL=ExperimentSuite.js.map