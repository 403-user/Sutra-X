/**
 * @license
 * Copyright 2026 SUTRA-X
 * AuthHandlers - Pluggable Authentication Adapters
 */

import { SutraAuthOptions } from '../models/modelDescriptor.js';
import axios from 'axios';

export interface IAuthHandler {
  canHandle(method: string): boolean;
  inject(headers: Record<string, string>, credential: string, options: SutraAuthOptions): void;
  validate(baseUrl: string, credential: string, options: SutraAuthOptions): Promise<boolean>;
}

export class ApiKeyHandler implements IAuthHandler {
  canHandle(method: string) { return method === 'api-key'; }
  
  inject(headers: Record<string, string>, credential: string, options: SutraAuthOptions) {
    const header = options.header || 'api-key';
    const prefix = options.prefix || '';
    headers[header] = `${prefix}${credential}`;
  }

  async validate(baseUrl: string, credential: string, options: SutraAuthOptions): Promise<boolean> {
    // Simple generic validation probe (usually /v1/models)
    try {
      const headers = {};
      this.inject(headers, credential, options);
      await axios.get(`${baseUrl}/models`, { headers, timeout: 5000 });
      return true;
    } catch { return false; }
  }
}

export class BearerTokenHandler implements IAuthHandler {
  canHandle(method: string) { return method === 'bearer-token'; }

  inject(headers: Record<string, string>, credential: string, options: SutraAuthOptions) {
    headers['Authorization'] = `Bearer ${credential}`;
  }

  async validate(baseUrl: string, credential: string, options: SutraAuthOptions): Promise<boolean> {
    try {
      const headers = {};
      this.inject(headers, credential, options);
      await axios.get(`${baseUrl}/models`, { headers, timeout: 5000 });
      return true;
    } catch { return false; }
  }
}

export class NoAuthHandler implements IAuthHandler {
  canHandle(method: string) { return method === 'none' || method === 'local'; }
  inject() {}
  async validate() { return true; }
}

export const AUTH_HANDLERS: IAuthHandler[] = [
  new ApiKeyHandler(),
  new BearerTokenHandler(),
  new NoAuthHandler()
];
