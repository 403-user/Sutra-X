/**
 * @license
 * Copyright 2026 SUTRA-X
 * MissionMemory - Structured State Tracking (Portable Version)
 */

export interface MissionState {
    target: string;
    completed_steps: string[];
    known_facts: {
        open_ports: number[];
        services: Record<string, string>;
        technologies: string[];
        web_server: boolean;
        files_found: string[];
    };
    successful_tools: string[];
    blocked_tools: string[];
    last_observation: string;
}

export class MissionMemory {
    public state: MissionState;

    constructor(target: string) {
        this.state = {
            target,
            completed_steps: [],
            known_facts: {
                open_ports: [],
                services: {},
                technologies: [],
                web_server: false,
                files_found: []
            },
            successful_tools: [],
            blocked_tools: [],
            last_observation: "Mission initialized."
        };
    }

    addCompletedStep(step: string) {
        this.state.completed_steps.push(step);
    }

    markToolSuccess(tool: string) {
        if (!this.state.successful_tools.includes(tool)) {
            this.state.successful_tools.push(tool);
        }
    }

    updateObservation(summary: string) {
        this.state.last_observation = summary;
    }

    getSnapshot(): string {
        return JSON.stringify(this.state, null, 2);
    }

    summarizeRawOutput(tool: string, output: string) {
        let summary = `Tool '${tool}' executed. `;
        const lowerOut = output.toLowerCase();

        if (tool === 'nmap') {
            const ports = output.match(/(\d+)\/tcp\s+open/g);
            if (ports) {
                const foundPorts = ports.map(p => parseInt(p.split('/')[0]));
                this.state.known_facts.open_ports.push(...foundPorts);
                this.state.known_facts.open_ports = [...new Set(this.state.known_facts.open_ports)];
                summary += `Found open ports: ${foundPorts.join(', ')}. `;
                if (foundPorts.includes(80) || foundPorts.includes(443)) {
                    this.state.known_facts.web_server = true;
                }
            }
        } else if (tool === 'ls') {
             const files = output.split('\n').filter(l => l.trim() && !l.includes('total '));
             if (files.length > 0) {
                 this.state.known_facts.files_found = files.slice(0, 5);
                 summary += `Found ${files.length} items. `;
             }
        } else {
            const lines = output.split('\n').filter(l => l.trim().length > 0);
            summary += `Output: ${lines.slice(0, 2).join(' | ')}`;
        }

        this.updateObservation(summary);
    }
}
