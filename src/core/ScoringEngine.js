"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * ScoringEngine - Decisions Based on Performance Metrics
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScoringEngine = void 0;
class ScoringEngine {
    /**
     * Rank exploits by reliability * matchScore
     */
    score(exploits) {
        return exploits.sort((a, b) => (b.reliability * b.matchScore) - (a.reliability * a.matchScore));
    }
    getBest(exploits) {
        const ranked = this.score(exploits);
        return ranked.length > 0 ? ranked[0] : null;
    }
}
exports.ScoringEngine = ScoringEngine;
//# sourceMappingURL=ScoringEngine.js.map