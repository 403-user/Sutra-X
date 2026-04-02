/**
 * @license
 * Copyright 2026 SUTRA-X
 * SecretManager - Secure Credential Storage
 */

import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import { SutraAuthOptions } from '../models/modelDescriptor.js';

export class SecretManager {
  private configPath: string;

  constructor() {
    const homeDir = os.homedir();
    const sutraDir = path.join(homeDir, '.sutra-x');
    if (!fs.existsSync(sutraDir)) {
      fs.mkdirSync(sutraDir, { recursive: true });
    }
    this.configPath = path.join(sutraDir, 'secrets.json');
  }

  /**
   * Securely saves a credential for a provider
   */
  async saveSecret(provider: string, secret: string): Promise<void> {
    const secrets = this.loadAll();
    secrets[provider] = secret;
    fs.writeFileSync(this.configPath, JSON.stringify(secrets, null, 2));
    console.log(`[SecretManager] Securely stored credentials for: ${provider}`);
  }

  async deleteSecret(provider: string): Promise<void> {
    const secrets = this.loadAll();
    delete secrets[provider];
    fs.writeFileSync(this.configPath, JSON.stringify(secrets, null, 2));
    console.log(`[SecretManager] Removed credentials for: ${provider}`);
  }

  /**
   * Retrieves a secret, checking custom ENV, default ENV, then secure store
   */
  async getSecret(provider: string, options?: SutraAuthOptions): Promise<string | null> {
    // 1. Check Custom ENV (High priority)
    if (options?.envVar && process.env[options.envVar]) {
      return process.env[options.envVar] || null;
    }

    // 2. Check Default ENV
    const envVar = `${provider.toUpperCase()}_API_KEY`;
    if (process.env[envVar]) return process.env[envVar] || null;
    
    // Alias GEMINI_API_KEY for google
    if (provider === 'google' && process.env.GEMINI_API_KEY) {
      return process.env.GEMINI_API_KEY;
    }

    // 3. Check Secure Store
    const secrets = this.loadAll();
    return secrets[provider] || null;
  }

  private loadAll(): Record<string, string> {
    if (!fs.existsSync(this.configPath)) return {};
    try {
      return JSON.parse(fs.readFileSync(this.configPath, 'utf-8'));
    } catch {
      return {};
    }
  }

  listAuthenticatedProviders(): string[] {
    const providers = Object.keys(this.loadAll());
    
    // Check common environment variables
    const commonProviders = ['google', 'openai', 'anthropic', 'groq', 'deepseek', 'mistral', 'xai', 'openrouter'];
    for (const p of commonProviders) {
      if (!providers.includes(p)) {
        if (process.env[`${p.toUpperCase()}_API_KEY`] || process.env[`${p.toUpperCase()}_TOKEN` || '']) {
          providers.push(p);
        }
      }
    }
    
    // Alias gemini to google if needed
    if (process.env.GEMINI_API_KEY && !providers.includes('google')) {
      providers.push('google');
    }

    return providers;
  }
}
