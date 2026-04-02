"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * BaseAgent - Standardized executor interface for all specialized agents
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseAgent = void 0;
const toolEngine_1 = require("../execution/toolEngine");
const MemoryGraph_1 = require("../memory/MemoryGraph");
class BaseAgent {
    toolEngine;
    memory;
    constructor(toolEngine, memory) {
        this.toolEngine = toolEngine;
        this.memory = memory;
    }
}
exports.BaseAgent = BaseAgent;
//# sourceMappingURL=BaseAgent.js.map