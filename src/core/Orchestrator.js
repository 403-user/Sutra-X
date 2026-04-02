"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * Orchestrator - Coordinated Swarm Master Control
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.Orchestrator = void 0;
const strategyEngine_1 = require("./strategyEngine");
const MemoryGraph_1 = require("../memory/MemoryGraph");
const BaseAgent_1 = require("../agents/BaseAgent");
const AttackGraph_1 = require("../memory/AttackGraph");
const GraphBuilder_1 = require("./GraphBuilder");
const GraphAnalyzer_1 = require("./GraphAnalyzer");
const PathSimulator_1 = require("./PathSimulator");
const ExplainEngine_1 = require("./ExplainEngine");
const MetricsEngine_1 = require("./MetricsEngine");
const LearningCore_1 = require("./LearningCore");
const DefenseAnalyzer_1 = require("./DefenseAnalyzer");
const MissionReport_1 = require("./MissionReport");
class Orchestrator {
    strategy;
    agents;
    memory;
    attackGraph;
    builder;
    analyzer;
    simulator;
    explainer;
    metrics;
    learner;
    defender;
    reporter;
    mode = 'auto';
    constructor(strategy, agents, memory) {
        this.strategy = strategy;
        this.agents = agents;
        this.memory = memory;
        this.attackGraph = new AttackGraph_1.AttackGraph();
        this.builder = new GraphBuilder_1.GraphBuilder(this.attackGraph);
        this.analyzer = new GraphAnalyzer_1.GraphAnalyzer(this.attackGraph);
        this.simulator = new PathSimulator_1.PathSimulator(this.attackGraph);
        this.explainer = new ExplainEngine_1.ExplainEngine();
        this.metrics = new MetricsEngine_1.MetricsEngine();
        this.learner = new LearningCore_1.LearningCore();
        this.defender = new DefenseAnalyzer_1.DefenseAnalyzer(this.attackGraph);
        this.reporter = new MissionReport_1.MissionReport();
    }
    setMode(mode) {
        this.mode = mode;
        console.log(`[Orchestrator] Mode set to: ${mode.toUpperCase()}`);
    }
    /**
     * Main Autonomous Swarm Loop with Defense Intelligence
     */
    async run(target, maxSteps = 5) {
        console.log(`⚡ [SUTRA-X] RESEARCH MISSION INITIATED: ${target}`);
        let goalAchieved = false;
        for (let i = 0; i < maxSteps; i++) {
            if (goalAchieved)
                break;
            const context = this.memory.getTarget(target);
            // 1. Intelligence Phase: Graph Construction
            this.builder.buildFromTarget(context);
            this.analyzer.scoreNodes();
            // 2. Reasoning Phase
            const bestPath = this.simulator.findBestGlobalPath();
            if (bestPath) {
                this.metrics.recordDecision(bestPath.score);
                const explanation = this.explainer.explain(bestPath);
                console.log(`[Step ${i + 1}] Strategic Insight: ${explanation.justification}`);
            }
            // 3. Strategic Decision
            const decision = await this.strategy.decide(context);
            const agentName = decision.agent || 'recon';
            const agent = this.agents[agentName];
            if (!agent)
                break;
            // 4. Mission Control Gate
            if (this.mode === 'simulate') {
                console.log(`[SIMULATE] Delegated ${agentName.toUpperCase()} Agent.`);
                continue;
            }
            console.log(`[Step ${i + 1}] Delegating to ${agentName.toUpperCase()} Agent...`);
            // 5. Execution Phase
            const result = await agent.run(target, decision);
            // 6. Feedback & Learning
            if (agentName === 'exploit' && decision.params.module) {
                this.learner.recordOutcome(decision.params.module, result.goalAchieved || false);
            }
            this.metrics.recordResult(result.goalAchieved || false);
            // 7. Intelligence Sync
            this.memory.update(target, result.memoryUpdate);
            if (result.goalAchieved)
                goalAchieved = true;
        }
        console.log(`⚡ [SUTRA-X] MISSION COMPLETE.`);
    }
    generateFinalReport() {
        const mitigations = this.defender.analyzeVulnerabilities();
        return this.reporter.generate(this.attackGraph, mitigations, this.metrics.getMetrics());
    }
    getGraph() { return this.attackGraph; }
    getKnowledgeBase() { return this.learner.getKnowledgeBase(); }
}
exports.Orchestrator = Orchestrator;
//# sourceMappingURL=Orchestrator.js.map