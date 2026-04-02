/**
 * @license
 * Copyright 2026 SUTRA-X
 * MissionReport - Strategic Research Summary
 */

import { AttackGraph } from '../memory/AttackGraph.js';
import { Mitigation } from './DefenseAnalyzer.js';
import { missionMetrics } from './MetricsEngine.js';

export class MissionReport {
  generate(graph: AttackGraph, mitigations: Mitigation[], metrics: missionMetrics) {
    const operatorView = {
      primaryPath: graph.toJSON().edges.slice(0, 2),
      topChokePoint: mitigations[0] || "None detected",
      recommendation: mitigations[0]?.action || "Continue monitoring"
    };

    const researchView = {
      title: "SUTRA-X Strategic Analysis (Full Trace)",
      timestamp: new Date().toISOString(),
      summary: {
        totalHosts: graph.getAllNodes().filter(n => n.type === 'host').length,
        compromisedNodes: graph.getAllNodes().filter(n => n.type === 'session').length,
        efficiency: metrics.decisions > 0 ? (metrics.successfulChains / metrics.decisions).toFixed(2) : 0
      },
      attackPathAnalysis: graph.toJSON(),
      defensiveRecommendations: mitigations,
      metrics: metrics
    };

    return {
      operatorSummary: `⚡ [OPERATOR VIEW]\nTop Path: ${operatorView.primaryPath.map(e => e.from + '->' + e.to).join(', ')}\nCritical Mitigation: ${operatorView.recommendation}`,
      fullReport: researchView
    };
  }
}
