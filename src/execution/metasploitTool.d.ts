/**
 * @license
 * Copyright 2026 SUTRA-X
 * MetasploitTool - High-level AI interface for MSF exploits
 */
import { BaseTool, ToolResult } from './toolEngine.js';
export declare class MetasploitTool extends BaseTool {
    name: string;
    description: string;
    private client;
    private initialized;
    constructor();
    init(): Promise<void>;
    execute(params: {
        module: string;
        payload: string;
        options: Record<string, string>;
    }): Promise<ToolResult>;
    listSessions(): Promise<any>;
}
//# sourceMappingURL=metasploitTool.d.ts.map