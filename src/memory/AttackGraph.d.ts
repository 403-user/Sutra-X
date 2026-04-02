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
export declare class AttackGraph {
    nodes: Map<string, GraphNode>;
    edges: GraphEdge[];
    addNode(node: GraphNode): void;
    addEdge(edge: GraphEdge): void;
    getNeighbors(nodeId: string): GraphEdge[];
    getAllNodes(): GraphNode[];
    toJSON(): {
        nodes: GraphNode[];
        edges: GraphEdge[];
    };
}
//# sourceMappingURL=AttackGraph.d.ts.map