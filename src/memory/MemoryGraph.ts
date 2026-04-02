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

export class MemoryGraph {
  private targets: Record<string, TargetNode> = {};

  getTarget(ip: string): TargetNode {
    if (!this.targets[ip]) {
      this.targets[ip] = {
        ip,
        ports: [],
        services: {},
        vulns: [],
        exploitsTried: [],
        sessions: []
      };
    }
    return this.targets[ip];
  }

  update(ip: string, data: Partial<TargetNode>) {
    const target = this.getTarget(ip);
    
    // Deep merge for specific fields if needed
    if (data.services) {
      target.services = { ...target.services, ...data.services };
    }
    if (data.exploitsTried) {
      target.exploitsTried = Array.from(new Set([...target.exploitsTried, ...data.exploitsTried]));
    }
    if (data.sessions) {
      target.sessions = Array.from(new Set([...target.sessions, ...data.sessions]));
    }
    
    // Standard assignment for others
    Object.assign(target, { ...data, services: target.services, exploitsTried: target.exploitsTried });
  }

  getAllTargets(): TargetNode[] {
    return Object.values(this.targets);
  }
}
