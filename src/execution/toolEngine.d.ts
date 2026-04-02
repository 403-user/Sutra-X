/**
 * @license
 * Copyright 2026 SUTRA-X
 * Core Tool Engine - Handles abstraction of all offensive/recon tools
 */
import { SutraAction } from '../core/types.js';
export interface ToolResult {
    output: string;
    error?: string;
    data?: any;
}
export declare abstract class BaseTool {
    abstract name: string;
    abstract description: string;
    abstract execute(params: any): Promise<ToolResult>;
}
export declare class ToolEngine {
    private tools;
    register(tool: BaseTool): void;
    run(action: SutraAction): Promise<ToolResult>;
    listTools(): {
        name: string;
        desc: string;
    }[];
}
//# sourceMappingURL=toolEngine.d.ts.map