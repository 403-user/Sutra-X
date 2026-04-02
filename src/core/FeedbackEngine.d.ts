/**
 * @license
 * Copyright 2026 SUTRA-X
 * FeedbackEngine - Result Analysis & Loop Closure
 */
import { ToolResult } from '../execution/toolEngine.js';
export interface ActionFeedback {
    success: boolean;
    reason: string;
}
export declare class FeedbackEngine {
    /**
     * Analyze result for failures or success
     */
    analyze(result: ToolResult): ActionFeedback;
}
//# sourceMappingURL=FeedbackEngine.d.ts.map