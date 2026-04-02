"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * MetricsEngine - Measuring Decision Quality
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetricsEngine = void 0;
class MetricsEngine {
    current = {
        decisions: 0,
        successfulChains: 0,
        wastedActions: 0,
        totalTimeMs: 0,
        averagePathScore: 0
    };
    recordDecision(score) {
        this.current.decisions++;
        this.current.averagePathScore = (this.current.averagePathScore + score) / 2;
    }
    recordResult(success) {
        if (success) {
            this.current.successfulChains++;
        }
        else {
            this.current.wastedActions++;
        }
    }
    getMetrics() {
        return this.current;
    }
}
exports.MetricsEngine = MetricsEngine;
//# sourceMappingURL=MetricsEngine.js.map