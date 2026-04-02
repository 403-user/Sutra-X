/**
 * @license
 * Copyright 2026 SUTRA-X
 * ContextInjector - Injects live mission data into prompt
 */

export interface RuntimeContext {
  target?: string;
  workspace: string;
  previousFindings?: any[];
  memory?: string[];
  lastOutput?: string;
}

export class ContextInjector {
  inject(context: RuntimeContext): string {
    return `
### CURRENT MISSION CONTEXT ###
- Workspace: ${context.workspace}
- Target: ${context.target || 'None'}
- Memory: ${JSON.stringify(context.memory || [])}
- Last Command Output:
${context.lastOutput || "None. Just starting mission."}
`.trim();
  }
}
