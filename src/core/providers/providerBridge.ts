/**
 * @license
 * Copyright 2026 SUTRA-X
 * ProviderBridge - Advanced AI Kernel (OAuth & Discovery)
 */

import { SutraModelDescriptor, AuthResult } from '../models/modelDescriptor.js';
import { SecretManager } from '../security/secretManager.js';
import { ADAPTER_REGISTRY } from './adapters.js';
import { CapabilityRouter, RouteOptions } from '../routing/capabilityRouter.js';
import { EXHAUSTIVE_CATALOG } from './catalog.js';
import { OAuthFlowManager } from '../security/oauthFlowManager.js';
import { CatalogDiscovery } from './catalogDiscovery.js';
import axios from 'axios';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

export class ProviderBridge {
  private secrets: SecretManager;
  private router: CapabilityRouter;
  private oauth: OAuthFlowManager;
  private discovery: CatalogDiscovery;
  private modelRegistry: Map<string, SutraModelDescriptor> = new Map();
  private customConfigPath: string;

  constructor() {
    this.secrets = new SecretManager();
    this.router = new CapabilityRouter();
    this.oauth = new OAuthFlowManager();
    this.discovery = new CatalogDiscovery();
    const homeDir = os.homedir();
    this.customConfigPath = path.join(homeDir, '.sutra-x', 'models.json');
    this.initializeDefaultCatalog();
    this.loadCustomProviders();
  }

  private initializeDefaultCatalog() {
    EXHAUSTIVE_CATALOG.forEach(m => this.modelRegistry.set(m.id, m));
  }

  private loadCustomProviders() {
    if (!fs.existsSync(this.customConfigPath)) return;
    try {
      const data = JSON.parse(fs.readFileSync(this.customConfigPath, 'utf-8'));
      if (data.models) {
        data.models.forEach((m: any) => this.modelRegistry.set(m.id, m));
      }
    } catch (e) { console.error("Failed to load custom models", e); }
  }

  /**
   * Advanced Login: Supports both Key-pasting and Browser-OAuth
   */
  async login(provider: string, apiKey?: string, isOAuth: boolean = false, isHeadless: boolean = false): Promise<AuthResult> {
    const canonicalProvider = (provider === 'gemini') ? 'google' : provider;
    
    if (isOAuth) {
      return await this.oauth.startFlow(canonicalProvider, isHeadless);
    }

    if (!apiKey) throw new Error("API Key required for non-OAuth login");
    
    await this.secrets.saveSecret(canonicalProvider, apiKey);
    
    // Auto-Discovery Phase: After login, sync the catalog (OpenClaw Feature)
    const model = EXHAUSTIVE_CATALOG.find(m => m.provider === canonicalProvider);
    if (model && model.transport === 'rest' && model.baseUrl) {
      const liveModels = await this.discovery.discoverFromEndpoint(canonicalProvider, model.baseUrl, apiKey);
      liveModels.forEach(m => this.modelRegistry.set(m.id, m));
      console.log(`[Discovery] Synchronized ${liveModels.length} models for ${canonicalProvider}.`);
    }

    return { success: true, provider: canonicalProvider, message: `Successfully authenticated and synced ${canonicalProvider}` };
  }

  async logout(provider: string): Promise<void> {
    await this.secrets.deleteSecret(provider);
  }

  async validateKey(provider: string, apiKey: string): Promise<boolean> {
    // Simple validation by trying a lightweight request
    if (provider === 'google') {
        try {
            if (apiKey.startsWith('ya29.')) {
                await axios.get(`https://generativelanguage.googleapis.com/v1beta/models`, {
                    headers: { 'Authorization': `Bearer ${apiKey}` }
                });
            } else {
                await axios.get(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
            }
            return true;
        } catch { return false; }
    }
    // Fallback: assume true for other providers for now
    return true;
  }

  async callModel(modelId: string, prompt: string): Promise<string> {
    const model = this.modelRegistry.get(modelId);
    if (!model) throw new Error(`Model ${modelId} not found.`);

    const adapter = ADAPTER_REGISTRY.find(a => a.supports(model));
    if (!adapter) throw new Error(`No adapter found for provider: ${model.provider}`);

    const credential = await this.secrets.getSecret(model.provider, model.auth);
    return await adapter.call(model, credential, prompt);
  }

  getAuthenticatedModels() {
    return Array.from(this.modelRegistry.values());
  }
}
