"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * PivotEngine - Expansion & Lateral Movement Strategy
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.PivotEngine = void 0;
const MemoryGraph_1 = require("../memory/MemoryGraph");
class PivotEngine {
    memory;
    constructor(memory) {
        this.memory = memory;
    }
    /**
     * Scans memory for internal network info and generates new targets
     */
    discoverNewTargets(target) {
        const context = this.memory.getTarget(target);
        const internalNetwork = context.internalNetwork || [];
        return internalNetwork.map((ip) => ({
            ip,
            source: target
        }));
    }
}
exports.PivotEngine = PivotEngine;
//# sourceMappingURL=PivotEngine.js.map