/**
 * @license
 * Copyright 2026 SUTRA-X
 * CommandBuilder - Deterministic Template Expansion (Layer 3 & 9)
 */

export interface AIIntent {
    thought: string;
    tool: string;
    template: string; // The pattern to use
    confidence: number;
}

export class CommandBuilder {
    // Layer 4: Tool Profiles with static, safe templates
    private templates: Record<string, Record<string, string>> = {
        "nmap": {
            "service_scan": "nmap -sV -Pn {target}",
            "full_scan": "nmap -p- -sV -Pn {target}",
            "udp_scan": "nmap -sU -F {target}"
        },
        "ffuf": {
            "directory_discovery": "ffuf -u http://{target}/FUZZ -w /usr/share/wordlists/dirb/common.txt -mc 200,301,302",
            "subdomain_discovery": "ffuf -u http://{target} -H 'Host: FUZZ.{target}' -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt"
        },
        "sqlmap": {
            "basic_test": "sqlmap -u \"http://{target}\" --batch --banner"
        },
        "ls": {
            "list_all": "ls -la"
        },
        "curl": {
            "get_headers": "curl -I http://{target}"
        }
    };

    /**
     * Converts a structured AI Intent into a safe shell command
     */
    build(intent: AIIntent, target: string): string {
        const toolTemplates = this.templates[intent.tool.toLowerCase()];
        
        if (!toolTemplates) {
            // Fallback: If AI picked a tool we don't have templates for
            console.log(`[CommandBuilder] Warning: No templates for tool '${intent.tool}'. Falling back to simple call.`);
            return `${intent.tool} ${target}`;
        }

        let commandTemplate = toolTemplates[intent.template.toLowerCase()];
        
        if (!commandTemplate) {
            // Fallback: Pick the first available template for the tool
            const fallbackKey = Object.keys(toolTemplates)[0];
            console.log(`[CommandBuilder] Warning: Template '${intent.template}' not found for '${intent.tool}'. Using '${fallbackKey}'.`);
            commandTemplate = toolTemplates[fallbackKey];
        }

        // Expand variables
        return commandTemplate.replace(/{target}/g, target);
    }

    getAvailableTemplatesString(): string {
        let output = "";
        for (const [tool, tpls] of Object.entries(this.templates)) {
            output += `TOOL: ${tool}\n`;
            output += `AVAILABLE TEMPLATES: ${Object.keys(tpls).join(', ')}\n\n`;
        }
        return output;
    }
}
