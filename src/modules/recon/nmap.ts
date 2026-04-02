/**
 * @license
 * Copyright 2026 SUTRA-X
 * Recon Nmap Module
 */

import { Module, ExecutionContext, Option } from '../../repl/types.js';
import { NmapTool } from '../../execution/tools.js';

export class NmapModule implements Module {
  name = 'recon/nmap';
  description = 'Network scanner using nmap';
  options: Option[] = [
    {
      name: 'target',
      description: 'The target IP or hostname',
      required: true
    },
    {
        name: 'flags',
        description: 'Nmap flags',
        required: false,
        default: '-sV -T4'
    }
  ];

  async run(ctx: ExecutionContext): Promise<void> {
    const nmap = new NmapTool();
    const result = await nmap.execute({
        target: ctx.target!,
        flags: ctx.options['flags']
    });

    if (result.error) {
        console.log(`[-] Error: ${result.error}`);
    } else {
        console.log(result.output);
    }
  }
}
