/**
 * @license
 * Copyright 2026 SUTRA-X
 * ProviderAdapters - 1:1 Gemini CLI Mirror
 */

import { IProviderAdapter, SutraModelDescriptor } from '../models/modelDescriptor.js';
import { GoogleGenerativeAI } from "@google/generative-ai";
import axios from 'axios';

export class OpenAICompatibleAdapter implements IProviderAdapter {
  id = 'openai-compatible';
  supports(model: SutraModelDescriptor) { return model.transport === 'rest' && model.provider !== 'google' && model.provider !== 'ollama' && model.provider !== 'anthropic'; }
  async call(model: SutraModelDescriptor, credential: string | null, prompt: string): Promise<string> {
    const baseUrl = model.baseUrl || 'https://api.openai.com/v1';
    const response = await axios.post(`${baseUrl}/chat/completions`, {
      model: model.modelName || model.id,
      messages: [{ role: 'user', content: prompt }]
    }, { headers: credential ? { 'Authorization': `Bearer ${credential}` } : {}, timeout: 120000 });
    return response.data.choices[0].message.content;
  }
}

export class AnthropicAdapter implements IProviderAdapter {
  id = 'anthropic-native';
  supports(model: SutraModelDescriptor) { return model.provider === 'anthropic'; }
  async call(model: SutraModelDescriptor, credential: string | null, prompt: string): Promise<string> {
    if (!credential) throw new Error("Key required");
    const response = await axios.post('https://api.anthropic.com/v1/messages', {
      model: model.modelName || model.id,
      max_tokens: 4096,
      messages: [{ role: 'user', content: prompt }]
    }, { 
      headers: {
        'x-api-key': credential,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      }, 
      timeout: 120000 
    });
    return response.data.content[0].text;
  }
}

export class GoogleGeminiAdapter implements IProviderAdapter {
  id = 'google-sdk';
  supports(model: SutraModelDescriptor) { return model.provider === 'google'; }

  async call(model: SutraModelDescriptor, credential: string | null, prompt: string): Promise<string> {
    if (!credential) throw new Error("Google API Key or OAuth Token required. Use 'login google'");
    
    const modelId = model.modelName || model.id || 'gemini-1.5-pro';

    // 1. Handle OAuth Access Token (starts with ya29.) - Official Gemini CLI Flow
    if (credential.startsWith('ya29.')) {
      try {
        const envProjectId = process.env.GOOGLE_CLOUD_PROJECT || process.env.GCP_PROJECT || process.env.GOOGLE_CLOUD_PROJECT_ID;
        const baseUrl = `https://cloudcode-pa.googleapis.com/v1internal`;
        const platform = process.arch === 'arm64' ? 'LINUX_ARM64' : 'LINUX_AMD64';
        
        const getHeaders = (mId: string, projId?: string) => {
            const ua = `GeminiCLI/1.0.0/${mId} (${process.platform}; ${process.arch}; terminal)`;
            return { 
                'Authorization': `Bearer ${credential}`, 
                'Content-Type': 'application/json',
                'User-Agent': ua,
                ...(projId ? { 'x-goog-user-project': projId } : {})
            };
        };

        // --- STEP 1: Handshake ---
        const handshakePayload: any = {
          metadata: { ideType: 'GEMINI_CLI', platform: platform, pluginType: 'GEMINI' }
        };
        if (envProjectId) {
            handshakePayload.cloudaicompanionProject = envProjectId;
            handshakePayload.metadata.duetProject = envProjectId;
        }

        const loadRes = await axios.post(`${baseUrl}:loadCodeAssist`, handshakePayload, { 
            headers: getHeaders('gemini-1.5-pro') // Handshake with standard model
        });
        let activeProjectId = loadRes.data?.cloudaicompanionProject || envProjectId;

        // --- STEP 2: Onboarding ---
        if (loadRes.data?.currentTier?.id === 'free-tier' && !loadRes.data?.currentTier?.hasOnboardedPreviously) {
            await axios.post(`${baseUrl}:onboardUser`, {
                tierId: 'free-tier',
                metadata: { ideType: 'GEMINI_CLI', platform: platform, pluginType: 'GEMINI' }
            }, { headers: getHeaders('gemini-1.5-pro') });
            const reloadRes = await axios.post(`${baseUrl}:loadCodeAssist`, handshakePayload, { headers: getHeaders('gemini-1.5-pro') });
            activeProjectId = reloadRes.data?.cloudaicompanionProject || activeProjectId;
        }

        if (!activeProjectId) activeProjectId = "free-tier";

        // --- STEP 3: Execution ---
        // We try a sequence of official model IDs to find the one active for this account
        const modelSequence = [modelId, 'gemini-1.5-pro', 'gemini-2.5-pro', 'gemini-2.5-flash'];
        let lastError;

        for (const mId of modelSequence) {
            try {
                // Strip 'models/' if present
                const cleanId = mId.replace('models/', '');
                const response = await axios.post(`${baseUrl}:generateContent`, {
                  model: cleanId,
                  project: activeProjectId,
                  user_prompt_id: `sutra-${Date.now()}`,
                  request: {
                    contents: [{ role: "user", parts: [{ text: prompt }] }],
                    generationConfig: { maxOutputTokens: 2048 }
                  }
                }, { headers: getHeaders(cleanId) });

                const candidates = response.data?.response?.candidates;
                if (candidates?.[0]?.content?.parts?.[0]?.text) return candidates[0].content.parts[0].text;
                if (response.data?.content) return response.data.content;
            } catch (err: any) {
                lastError = err;
                if (err.response?.status === 404) continue; // Try next model
                throw err; // Stop if it's a different error
            }
        }
        
        const errorData = lastError?.response?.data?.error || {};
        const detail = errorData.message || lastError?.message || "Unknown error";
        throw new Error(`Gemini OAuth (Official Protocol) Error: ${detail}`);
      } catch (e: any) {
        const errorData = e.response?.data?.error || {};
        const detail = errorData.message || e.message;
        throw new Error(`Gemini OAuth (Handshake) Error: ${detail}`);
      }
    }

    // 2. Handle standard API Key (AI Studio)
    try {
      const genAI = new GoogleGenerativeAI(credential);
      const generativeModel = genAI.getGenerativeModel({ model: modelId });
      const result = await generativeModel.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (e: any) {
      if (e.message?.includes('API_KEY_INVALID')) throw new Error("Invalid Google API Key. Please re-authenticate.");
      throw new Error(`Gemini API Error: ${e.message}`);
    }
  }
}

export class OllamaAdapter implements IProviderAdapter {
  id = 'ollama-native';
  supports(model: SutraModelDescriptor) { return model.provider === 'ollama'; }

  async call(model: SutraModelDescriptor, _credential: string | null, prompt: string): Promise<string> {
    const base = (model.baseUrl || 'http://localhost:11434').replace(/\/v1\/?$/, '');
    const url = `${base}/api/chat`;
    process.stdout.write(`[*] AI reasoning... `);
    const response = await axios.post(url, {
      model: model.modelName || model.id,
      messages: [{ role: 'user', content: prompt }],
      stream: true 
    }, { responseType: 'stream', timeout: 0 });

    return new Promise((resolve, reject) => {
        let fullContent = "";
        response.data.on('data', (chunk: Buffer) => {
            const lines = chunk.toString().split('\n').filter(l => l.trim());
            for (const line of lines) {
                try {
                    const json = JSON.parse(line);
                    if (json.message?.content) {
                        fullContent += json.message.content;
                        process.stdout.write('.');
                    }
                    if (json.done) {
                        process.stdout.write(' [Done]\n');
                        resolve(fullContent);
                    }
                } catch (e) {}
            }
        });
        response.data.on('end', () => { if (fullContent) resolve(fullContent); });
        response.data.on('error', reject);
    });
  }
}

export const ADAPTER_REGISTRY: IProviderAdapter[] = [
  new OpenAICompatibleAdapter(),
  new AnthropicAdapter(),
  new GoogleGeminiAdapter(),
  new OllamaAdapter()
];
