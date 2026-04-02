"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * Core Tools Implementations (Nmap, Shell)
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.NmapTool = exports.ShellTool = void 0;
const toolEngine_1 = require("./toolEngine");
const node_child_process_1 = require("node:child_process");
const node_util_1 = require("node:util");
const execPromise = (0, node_util_1.promisify)(node_child_process_1.exec);
class ShellTool extends toolEngine_1.BaseTool {
    name = 'shell';
    description = 'Direct shell access (Unix-style)';
    async execute(params) {
        try {
            const { stdout, stderr } = await execPromise(params.command);
            return { output: stdout, error: stderr || undefined };
        }
        catch (e) {
            return { output: '', error: e.message };
        }
    }
}
exports.ShellTool = ShellTool;
class NmapTool extends toolEngine_1.BaseTool {
    name = 'nmap';
    description = 'Network scanner for recon';
    async execute(params) {
        const flags = params.flags || '-sV -T4';
        const command = `nmap ${flags} ${params.target}`;
        try {
            const { stdout, stderr } = await execPromise(command);
            return { output: stdout, error: stderr || undefined };
        }
        catch (e) {
            return { output: '', error: e.message };
        }
    }
}
exports.NmapTool = NmapTool;
//# sourceMappingURL=tools.js.map