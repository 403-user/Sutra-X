/**
 * @license
 * Copyright 2026 SUTRA-X
 * Orchestrator - Coordinated Swarm Master Control
 */

import { StrategyEngine } from './strategyEngine.js';
import { MemoryGraph } from '../memory/MemoryGraph.js';
import { BaseAgent } from '../agents/BaseAgent.js';
import { AttackGraph } from '../memory/AttackGraph.js';
import { GraphBuilder } from './GraphBuilder.js';
import { GraphAnalyzer } from './GraphAnalyzer.js';
import { PathSimulator } from './PathSimulator.js';
import { ExplainEngine } from './ExplainEngine.js';
import { MetricsEngine } from './MetricsEngine.js';
import { LearningCore } from './LearningCore.js';
import { DefenseAnalyzer, Mitigation } from './DefenseAnalyzer.js';
import { MissionReport } from './MissionReport.js';

export type MissionMode = 'simulate' | 'assist' | 'auto';

export class Orchestrator {
  private attackGraph: AttackGraph;
  private builder: GraphBuilder;
  private analyzer: GraphAnalyzer;
  private simulator: PathSimulator;
  private explainer: ExplainEngine;
  private metrics: MetricsEngine;
  private learner: LearningCore;
  private defender: DefenseAnalyzer;
  private reporter: MissionReport;
  private mode: MissionMode = 'auto';

  constructor(
    private strategy: StrategyEngine,
    private agents: Record<string, BaseAgent>,
    private memory: MemoryGraph
  ) {
    this.attackGraph = new AttackGraph();
    this.builder = new GraphBuilder(this.attackGraph);
    this.analyzer = new GraphAnalyzer(this.attackGraph);
    this.simulator = new PathSimulator(this.attackGraph);
    this.explainer = new ExplainEngine();
    this.metrics = new MetricsEngine();
    this.learner = new LearningCore();
    this.defender = new DefenseAnalyzer(this.attackGraph);
    this.reporter = new MissionReport();
  }

  setMode(mode: MissionMode) {
    this.mode = mode;
    console.log(`[Orchestrator] Mode set to: ${mode.toUpperCase()}`);
  }

  /**
   * Main Autonomous Swarm Loop with Defense Intelligence
   */
  async run(target: string, maxSteps: number = 5) {
    console.log(`⚡ [SUTRA-X] RESEARCH MISSION INITIATED: ${target}`);
    let goalAchieved = false;

    for (let i = 0; i < maxSteps; i++) {
      if (goalAchieved) break;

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

      if (!agent) break;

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

      if (result.goalAchieved) goalAchieved = true;
    }

    console.log(`⚡ [SUTRA-X] MISSION COMPLETE.`);
  }

  generateFinalReport() {
    const mitigations = this.defender.analyzeVulnerabilities();
    return this.reporter.generate(this.attackGraph, mitigations, this.metrics.getMetrics());
  }

  getMetrics() { return this.metrics.getMetrics(); }
  getGraph() { return this.attackGraph; }
  getKnowledgeBase() { return this.learner.getKnowledgeBase(); }
}
