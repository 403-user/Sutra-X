"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * LearningCore - Cross-Mission Intelligence Evolution
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.LearningCore = void 0;
class LearningCore {
    history = {};
    recordOutcome(module, success) {
        if (!this.history[module]) {
            this.history[module] = { module, attempts: 0, successes: 0, avgReliability: 0 };
        }
        const stats = this.history[module];
        stats.attempts++;
        if (success)
            stats.successes++;
        stats.avgReliability = stats.successes / stats.attempts;
        console.log(`[LearningCore] Updated intelligence for ${module}: Reliability ${stats.avgReliability.toFixed(2)}`);
    }
    getKnowledgeBase() {
        return this.history;
    }
}
exports.LearningCore = LearningCore;
//# sourceMappingURL=LearningCore.js.map