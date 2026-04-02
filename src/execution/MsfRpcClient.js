"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * MsfRpcClient - Low-level MSF RPC Transport Layer
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MsfRpcClient = void 0;
const axios_1 = __importDefault(require("axios"));
class MsfRpcClient {
    url = "http://127.0.0.1:55553/api/";
    token = null;
    async login(user = "msf", pass = "msf") {
        try {
            const res = await axios_1.default.post(this.url, {
                method: "auth.login",
                params: [user, pass],
            });
            if (res.data && res.data.result === 'success') {
                this.token = res.data.token;
                console.log('[MsfRpcClient] Authentication Successful.');
                return true;
            }
            throw new Error("Authentication failed");
        }
        catch (e) {
            console.error(`[MsfRpcClient] Login error: ${e.message}`);
            return false;
        }
    }
    async call(method, params = []) {
        if (!this.token && method !== 'auth.login') {
            throw new Error("Not authenticated");
        }
        const res = await axios_1.default.post(this.url, {
            method,
            params: [this.token, ...params],
        });
        if (res.data && res.data.error) {
            throw new Error(`RPC Error: ${res.data.error_message}`);
        }
        return res.data.result;
    }
}
exports.MsfRpcClient = MsfRpcClient;
//# sourceMappingURL=MsfRpcClient.js.map