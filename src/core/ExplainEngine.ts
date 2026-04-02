/**
 * @license
 * Copyright 2026 SUTRA-X
 * ExplainEngine - Auditable Strategic Justification
 */

import { AttackPath } from './PathSimulator.js';

export interface DecisionExplanation {
  target: string;
  strategy: string;
  justification: string;
  forecast: string;
}

export class ExplainEngine {
  explain(path: AttackPath): DecisionExplanation {
    const target = path.nodes[path.nodes.length - 1] || 'unknown';
    const source = path.nodes[0] || 'start';

    return {
      target,
      strategy: `Lateral Movement via ${source}`,
      justification: `Node ${target} was selected because it is part of a high-value chain (Score: ${path.score.toFixed(2)}) starting from ${source}.`,
      forecast: `Successful exploitation of this path enables access to: ${path.nodes.slice(1).join(' -> ')}`
    };
  }
}
