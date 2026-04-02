/**
 * @license
 * Copyright 2026 SUTRA-X
 * ResponseParser - Strict Intent Version with Post-Parse Normalization
 */

import { AIIntent } from '../orchestration/nextgen/CommandBuilder.js';

export class ResponseParser {
  parse(response: string): AIIntent {
    let clean = response.replace(/<thought>[\s\S]*?<\/thought>/gi, '').trim();
    clean = clean.replace(/```json\n?([\s\S]*?)\n?```/g, '$1').trim();

    let parsed: any = null;

    try {
      const start = clean.indexOf('{');
      const end = clean.lastIndexOf('}') + 1;
      if (start !== -1 && end > start) {
        parsed = JSON.parse(clean.substring(start, end));
      }
    } catch (e) {
      // Fallback
      console.log(`[Parser] JSON Corrupted. Hunting for intent manually...`);
      const lines = clean.split('\n');
      let tool = "";
      let template = "";
      let thought = "Recovered from malformed output";

      for (const line of lines) {
          const toolMatch = line.match(/tool:\s*["']?([^"']+)["']?/i);
          if (toolMatch && !tool) tool = toolMatch[1].trim();
          
          const templateMatch = line.match(/template:\s*["']?([^"']+)["']?/i);
          if (templateMatch && !template) template = templateMatch[1].trim();

          const thoughtMatch = line.match(/thought:\s*["']?([^"']+)["']?/i);
          if (thoughtMatch && thought === "Recovered from malformed output") {
              thought = thoughtMatch[1].trim();
          }
      }
      parsed = { thought, tool, template, confidence: 0.5 };
    }

    if (!parsed || (!parsed.tool && !parsed.template)) {
        throw new Error("AI output was unreadable. Could not extract tool or template.");
    }

    // --- POST-PARSE NORMALIZER (Fixes Hallucinations like tool: 'service_scan') ---
    let tool = (parsed.tool || "").toLowerCase();
    let template = (parsed.template || "").toLowerCase();

    // If the model put the template name into the tool field
    if (tool === 'service_scan' || tool === 'full_scan') {
        template = tool;
        tool = 'nmap';
    } else if (tool === 'list_all' || tool === 'list files') {
        template = 'list_all';
        tool = 'ls';
    } else if (tool.includes('scan') && !tool.includes('nmap') && !tool.includes('sqlmap')) {
        tool = 'nmap';
        template = 'service_scan';
    } else if (tool.includes('list') && !tool.includes('ls')) {
        tool = 'ls';
        template = 'list_all';
    } else if (tool.includes('nmap')) {
        tool = 'nmap'; // Clean up stuff like "nmap tool"
    } else if (tool.includes('ffuf')) {
        tool = 'ffuf';
    } else if (tool.includes('sqlmap')) {
        tool = 'sqlmap';
    }

    // Default fallbacks if completely empty
    if (!tool) tool = 'ls';
    if (!template && tool === 'nmap') template = 'service_scan';
    if (!template && tool === 'ls') template = 'list_all';

    return {
        thought: parsed.thought || "No thought provided",
        tool: tool,
        template: template,
        confidence: parsed.confidence || 1.0
    };
  }
}
