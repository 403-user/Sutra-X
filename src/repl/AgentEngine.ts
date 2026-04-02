/**
 * @license
 * Copyright 2026 SUTRA-X
 * AgentEngine - Full Next-Gen Architecture (Deep Implementation)
 */

import { Console, Colors } from './Console.js';
import { DynamicBuilder } from '../core/prompting/DynamicBuilder.js';
import { ResponseParser } from '../core/prompting/ResponseParser.js';
import { MissionMemory } from '../core/orchestration/nextgen/MissionMemory.js';
import { CommandBuilder } from '../core/orchestration/nextgen/CommandBuilder.js';
import { MissionPlanner } from '../core/orchestration/nextgen/MissionPlanner.js';

export class AgentEngine {
    private active = false;
    private builder = new DynamicBuilder();
    private parser = new ResponseParser();
    private cmdBuilder = new CommandBuilder();
    private planner = new MissionPlanner();

    constructor(private console: Console) {}

    async start(goal: string) {
        this.active = true;
        
        const target = (this.console as any).state.globalVariables['target'] || "127.0.0.1";
        const memory = new MissionMemory(target);
        
        // --- LAYER 1: MISSION PLANNING ---
        console.log(`${Colors.magenta}${Colors.bright}[AGENT] Orchestrating Strategy...${Colors.reset}`);
        const missionPlan = this.planner.plan(goal, target);
        console.log(`${Colors.dim}[STRATEGY] Phases: ${missionPlan.phases.join(' -> ')}${Colors.reset}`);
        
        let steps = 0;
        const maxSteps = 15;

        while (this.active && steps < maxSteps) {
            steps++;
            
            // Determine current phase based on memory
            const currentPhase = missionPlan.phases[Math.min(steps - 1, missionPlan.phases.length - 1)];
            console.log(`${Colors.dim}[AGENT] Step ${steps}/${maxSteps}: ${currentPhase.toUpperCase()}...${Colors.reset}`);

            try {
                // 1. Build Intent Prompt
                const prompt = this.builder.build(
                    currentPhase.includes('recon') ? "ReconAgent" : "ExploitAgent",
                    memory,
                    goal
                );

                let response = "";
                try {
                    response = await this.console.getAIResponse(prompt);
                } catch (aiErr: any) {
                    if (aiErr.message.includes('API key') || aiErr.message.includes('401')) {
                        console.log(`${Colors.yellow}[!] Cloud Auth Failed. Falling back to local models...${Colors.reset}`);
                        response = await this.console.getAIResponse(prompt, true); // Force Local
                    } else { throw aiErr; }
                }
                const intent = this.parser.parse(response);

                if (intent.tool.toUpperCase() === 'DONE' || intent.template.toUpperCase() === 'DONE') {
                    console.log(`${Colors.green}${Colors.bright}[AGENT] Mission Complete.${Colors.reset}`);
                    this.active = false;
                    break;
                }

                // 2. Command Builder (Deterministic Expansion)
                const command = this.cmdBuilder.build(intent, memory.state.target);

                // Anti-Loop / Memory Check
                if (memory.state.completed_steps.includes(command)) {
                    console.log(`${Colors.yellow}[AGENT] Strategy already attempted. Skipping duplicate.${Colors.reset}`);
                    continue;
                }

                console.log(`${Colors.dim}[AGENT THOUGHT] ${intent.thought}${Colors.reset}`);
                console.log(`${Colors.magenta}${Colors.bright}[AGENT EXEC]${Colors.reset} ${command}`);
                
                // 3. Execution
                const rawOutput = await this.console.handleInput(command, false, true);
                
                // 4. Memory & Observation (Layer 5/6)
                memory.addCompletedStep(command);
                memory.summarizeRawOutput(intent.tool, rawOutput);
                
                await new Promise(r => setTimeout(r, 1000));

            } catch (err: any) {
                console.log(`${Colors.red}[AGENT] Fatal error: ${err.message}${Colors.reset}`);
                this.active = false;
                break;
            }
        }
        this.active = false;
    }

    stop() { this.active = false; }
}
