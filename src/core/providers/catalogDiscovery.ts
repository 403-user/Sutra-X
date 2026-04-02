/**
 * @license
 * Copyright 2026 SUTRA-X
 * CatalogDiscovery - Dynamic Live Model Retrieval
 */

import axios from 'axios';
import { SutraModelDescriptor } from '../models/modelDescriptor.js';

export class CatalogDiscovery {
  /**
   * Probes an OpenAI-compatible endpoint to find available models
   */
  async discoverFromEndpoint(provider: string, baseUrl: string, key: string): Promise<SutraModelDescriptor[]> {
    console.log(`[Discovery] Fetching live catalog from ${provider}...`);
    try {
      const res = await axios.get(`${baseUrl}/models`, {
        headers: { 'Authorization': `Bearer ${key}` },
        timeout: 5000
      });

      if (res.data && Array.isArray(res.data.data)) {
        return res.data.data.map((m: any) => ({
          id: `${provider}:${m.id}`,
          modelName: m.id,
          provider: provider,
          displayName: `${provider.toUpperCase()}: ${m.id}`,
          type: 'chat',
          local: false,
          transport: 'rest',
          auth: { method: 'bearer-token' },
          capabilities: { chat: true, vision: false, tools: true, stream: true, reasoning: false },
          baseUrl: baseUrl
        }));
      }
    } catch (e: any) {
      console.error(`[Discovery] Failed to fetch catalog for ${provider}: ${e.message}`);
    }
    return [];
  }
}
