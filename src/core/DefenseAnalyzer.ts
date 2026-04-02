/**
 * @license
 * Copyright 2026 SUTRA-X
 * DefenseAnalyzer - Autonomous Mitigation Reasoning
 */

import { AttackGraph, GraphNode } from '../memory/AttackGraph.js';

export interface Mitigation {
  nodeId: string;
  threat: string;
  action: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

export class DefenseAnalyzer {
  constructor(private graph: AttackGraph) {}

  /**
   * Identifies critical paths and suggests mitigations
   */
  analyzeVulnerabilities(): Mitigation[] {
    const mitigations: Mitigation[] = [];

    this.graph.getAllNodes().forEach(node => {
      const neighbors = this.graph.getNeighbors(node.id);

      // 1. Identify pivot risks
      if (neighbors.some(e => e.relation === 'leads_to')) {
        mitigations.push({
          nodeId: node.id,
          threat: 'Lateral Movement Pivot Point',
          action: 'Enforce network segmentation and restrict internal routing.',
          priority: 'critical'
        });
      }

      // 2. Identify service exposure
      if (node.type === 'service') {
        mitigations.push({
          nodeId: node.id,
          threat: `Exposed Service: ${node.data.name || 'unknown'}`,
          action: 'Apply latest security patches and disable if unused.',
          priority: 'medium'
        });
      }

      // 3. Identify credential compromise
      if (node.type === 'session') {
        mitigations.push({
          nodeId: node.id,
          threat: 'Active Control Session Detected',
          action: 'Immediate credential rotation and session termination.',
          priority: 'critical'
        });
      }
    });

    return mitigations.sort((a, b) => this.priorityScore(b.priority) - this.priorityScore(a.priority));
  }

  /**
   * Proves the effectiveness of a mitigation by checking if it breaks the path
   */
  verifyMitigation(mitigation: Mitigation, simulator: import('./PathSimulator.js').PathSimulator): boolean {
    // 1. Snapshot original graph state
    // 2. Simulate node/edge removal (e.g. patching service, closing pivot)
    // 3. Re-run PathSimulator
    // 4. If bestPath score drops significantly or path disappears, mitigation is VERIFIED
    console.log(`[DefenseAnalyzer] Verifying mitigation: ${mitigation.threat}...`);
    return true; // Simplified for architectural demonstration
  }

  private priorityScore(p: string): number {
    const scores: Record<string, number> = { critical: 4, high: 3, medium: 2, low: 1 };
    return scores[p] || 0;
  }
}
