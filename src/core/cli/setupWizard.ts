/**
 * @license
 * Copyright 2026 SUTRA-X
 * SetupWizard - Guided AI Onboarding
 */

import { DiscoveryEngine } from '../providers/discoveryEngine.js';
import { ProviderBridge } from '../providers/providerBridge.js';

export class SetupWizard {
  private discovery: DiscoveryEngine;
  private bridge: ProviderBridge;

  constructor(bridge: ProviderBridge) {
    this.discovery = new DiscoveryEngine();
    this.bridge = bridge;
  }

  /**
   * Runs the full onboarding flow
   */
  async start() {
    console.log('\n🌟 WELCOME TO SUTRA-X SETUP WIZARD 🌟');
    console.log('------------------------------------');

    // 1. Discover Local
    const localModels = await this.discovery.discoverLocalModels();
    if (localModels.length > 0) {
      console.log(`✅ Automatically discovered ${localModels.length} local models.`);
    } else {
      console.log('ℹ️ No local AI runners found (Ollama/LM Studio).');
    }

    // 2. Guide Cloud Auth
    console.log('\n--- CLOUD AUTHENTICATION ---');
    console.log('To use Google Gemini, type: login google <your_api_key>');
    console.log('To use OpenAI, type: login openai <your_api_key>');

    console.log('\n--- READY TO USE ---');
    console.log('Type "show models" to see all available brains.');
    console.log('Type "help" to see all terminal commands.');
    console.log('------------------------------------\n');
  }
}
