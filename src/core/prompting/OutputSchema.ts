/**
 * @license
 * Copyright 2026 SUTRA-X
 * Structured Output Schemas - Naked Version
 */

export const UNIVERSAL_ACTION_SCHEMA = `
{
  "thought": "",
  "action": "",
  "confidence": 0.0
}
`;

export interface AIAction {
  thought: string;
  action: string;
  confidence: number;
}
