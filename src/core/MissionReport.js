"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * MissionReport - Strategic Research Summary
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MissionReport = void 0;
const AttackGraph_1 = require("../memory/AttackGraph");
const DefenseAnalyzer_1 = require("./DefenseAnalyzer");
const MetricsEngine_1 = require("./MetricsEngine");
class MissionReport {
    generate(graph, mitigations, metrics) {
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
exports.MissionReport = MissionReport;
//# sourceMappingURL=MissionReport.js.map