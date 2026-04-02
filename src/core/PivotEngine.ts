/**
 * @license
 * Copyright 2026 SUTRA-X
 * PivotEngine - Expansion & Lateral Movement Strategy
 */

import { MemoryGraph } from '../memory/MemoryGraph.js';

export interface NewTarget {
  ip: string;
  source: string;
}

export class PivotEngine {
  constructor(private memory: MemoryGraph) {}

  /**
   * Scans memory for internal network info and generates new targets
   */
  discoverNewTargets(target: string): NewTarget[] {
    const context = this.memory.getTarget(target);
    const internalNetwork = (context as any).internalNetwork || [];

    return internalNetwork.map((ip: string) => ({
      ip,
      source: target
    }));
  }
}
