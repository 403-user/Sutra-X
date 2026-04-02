/**
 * @license
 * Copyright 2026 SUTRA-X
 * MsfRpcClient - Low-level MSF RPC Transport Layer
 */
export declare class MsfRpcClient {
    private url;
    private token;
    login(user?: string, pass?: string): Promise<boolean>;
    call(method: string, params?: any[]): Promise<any>;
}
//# sourceMappingURL=MsfRpcClient.d.ts.map