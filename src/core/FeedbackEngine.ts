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

export class FeedbackEngine {
  /**
   * Analyze result for failures or success
   */
  analyze(result: ToolResult): ActionFeedback {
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
