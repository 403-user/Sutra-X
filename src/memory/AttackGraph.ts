/**
 * @license
 * Copyright 2026 SUTRA-X
 * AttackGraph - Relational Intelligence Model
 */

export type NodeType = 'host' | 'service' | 'credential' | 'session';

export interface GraphNode {
  id: string;
  type: NodeType;
  data: any;
  score?: number;
}

export interface GraphEdge {
  from: string;
  to: string;
  relation: 'has_port' | 'exploited_by' | 'leads_to' | 'authenticated_by';
}

export class AttackGraph {
  nodes: Map<string, GraphNode> = new Map();
  edges: GraphEdge[] = [];

  addNode(node: GraphNode) {
    if (!this.nodes.has(node.id)) {
      this.nodes.set(node.id, node);
    }
  }

  addEdge(edge: GraphEdge) {
    const exists = this.edges.some(e => e.from === edge.from && e.to === edge.to && e.relation === edge.relation);
    if (!exists) {
      this.edges.push(edge);
    }
  }

  getNeighbors(nodeId: string): GraphEdge[] {
    return this.edges.filter(e => e.from === nodeId);
  }

  getAllNodes(): GraphNode[] {
    return Array.from(this.nodes.values());
  }

  toJSON() {
    return {
      nodes: this.getAllNodes(),
      edges: this.edges
    };
  }
}
