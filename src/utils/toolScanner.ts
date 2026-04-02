/**
 * @license
 * Copyright 2026 SUTRA-X
 * ToolScanner - Detects installed system tools
 */

import { execSync } from 'node:child_process';

export class ToolScanner {
    private tools = ['nmap', 'ffuf', 'sqlmap', 'subfinder', 'httpx', 'curl', 'ls'];

    /**
     * Returns a list of tools that are actually installed and runnable
     */
    scan(): string[] {
        const available: string[] = [];
        for (const tool of this.tools) {
            try {
                // Use 'which' or 'whereis' to check if command exists
                execSync(`which ${tool}`, { stdio: 'ignore' });
                available.push(tool);
            } catch (e) {
                // Tool not found
            }
        }
        return available;
    }
}
