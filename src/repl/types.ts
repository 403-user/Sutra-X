/**
 * @license
 * Copyright 2026 SUTRA-X
 * REPL Types and Interfaces
 */

export interface Option {
  name: string;
  description: string;
  required: boolean;
  default?: any;
  value?: any;
}

export interface Module {
  name: string;
  description: string;
  options: Option[];
  run(ctx: ExecutionContext): Promise<void>;
}

export interface ExecutionContext {
  target?: string;
  options: Record<string, any>;
  workspace: string;
}

export interface Command {
  name: string;
  aliases: string[];
  description: string;
  execute(args: string[]): Promise<string | void>;
}

export interface ConsoleState {
  currentModule?: Module;
  workspace: string;
  variables: Record<string, string>;
  globalVariables: Record<string, string>;
  loot: Array<{ key: string, value: string, source: string }>;
  history: string[];
}
