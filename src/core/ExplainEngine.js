"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * ExplainEngine - Auditable Strategic Justification
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExplainEngine = void 0;
const PathSimulator_1 = require("./PathSimulator");
class ExplainEngine {
    explain(path) {
        const target = path.nodes[path.nodes.length - 1];
        const source = path.nodes[0];
        return {
            target,
            strategy: `Lateral Movement via ${source}`,
            justification: `Node ${target} was selected because it is part of a high-value chain (Score: ${path.score.toFixed(2)}) starting from ${source}.`,
            forecast: `Successful exploitation of this path enables access to: ${path.nodes.slice(1).join(' -> ')}`
        };
    }
}
exports.ExplainEngine = ExplainEngine;
//# sourceMappingURL=ExplainEngine.js.map