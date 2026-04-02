/**
 * @license
 * Copyright 2026 SUTRA-X
 * CapabilityRouter - Intelligent Model Selection
 */

import { SutraModelDescriptor, SutraCapabilities } from '../models/modelDescriptor.js';

export interface RouteOptions {
  needsVision?: boolean;
  needsTools?: boolean;
  needsReasoning?: boolean;
  preferLocal?: boolean;
}

export class CapabilityRouter {
  /**
   * Finds the best model matching the requested capabilities
   */
  route(models: SutraModelDescriptor[], options: RouteOptions): SutraModelDescriptor | null {
    let candidates = models;

    // 1. Filter by hard requirements
    if (options.needsVision) candidates = candidates.filter(m => m.capabilities.vision);
    if (options.needsTools) candidates = candidates.filter(m => m.capabilities.tools);
    if (options.needsReasoning) candidates = candidates.filter(m => m.capabilities.reasoning);

    // 2. Filter by preference
    if (options.preferLocal) {
      const localOnes = candidates.filter(m => m.local);
      if (localOnes.length > 0) return localOnes[0];
    }

    // 3. Return best available (prioritize cloud for reasoning, local for speed)
    if (options.needsReasoning) {
      return candidates.find(m => !m.local) || candidates[0] || null;
    }

    return candidates[0] || null;
  }
}
