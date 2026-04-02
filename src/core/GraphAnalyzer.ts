/**
 * @license
 * Copyright 2026 SUTRA-X
 * GraphAnalyzer - Strategic Pathfinding Algorithms
 */

import { AttackGraph, GraphNode } from '../memory/AttackGraph.js';

export class GraphAnalyzer {
  constructor(private graph: AttackGraph) {}

  /**
   * Identifies hosts that are discovered but don't have an active session
   */
  findUnexploitedHosts(): GraphNode[] {
    return this.graph.getAllNodes().filter(node => {
      if (node.type !== 'host') return false;
      
      const neighbors = this.graph.getNeighbors(node.id);
      const hasSession = neighbors.some(e => e.relation === 'exploited_by');
      
      return !hasSession;
    });
  }

  /**
   * Finds compromised hosts that lead to new networks
   */
  findPivotPaths(): GraphNode[] {
    return this.graph.getAllNodes().filter(node => {
      const neighbors = this.graph.getNeighbors(node.id);
      return neighbors.some(e => e.relation === 'leads_to');
    });
  }

  /**
   * Scores nodes based on their strategic value
   */
  scoreNodes() {
    this.graph.getAllNodes().forEach(node => {
      let score = 0.5; // Base score
      
      const neighbors = this.graph.getNeighbors(node.id);
      if (neighbors.some(e => e.relation === 'leads_to')) score += 0.4; // High value pivot
      if (node.type === 'session') score += 0.3; // Active control
      
      node.score = Math.min(score, 1.0);
    });
  }
}
