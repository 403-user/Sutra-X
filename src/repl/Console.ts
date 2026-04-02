/**
 * @license
 * Copyright 2026 SUTRA-X
 * REPL Console Implementation - Portable Version
 */

import * as readline from 'node:readline';
import { stdin as input, stdout as output } from 'node:process';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as os from 'node:os';
import { fileURLToPath } from 'node:url';
import { exec } from 'node:child_process';
import { promisify } from 'node:util';
import { Command, ConsoleState, Module } from './types.js';
import { ProviderBridge } from '../core/providers/providerBridge.js';
import { JobManager } from './JobManager.js';
import { AgentEngine } from './AgentEngine.js';
import { SetupWizard } from '../core/cli/setupWizard.js';
import { DiscoveryEngine } from '../core/providers/discoveryEngine.js';
import { SutraModelDescriptor } from '../core/models/modelDescriptor.js';
import { ToolOrchestrator } from '../core/orchestration/ToolOrchestrator.js';

const execPromise = promisify(exec);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const Colors = {
    reset: "\x1b[0m",
    bright: "\x1b[1m",
    dim: "\x1b[2m",
    red: "\x1b[31m",
    green: "\x1b[32m",
    yellow: "\x1b[33m",
    blue: "\x1b[34m",
    magenta: "\x1b[35m",
    cyan: "\x1b[36m",
    white: "\x1b[37m",
};

export class Console {
  public state: ConsoleState = { workspace: 'default', variables: {}, globalVariables: {}, loot: [], history: [] };
  private rl: readline.Interface;
  private commands = new Map<string, Command>();
  private modules = new Map<string, Module>();
  private bridge: ProviderBridge;
  private historyPath: string;
  private configPath: string;
  private jobs = new JobManager();
  private agent: AgentEngine;
  private discovery = new DiscoveryEngine();
  private orchestrator = new ToolOrchestrator();
  private approvedCommands = new Set<string>();
  private localBrains: SutraModelDescriptor[] = [];

  constructor(bridge: ProviderBridge) {
    this.bridge = bridge;
    this.agent = new AgentEngine(this);
    
    // FIX: Use user's home directory for config so it works without sudo
    const homeDir = os.homedir();
    const sutraDir = path.join(homeDir, '.sutra-x');
    if (!fs.existsSync(sutraDir)) fs.mkdirSync(sutraDir, { recursive: true });
    
    this.historyPath = path.join(sutraDir, 'history');
    this.configPath = path.join(sutraDir, 'config.json');
    
    this.loadConfig();
    this.rl = readline.createInterface({ input, output, historySize: 1000, completer: (line: string) => this.completer(line) });
    this.registerCoreCommands();
  }

  private loadConfig() {
      if (fs.existsSync(this.configPath)) {
          try {
              const saved = JSON.parse(fs.readFileSync(this.configPath, 'utf-8'));
              this.state.globalVariables = saved.globalVariables || {};
              this.state.workspace = saved.workspace || 'default';
              this.state.loot = saved.loot || [];
          } catch (e) {}
      }
  }

  private saveConfig() {
      const data = { globalVariables: this.state.globalVariables, workspace: this.state.workspace, loot: this.state.loot };
      fs.writeFileSync(this.configPath, JSON.stringify(data, null, 2));
  }

  public askQuestion(query: string): Promise<string> {
      return new Promise((resolve) => { this.rl.question(query, resolve); });
  }

  private renderTable(headers: string[], rows: string[][]): string {
    const colWidths = headers.map((h, i) => Math.max(h.length, ...rows.map(r => r[i]?.toString().length || 0)) + 2);
    let tableOut = "\n" + headers.map((h, i) => Colors.bright + h.padEnd(colWidths[i]) + Colors.reset).join("") + "\n";
    tableOut += headers.map((_, i) => "=".repeat(colWidths[i])).join("") + "\n";
    rows.forEach(row => { tableOut += row.map((cell, i) => cell.toString().padEnd(colWidths[i])).join("") + "\n"; });
    console.log(tableOut);
    return tableOut;
  }

  private completer(line: string): [string[], string] {
    const parts = line.split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1] || '';
    let completions: string[] = [];
    if (parts.length <= 1) completions = Array.from(new Set(Array.from(this.commands.values()).map(c => c.name)));
    else if (cmd === 'show') completions = ['options', 'modules', 'globals', 'models', 'loot', 'tools'];
    else if (cmd === 'login') completions = ['google', 'openai', 'anthropic', 'groq', 'deepseek', 'mistral', 'xai', 'openrouter', 'openai-codex'];
    else if (cmd === 'logout') completions = ['google', 'openai', 'anthropic', 'groq', 'deepseek', 'mistral', 'xai', 'openrouter'];
    const hits = completions.filter((c) => c.startsWith(arg || cmd));
    return [hits.length ? hits : completions, arg || cmd];
  }

  private registerCoreCommands() {
    this.register({ name: 'help', aliases: ['?'], description: 'Show help', execute: async () => { this.showHelp(); return "Help shown."; } });
    this.register({ name: 'onboard', aliases: ['setup'], description: 'Guided setup', execute: async () => { await new SetupWizard(this.bridge).start(); return "Done."; } });
    
    this.register({
        name: 'login',
        aliases: ['auth'],
        description: 'Authenticate AI provider',
        execute: async (args) => {
            let provider = args[0]?.toLowerCase();
            const key = args[1];
            
            if (!provider) { 
                console.log(`${Colors.yellow}Usage: login <provider> [api_key]${Colors.reset}`);
                console.log(`Common providers: ${Colors.cyan}google, openai, anthropic, groq${Colors.reset}`);
                return "Usage error."; 
            }

            if (provider === 'gemini') provider = 'google';

            const isOAuth = !key && (provider === 'google' || provider === 'openai-codex');
            
            try {
                const result = await this.bridge.login(provider, key, isOAuth, false);
                
                if (result.message === "AUTH_COMPLETE") {
                    await this.bridge.login(provider, result.token, false, false);
                    console.log(`${Colors.green}[+] Authentication successful.${Colors.reset}`);
                    return "Login success.";
                }

                console.log(`${Colors.green}[+] ${result.message}${Colors.reset}`);
                return result.message;
            } catch (err: any) {
                console.log(`${Colors.red}[-] Login failed: ${err.message}${Colors.reset}`);
                if (isOAuth) console.log(`${Colors.yellow}[Tip] Try: login ${provider} <your_api_key>${Colors.reset}`);
                return `Error: ${err.message}`;
            }
        }
    });

    this.register({
        name: 'logout',
        aliases: ['unauth'],
        description: 'Remove credentials for a provider',
        execute: async (args) => {
            const provider = args[0];
            if (!provider) return "Usage: logout <provider>";
            await this.bridge.logout(provider);
            console.log(`${Colors.green}[+] Credentials for ${provider} removed.${Colors.reset}`);
            return "Logged out.";
        }
    });

    this.register({ name: 'refresh', aliases: [], description: 'Rescan Kali tools', execute: async (args) => { if (args[0] === 'tools') { await this.orchestrator.discover(); return "Tools refreshed."; } return "Usage: refresh tools"; } });
    this.register({
        name: 'tool',
        aliases: [],
        description: 'Inspect tools',
        execute: async (args) => {
            const tool = this.orchestrator.getInstalledTools().find(t => t.name === args[1]);
            if (!tool) return "Tool not found.";
            if (args[0] === 'help') console.log(tool.help_summary);
            else console.log(`${tool.name}: ${tool.definition}`);
            return "Done.";
        }
    });
    this.register({ name: 'loot', aliases: [], description: 'Findings vault', execute: async (args) => { if (args[0] === 'add') { this.state.loot.push({ key: args[1], value: args.slice(2).join(' '), source: 'manual' }); this.saveConfig(); return "Saved."; } return this.renderTable(['Key', 'Value', 'Source'], this.state.loot.map(l => [l.key, l.value, l.source])); } });
    
    this.register({
        name: 'show',
        aliases: [],
        description: 'Show info',
        execute: async (args) => {
            if (args[0] === 'tools') return this.renderTable(['Name', 'Category', 'Description'], this.orchestrator.getInstalledTools().map(t => [t.name, t.group, t.definition]));
            if (args[0] === 'models') {
                const authModels = this.bridge.getAuthenticatedModels();
                const secrets = (this.bridge as any).secrets;
                const authProviders = await secrets.listAuthenticatedProviders();
                const rows = [];
                for (const m of this.localBrains) rows.push([m.id, m.provider, m.type, `${Colors.green}Ready (Local)${Colors.reset}`]);
                for (const m of authModels) {
                    if (m.local) continue;
                    const isAuth = authProviders.includes(m.provider);
                    const status = isAuth ? `${Colors.green}Ready (Cloud)${Colors.reset}` : `${Colors.dim}Locked (Login Required)${Colors.reset}`;
                    rows.push([m.id, m.provider, m.type, status]);
                }
                return this.renderTable(['ID', 'Provider', 'Type', 'Status'], rows);
            }
            if (args[0] === 'loot') return this.renderTable(['Key', 'Value', 'Source'], this.state.loot.map(l => [l.key, l.value, l.source]));
            return "Usage: show <tools|models|loot>";
        }
    });

    this.register({
        name: 'agent',
        aliases: [],
        description: 'Autonomous mission',
        execute: async (args) => {
            if (args[0] === 'start') {
                if (!this.state.globalVariables['target']) {
                    console.log(`${Colors.yellow}[!] No target set. Please set one first.${Colors.reset}`);
                    const ip = await this.askQuestion("Enter Target IP/Domain: ");
                    if (ip) this.state.globalVariables['target'] = ip.trim();
                    else return "Aborted: No target.";
                }
                this.approvedCommands.clear();
                await this.agent.start(args.slice(1).join(' '));
                return "Done.";
            }
            return "Usage: agent start <goal>";
        }
    });
    this.register({ name: 'setg', aliases: [], description: 'Global variable', execute: async (args) => { this.state.globalVariables[args[0]] = args[1]; this.saveConfig(); return "Set."; } });
    this.register({ name: 'exit', aliases: ['quit'], description: 'Exit', execute: async () => { this.saveConfig(); process.exit(0); } });
  }

  public async getAIResponse(prompt: string, forceLocal: boolean = false): Promise<string> {
    const authenticated = this.bridge.getAuthenticatedModels();
    const secrets = (this.bridge as any).secrets;
    const authProviders = await secrets.listAuthenticatedProviders();
    const readyCloud = forceLocal ? [] : authenticated.filter(m => !m.local && authProviders.includes(m.provider));
    const readyLocal = this.localBrains;
    const usable = [...readyCloud, ...readyLocal];
    if (usable.length === 0) throw new Error("No usable AI brains. Use 'login' or start Ollama.");
    const model = readyCloud[0] || usable.find(m => m.id.includes('thinking')) || usable[0];
    (this.bridge as any).modelRegistry.set(model.id, model);
    return await this.bridge.callModel(model.id, prompt);
  }

  public async getAIStatusSnippet(): Promise<string> {
      return `Target: ${this.state.globalVariables['target'] || 'None'}\nLoot: ${JSON.stringify(this.state.loot)}`;
  }

  register(command: Command) { this.commands.set(command.name, command); }
  registerModule(module: Module) { this.modules.set(module.name, module); }

  private showHelp() {
    console.log(`\n${Colors.bright}Core Commands${Colors.reset}`);
    Array.from(new Set(this.commands.values())).sort((a,b)=>a.name.localeCompare(b.name)).forEach(c => console.log(`${Colors.cyan}${c.name.padEnd(15)}${Colors.reset} ${c.description}`));
  }

  async start() {
    console.log(`${Colors.cyan}${Colors.bright}⚡ SUTRA-X: Interactive Cybersecurity Console${Colors.reset}`);
    this.localBrains = await this.discovery.discoverLocalModels(true);
    await this.orchestrator.discover();
    console.log(`${Colors.green}[+] System Ready.${Colors.reset}`);
    while (true) {
      try {
        const line = await this.askQuestion(`${Colors.blue}┌──${Colors.reset}(sutra-x)\n${Colors.blue}└─>${Colors.reset} `);
        if (line.trim()) await this.handleInput(line.trim());
      } catch (err) { process.exit(0); }
    }
  }

  public async handleInput(input: string, silent: boolean = false, fromAgent: boolean = false): Promise<string> {
    const trimmedInput = input.trim();
    const [cmdName, ...args] = trimmedInput.split(/\s+/);
    const command = this.commands.get(cmdName.toLowerCase());
    if (command) return await command.execute(args) || "";
    if (fromAgent && !this.approvedCommands.has(trimmedInput.toLowerCase())) {
        console.log(`${Colors.yellow}[GUARDRAIL] Agent wants to run: ${Colors.bright}${trimmedInput}${Colors.reset}`);
        const answer = await this.askQuestion(`Allow? [Y/n/always]: `);
        const choice = answer.toLowerCase().trim();
        if (choice === 'always' || choice === 'a') this.approvedCommands.add(trimmedInput.toLowerCase());
        else if (choice.startsWith('n')) return "Denied.";
    }
    try {
        const { stdout, stderr } = await execPromise(trimmedInput);
        if (stdout) console.log(stdout);
        return stdout + (stderr || "");
    } catch (e: any) { return e.message; }
  }
}
