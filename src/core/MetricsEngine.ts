/**
 * @license
 * Copyright 2026 SUTRA-X
 * MetricsEngine - Measuring Decision Quality
 */

export interface missionMetrics {
  decisions: number;
  successfulChains: number;
  wastedActions: number;
  totalTimeMs: number;
  averagePathScore: number;
}

export class MetricsEngine {
  private current: missionMetrics = {
    decisions: 0,
    successfulChains: 0,
    wastedActions: 0,
    totalTimeMs: 0,
    averagePathScore: 0
  };

  recordDecision(score: number) {
    this.current.decisions++;
    this.current.averagePathScore = (this.current.averagePathScore + score) / 2;
  }

  recordResult(success: boolean) {
    if (success) {
      this.current.successfulChains++;
    } else {
      this.current.wastedActions++;
    }
  }

  getMetrics(): missionMetrics {
    return this.current;
  }
}
