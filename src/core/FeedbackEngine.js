"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * FeedbackEngine - Result Analysis & Loop Closure
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.FeedbackEngine = void 0;
const toolEngine_1 = require("../execution/toolEngine");
class FeedbackEngine {
    /**
     * Analyze result for failures or success
     */
    analyze(result) {
        if (result.error) {
            return {
                success: false,
                reason: `Execution Error: ${result.error}`
            };
        }
        if (result.output.includes('ECONNREFUSED')) {
            return {
                success: false,
                reason: "Connection failed - Service might be down or unreachable."
            };
        }
        if (result.output.includes('success') || result.output.includes('Task Completed')) {
            return {
                success: true,
                reason: "Action completed successfully."
            };
        }
        return {
            success: true,
            reason: "Action yielded results for observation."
        };
    }
}
exports.FeedbackEngine = FeedbackEngine;
//# sourceMappingURL=FeedbackEngine.js.map