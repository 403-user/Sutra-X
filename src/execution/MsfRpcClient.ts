/**
 * @license
 * Copyright 2026 SUTRA-X
 * MsfRpcClient - Low-level MSF RPC Transport Layer
 */

import axios from 'axios';

export class MsfRpcClient {
  private url = "http://127.0.0.1:55553/api/";
  private token: string | null = null;

  async login(user = "msf", pass = "msf") {
    try {
      const res = await axios.post(this.url, {
        method: "auth.login",
        params: [user, pass],
      });

      if (res.data && res.data.result === 'success') {
        this.token = res.data.token;
        console.log('[MsfRpcClient] Authentication Successful.');
        return true;
      }
      throw new Error("Authentication failed");
    } catch (e: any) {
      console.error(`[MsfRpcClient] Login error: ${e.message}`);
      return false;
    }
  }

  async call(method: string, params: any[] = []) {
    if (!this.token && method !== 'auth.login') {
      throw new Error("Not authenticated");
    }

    const res = await axios.post(this.url, {
      method,
      params: [this.token, ...params],
    });

    if (res.data && res.data.error) {
      throw new Error(`RPC Error: ${res.data.error_message}`);
    }

    return res.data.result;
  }
}
