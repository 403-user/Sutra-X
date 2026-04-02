"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * Core Strategy Engine - The Brain of Sutra-X
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.StrategyEngine = void 0;
const gemini_1 = require("./gemini");
const MemoryGraph_1 = require("../memory/MemoryGraph");
const ScoringEngine_1 = require("./ScoringEngine");
class StrategyEngine {
    goal;
    planner;
    scorer;
    constructor(goal) {
        this.goal = goal;
        this.planner = new gemini_1.GeminiPlanner();
        this.scorer = new ScoringEngine_1.ScoringEngine();
    }
    /**
     * Brain of the system: Decides WHO and WHAT
     * @param context Current Target context from MemoryGraph
     */
    async decide(context) {
        // 1. Get strategic plan from Gemini
        const step = await this.planner.plan(this.goal, context, []);
        // 2. Map to Agent
        let agent = 'recon';
        if (step.plan.tool === 'metasploit') {
            agent = 'exploit';
            if (step.plan.action === 'session_cmd') {
                if (step.plan.params.command === 'sysinfo')
                    agent = 'post';
                if (step.plan.params.command === 'hashdump')
                    agent = 'credential';
                if (step.plan.params.command === 'ipconfig')
                    agent = 'network';
            }
        }
        if (step.plan.tool === 'shell')
            agent = 'recon';
        return {
            agent,
            thought: step.thought,
            params: step.plan.params,
            options: step.options
        };
    }
}
exports.StrategyEngine = StrategyEngine;
//# sourceMappingURL=strategyEngine.js.map