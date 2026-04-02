/**
 * @license
 * Copyright 2026 SUTRA-X
 * Orchestrator - Coordinated Swarm Master Control
 */
import { StrategyEngine } from './strategyEngine.js';
import { MemoryGraph } from '../memory/MemoryGraph.js';
import { BaseAgent } from '../agents/BaseAgent.js';
import { AttackGraph } from '../memory/AttackGraph.js';
import { Mitigation } from './DefenseAnalyzer.js';
export type MissionMode = 'simulate' | 'assist' | 'auto';
export declare class Orchestrator {
    private strategy;
    private agents;
    private memory;
    private attackGraph;
    private builder;
    private analyzer;
    private simulator;
    private explainer;
    private metrics;
    private learner;
    private defender;
    private reporter;
    private mode;
    constructor(strategy: StrategyEngine, agents: Record<string, BaseAgent>, memory: MemoryGraph);
    setMode(mode: MissionMode): void;
    /**
     * Main Autonomous Swarm Loop with Defense Intelligence
     */
    run(target: string, maxSteps?: number): Promise<void>;
    generateFinalReport(): {
        operatorSummary: string;
        fullReport: {
            title: string;
            timestamp: string;
            summary: {
                totalHosts: number;
                compromisedNodes: number;
                efficiency: string | number;
            };
            attackPathAnalysis: {
                nodes: import("../memory/AttackGraph").GraphNode[];
                edges: import("../memory/AttackGraph").GraphEdge[];
            };
            defensiveRecommendations: Mitigation[];
            metrics: import("./MetricsEngine").missionMetrics;
        };
    };
    getGraph(): AttackGraph;
    getKnowledgeBase(): Record<string, import("./LearningCore").ExploitStats>;
}
//# sourceMappingURL=Orchestrator.d.ts.map