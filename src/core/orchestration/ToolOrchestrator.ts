/**
 * @license
 * Copyright 2026 SUTRA-X
 * ToolOrchestrator - Portable Path Version
 */

import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export interface MasterTool {
    name: string;
    group: string;
    definition: string;
    typical_use: string;
    common_flags: string[];
    example: string;
}

export interface InstalledToolProfile extends MasterTool {
    installed: boolean;
    path: string;
    help_summary?: string;
}

export class ToolOrchestrator {
    // FIX: Paths are now relative to the project root, wherever it is installed
    private projectRoot = path.resolve(__dirname, '../../../'); 
    private masterPath = path.join(this.projectRoot, 'data/tools/master_tools.json');
    private installedPath = path.join(this.projectRoot, 'data/tools/installed_tools.json');
    private profileDir = path.join(this.projectRoot, 'data/tools/tool_profiles');

    constructor() {
        if (!fs.existsSync(this.profileDir)) {
            fs.mkdirSync(this.profileDir, { recursive: true });
        }
    }

    async discover(): Promise<InstalledToolProfile[]> {
        if (!fs.existsSync(this.masterPath)) {
            console.error(`[Orchestrator] Error: Master tools list not found at ${this.masterPath}`);
            return [];
        }
        
        const master: MasterTool[] = JSON.parse(fs.readFileSync(this.masterPath, 'utf-8'));
        const installed: InstalledToolProfile[] = [];

        for (const tool of master) {
            try {
                const fullPath = execSync(`which ${tool.name}`, { stdio: 'pipe' }).toString().trim();
                if (fullPath) {
                    const profile: InstalledToolProfile = { ...tool, installed: true, path: fullPath };
                    const cacheFile = path.join(this.profileDir, `${tool.name}.json`);
                    
                    if (!fs.existsSync(cacheFile)) {
                        profile.help_summary = this.extractHelp(tool.name);
                        fs.writeFileSync(cacheFile, JSON.stringify(profile, null, 2));
                    } else {
                        const cached = JSON.parse(fs.readFileSync(cacheFile, 'utf-8'));
                        profile.help_summary = cached.help_summary;
                    }
                    installed.push(profile);
                }
            } catch (e) {}
        }
        fs.writeFileSync(this.installedPath, JSON.stringify(installed, null, 2));
        return installed;
    }

    private extractHelp(toolName: string): string {
        try {
            const helpOutput = execSync(`${toolName} --help || ${toolName} -h`, { stdio: 'pipe', timeout: 3000 }).toString();
            const lines = helpOutput.split('\n').filter(l => l.trim().length > 0).slice(0, 10);
            return lines.join('\n');
        } catch (e) {
            return "Usage: Check example field.";
        }
    }

    getInstalledTools(): InstalledToolProfile[] {
        if (!fs.existsSync(this.installedPath)) return [];
        return JSON.parse(fs.readFileSync(this.installedPath, 'utf-8'));
    }
}
