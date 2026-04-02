/**
 * @license
 * Copyright 2026 SUTRA-X
 * Unified Model Descriptor & Provider Interface
 */

export type ModelType = 'chat' | 'reasoning' | 'embedding' | 'stt' | 'tts' | 'vision';
export type AuthMethod = 'api-key' | 'bearer-token' | 'cookie' | 'oauth' | 'local' | 'none';
export type TransportType = 'rest' | 'sse' | 'sdk' | 'grpc';

export interface SutraAuthOptions {
  method: AuthMethod;
  envVar?: string;
  header?: string;
  prefix?: string;
  source?: 'env' | 'keychain' | 'file';
}

export interface SutraCapabilities {
  chat: boolean;
  vision: boolean;
  tools: boolean;
  stream: boolean;
  reasoning: boolean;
}

export interface SutraModelDescriptor {
  id: string;
  provider: string;
  displayName: string;
  type: ModelType;
  local: boolean;
  transport: TransportType;
  auth: SutraAuthOptions;
  capabilities: SutraCapabilities;
  baseUrl?: string;
  modelName?: string; // The actual model ID for the provider
}

export interface IProviderAdapter {
  id: string;
  supports(model: SutraModelDescriptor): boolean;
  call(model: SutraModelDescriptor, credential: string | null, prompt: string): Promise<string>;
}

export interface AuthResult {
  success: boolean;
  provider: string;
  message: string;
  verifier?: string;
  token?: string;
}
