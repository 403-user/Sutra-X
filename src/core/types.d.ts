/**
 * @license
 * Copyright 2026 SUTRA-X
 * Unified Action Format for SUTRA-X Autonomous Loop
 */
import { ExploitOption } from './ScoringEngine.js';
export type SutraActionType = 'scan' | 'exploit' | 'analyze' | 'persist' | 'shell';
export interface SutraAction {
    tool: string;
    action: SutraActionType;
    params: Record<string, any>;
}
export interface SutraState {
    goal: string;
    history: SutraStep[];
    memory: Record<string, any>;
    status: 'thinking' | 'acting' | 'observing' | 'completed';
}
export interface SutraStep {
    thought: string;
    plan: SutraAction;
    options?: ExploitOption[];
    observation?: string;
    feedback?: {
        success: boolean;
        reason: string;
    };
    score?: number;
}
//# sourceMappingURL=types.d.ts.map