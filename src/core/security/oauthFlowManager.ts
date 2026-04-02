/**
 * @license
 * Copyright 2026 SUTRA-X
 * OAuthFlowManager - Fixed Token Exchange Encoding
 */

import open from 'open';
import * as http from 'http';
import * as os from 'node:os';
import axios from 'axios';
import { createHash, randomBytes } from 'node:crypto';
import { AuthResult } from '../models/modelDescriptor.js';

export class OAuthFlowManager {
  private port = 8085;
  private redirectUri = `http://localhost:${this.port}/oauth2callback`;
  private clientId = process.env.GOOGLE_CLIENT_ID!;
  private clientSecret = process.env.GOOGLE_CLIENT_SECRET!;
  private activeServer: http.Server | null = null;
  
  private generatePkce(): { verifier: string; challenge: string } {
    const verifier = randomBytes(32).toString('hex');
    const challenge = createHash('sha256').update(verifier).digest('base64url');
    return { verifier, challenge };
  }

  public extractCode(input: string): string | null {
      try {
          if (input.includes('code=') || input.includes('key=') || input.includes('token=')) {
              const url = new URL(input.startsWith('http') ? input : `http://localhost/?${input}`);
              return url.searchParams.get('code') || url.searchParams.get('key') || url.searchParams.get('token');
          }
          return input.trim();
      } catch (e) { return input.trim(); }
  }

  /**
   * FIX: Google PKCE on Desktop sometimes still requests secret depending on Client Type.
   */
  async exchangeCode(code: string, verifier: string): Promise<string> {
      try {
          const params = new URLSearchParams();
          params.append('client_id', this.clientId);
          params.append('client_secret', this.clientSecret);
          params.append('code', code);
          params.append('code_verifier', verifier);
          params.append('grant_type', 'authorization_code');
          params.append('redirect_uri', this.redirectUri);

          const response = await axios.post('https://oauth2.googleapis.com/token', params, {
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
          });
          
          return response.data.access_token;
      } catch (e: any) {
          const detail = e.response?.data?.error_description || e.response?.data?.error || e.message;
          throw new Error(`Token exchange failed: ${detail}`);
      }
  }

  public stopServer() {
      if (this.activeServer) {
          this.activeServer.close();
          this.activeServer = null;
      }
  }

  async startFlow(provider: string, isHeadless: boolean = false): Promise<AuthResult> {
    this.stopServer();
    const { verifier, challenge } = this.generatePkce();
    
    const params = new URLSearchParams({
      client_id: this.clientId,
      response_type: 'code',
      redirect_uri: this.redirectUri,
      scope: [
        'https://www.googleapis.com/auth/cloud-platform',
        'openid',
        'https://www.googleapis.com/auth/userinfo.email',
        'https://www.googleapis.com/auth/userinfo.profile'
      ].join(' '),
      code_challenge: challenge,
      code_challenge_method: 'S256',
      state: verifier,
      access_type: 'offline',
      prompt: 'consent'
    });

    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;

    return new Promise((resolve, reject) => {
      console.log(`\n🔗 [Gemini Auth] Visit this URL:`);
      console.log(`\x1b[36m${authUrl}\x1b[0m\n`);
      
      this.activeServer = http.createServer((req, res) => {
        const reqUrl = new URL(req.url || '', `http://localhost:${this.port}`);
        if (reqUrl.pathname !== '/oauth2callback') return;

        const code = reqUrl.searchParams.get('code');
        if (code) {
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end('<h1>Authentication Successful!</h1><p>You can close this window and return to the terminal.</p>');
          this.stopServer();
          
          // Automatically exchange the code!
          this.exchangeCode(code, verifier)
            .then(token => {
              resolve({ success: true, provider, message: "AUTH_COMPLETE", token });
            })
            .catch(err => {
              reject(new Error(`Failed to exchange code: ${err.message}`));
            });
        }
      });

      this.activeServer.on('error', (err) => {
          reject(new Error(`Server error: ${err.message}`));
      });

      this.activeServer.listen(this.port, async () => {
        try { 
            if (!isHeadless) await open(authUrl); 
        } catch (e) {}
      });

      console.log(`[*] Waiting for browser response on port ${this.port}...`);
      console.log(`(Press Ctrl+C to abort if the browser doesn't open)`);
    });
  }
}
