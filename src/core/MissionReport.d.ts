/**
 * @license
 * Copyright 2026 SUTRA-X
 * MissionReport - Strategic Research Summary
 */
import { AttackGraph } from '../memory/AttackGraph.js';
import { Mitigation } from './DefenseAnalyzer.js';
import { missionMetrics } from './MetricsEngine.js';
export declare class MissionReport {
    generate(graph: AttackGraph, mitigations: Mitigation[], metrics: missionMetrics): {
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
            metrics: missionMetrics;
        };
    };
}
//# sourceMappingURL=MissionReport.d.ts.map