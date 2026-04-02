/**
 * @license
 * Copyright 2026 SUTRA-X
 * ScoringEngine - Decisions Based on Performance Metrics
 */

export interface ExploitOption {
  name: string;
  reliability: number;
  matchScore: number;
  reason?: string;
}

export class ScoringEngine {
  /**
   * Rank exploits by reliability * matchScore
   */
  score(exploits: ExploitOption[]): ExploitOption[] {
    return [...exploits].sort((a, b) =>
      (b.reliability * b.matchScore) - (a.reliability * a.matchScore)
    );
  }

  getBest(exploits: ExploitOption[]): ExploitOption | null {
    const ranked = this.score(exploits);
    return (ranked.length > 0 && ranked[0]) ? ranked[0] : null;
  }
}
