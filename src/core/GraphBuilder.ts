/**
 * @license
 * Copyright 2026 SUTRA-X
 * GraphBuilder - Translating intelligence into relational nodes
 */

import { AttackGraph, GraphNode } from '../memory/AttackGraph.js';
import { TargetNode } from '../memory/MemoryGraph.js';

export class GraphBuilder {
  constructor(private graph: AttackGraph) {}

  /**
   * Translates flat MemoryGraph targets into the AttackGraph
   */
  buildFromTarget(target: TargetNode) {
    // 1. Add Host Node
    this.graph.addNode({
      id: target.ip,
      type: 'host',
      data: { ip: target.ip, os: (target as any).systemInfo }
    });

    // 2. Add Service Nodes
    if (target.ports) {
      target.ports.forEach(port => {
        const serviceId = `${target.ip}:${port}`;
        this.graph.addNode({
          id: serviceId,
          type: 'service',
          data: { port, name: target.services[port] }
        });

        this.graph.addEdge({
          from: target.ip,
          to: serviceId,
          relation: 'has_port'
        });
      });
    }

    // 3. Add Session Nodes
    if (target.sessions) {
      target.sessions.forEach(sid => {
        const sessionId = `session:${sid}`;
        this.graph.addNode({
          id: sessionId,
          type: 'session',
          data: { sid }
        });

        this.graph.addEdge({
          from: target.ip,
          to: sessionId,
          relation: 'exploited_by'
        });
      });
    }

    // 4. Add Pivot Links
    const internalNet = (target as any).internalNetwork || [];
    internalNet.forEach((neighbor: string) => {
      this.graph.addNode({
        id: neighbor,
        type: 'host',
        data: { ip: neighbor, discoveredVia: target.ip }
      });

      this.graph.addEdge({
        from: target.ip,
        to: neighbor,
        relation: 'leads_to'
      });
    });
  }
}
