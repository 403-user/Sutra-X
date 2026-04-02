/**
 * @license
 * Copyright 2026 SUTRA-X
 * MissionPlanner - High-Level Strategy Layer (Layer 1 & 2)
 */

export interface MissionPlan {
    goal: string;
    phases: string[];
    priority_tools: string[];
}

export class MissionPlanner {
    /**
     * Layer 1: Generates an initial strategy map
     */
    plan(goal: string, target: string): MissionPlan {
        const phases = ["host_discovery", "service_enumeration"];
        
        // Simple heuristic ranking for Layer 2
        const priority_tools = ["nmap", "ls"];
        
        if (goal.toLowerCase().includes("web") || target.includes("http")) {
            phases.push("web_discovery", "vulnerability_check");
            priority_tools.push("ffuf", "curl", "httpx");
        } else {
            phases.push("vulnerability_research", "exploitation_attempt");
            priority_tools.push("sqlmap", "searchsploit");
        }

        return { goal, phases, priority_tools };
    }

    /**
     * Layer 2: Ranks tools based on target type and phase
     */
    rankTools(currentPhase: string, installedTools: string[]): string[] {
        // Filter installed tools that match the current mission phase logic
        return installedTools.filter(t => {
            if (currentPhase.includes("recon")) return ["nmap", "subfinder"].includes(t);
            if (currentPhase.includes("web")) return ["ffuf", "httpx", "curl"].includes(t);
            if (currentPhase.includes("exploit")) return ["sqlmap", "metasploit"].includes(t);
            return true;
        }).slice(0, 3); // Only send top 3 to keep context small for 0.8b
    }
}
