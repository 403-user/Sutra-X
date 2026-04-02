/**
 * @license
 * Copyright 2026 SUTRA-X
 * DiscoveryEngine - Zero-Config Model Detection
 */

import axios from 'axios';
import { SutraModelDescriptor } from '../models/modelDescriptor.js';

export class DiscoveryEngine {
  private localPorts = [
    { port: 11434, provider: 'ollama', label: 'Ollama' },
    { port: 1234, provider: 'lmstudio', label: 'LM Studio' },
    { port: 8000, provider: 'vllm', label: 'vLLM' }
  ];

  /**
   * Scans local ports to discover running AI runners
   */
  async discoverLocalModels(silent: boolean = true): Promise<SutraModelDescriptor[]> {
    if (!silent) console.log('[Discovery] Scanning for local AI runners...');
    const discovered: SutraModelDescriptor[] = [];

    for (const entry of this.localPorts) {
      try {
        const url = `http://localhost:${entry.port}/v1/models`;
        const res = await axios.get(url, { timeout: 1000 });
        
        if (res.data && Array.isArray(res.data.data)) {
          if (!silent) console.log(`[Discovery] Found ${entry.label} at port ${entry.port}`);
          res.data.data.forEach((m: any) => {
            discovered.push({
              id: `${entry.provider}:${m.id}`,
              modelName: m.id,
              provider: entry.provider,
              displayName: `${entry.label}: ${m.id}`,
              type: 'chat',
              local: true,
              transport: 'rest',
              auth: { method: 'none' },
              capabilities: { chat: true, vision: false, tools: false, stream: true, reasoning: false },
              baseUrl: `http://localhost:${entry.port}/v1`
            });
          });
        }
      } catch (e) {
        // Port closed
      }
    }

    return discovered;
  }
}
