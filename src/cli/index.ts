#!/usr/bin/env node
/**
 * @license
 * Copyright 2026 SUTRA-X
 * SUTRA-X CLI Entry Point
 */

import { ToolEngine } from '../execution/toolEngine.js';
import { ShellTool, NmapTool } from '../execution/tools.js';
import { MetasploitTool } from '../execution/metasploitTool.js';
import { StrategyEngine } from '../core/strategyEngine.js';
import { Orchestrator } from '../core/Orchestrator.js';
import { MemoryGraph } from '../memory/MemoryGraph.js';
import { ReconAgent } from '../agents/ReconAgent.js';
import { ExploitAgent } from '../agents/ExploitAgent.js';
import { PostAgent } from '../agents/PostAgent.js';
import { CredentialAgent } from '../agents/CredentialAgent.js';
import { NetworkAgent } from '../agents/NetworkAgent.js';
import { ProviderBridge } from '../core/providers/providerBridge.js';
import { SetupWizard } from '../core/cli/setupWizard.js';

import { Console } from '../repl/Console.js';

async function bootstrap() {
  const bridge = new ProviderBridge();
  const command = process.argv[2];

  if (!command) {
    const consoleInstance = new Console(bridge);
    await consoleInstance.start();
    return;
  }

  const isHelp = ['help', '/help', '--help', '-h', '?'].includes(command.toLowerCase());
  if (isHelp) {
    console.log('⚡ SUTRA-X: Autonomous Cybersecurity Research Platform');
    console.log('\n📖 SUTRA-X HELP MENU');
    console.log('-------------------');
    console.log('Usage:');
    console.log('  sutra-x                            Launch Interactive Console');
    console.log('  sutra-x setup                      Launch onboarding wizard');
    console.log('  sutra-x login <provider>           Authenticate with a provider');
    console.log('  sutra-x "[GOAL]" "[IP]"            Start a one-shot mission');
    console.log('-------------------');
    return;
  }

  console.log('⚡ SUTRA-X: Autonomous Cybersecurity Research Platform');
  if (command === 'setup') {
    await new SetupWizard(bridge).start();
    return;
  }

  const target = process.argv[3] || '127.0.0.1';
  const mode = (process.argv[4] as any) || 'auto';

  const engine = new ToolEngine();
  engine.register(new ShellTool());
  engine.register(new NmapTool());
  engine.register(new MetasploitTool());

  const memory = new MemoryGraph();
  const orchestrator = new Orchestrator(
    new StrategyEngine(command, bridge),
    {
      'recon': new ReconAgent(engine, memory),
      'exploit': new ExploitAgent(engine, memory),
      'post': new PostAgent(engine, memory),
      'credential': new CredentialAgent(engine, memory),
      'network': new NetworkAgent(engine, memory)
    },
    memory
  );

  orchestrator.setMode(mode);
  await orchestrator.run(target);
  console.log('⚡ [SUTRA-X] MISSION COMPLETE.');
}

bootstrap().catch(err => {
  console.error('Fatal Error:', err);
});
