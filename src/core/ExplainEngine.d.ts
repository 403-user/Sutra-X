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
export declare class ExplainEngine {
    explain(path: AttackPath): DecisionExplanation;
}
//# sourceMappingURL=ExplainEngine.d.ts.map