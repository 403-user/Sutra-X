/**
 * @license
 * Copyright 2026 SUTRA-X
 * MemoryGraph - Persistent Target Intelligence
 */
export interface TargetNode {
    ip: string;
    ports: number[];
    services: Record<number, string>;
    vulns: string[];
    exploitsTried: string[];
    sessions: string[];
    lastAction?: string;
    lastResult?: string;
}
export declare class MemoryGraph {
    private targets;
    getTarget(ip: string): TargetNode;
    update(ip: string, data: Partial<TargetNode>): void;
    getAllTargets(): TargetNode[];
}
//# sourceMappingURL=MemoryGraph.d.ts.map