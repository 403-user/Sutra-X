/**
 * @license
 * Copyright 2026 SUTRA-X
 * Core Tools Implementations (Nmap, Shell)
 */
import { BaseTool, ToolResult } from './toolEngine.js';
export declare class ShellTool extends BaseTool {
    name: string;
    description: string;
    execute(params: {
        command: string;
    }): Promise<ToolResult>;
}
export declare class NmapTool extends BaseTool {
    name: string;
    description: string;
    execute(params: {
        target: string;
        flags?: string;
    }): Promise<ToolResult>;
}
//# sourceMappingURL=tools.d.ts.map