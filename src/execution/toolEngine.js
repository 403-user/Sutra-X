"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * Core Tool Engine - Handles abstraction of all offensive/recon tools
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolEngine = exports.BaseTool = void 0;
const types_1 = require("../core/types");
class BaseTool {
}
exports.BaseTool = BaseTool;
class ToolEngine {
    tools = new Map();
    register(tool) {
        this.tools.set(tool.name, tool);
        console.log(`[ToolEngine] Registered: ${tool.name}`);
    }
    async run(action) {
        const tool = this.tools.get(action.tool);
        if (!tool) {
            throw new Error(`Tool not found: ${action.tool}`);
        }
        console.log(`[ToolEngine] Executing: ${action.tool}.${action.action}`);
        return await tool.execute(action.params);
    }
    listTools() {
        return Array.from(this.tools.values()).map(t => ({ name: t.name, desc: t.description }));
    }
}
exports.ToolEngine = ToolEngine;
//# sourceMappingURL=toolEngine.js.map