/**
 * @license
 * Copyright 2026 SUTRA-X
 * Tool-Specific Contextual Templates - Blueprint Complete
 */

export const TOOL_TEMPLATES: Record<string, string> = {
  "nmap": `
TOOL: nmap (Port Scanner)
USE: nmap -sV -sC <target>
GOAL: Identify open ports and service versions.
  `,
  "ffuf": `
TOOL: ffuf (Fuzzer)
USE: ffuf -u http://<target>/FUZZ -w wordlist.txt
GOAL: Find hidden files/directories.
  `,
  "sqlmap": `
TOOL: sqlmap (SQL Injection)
USE: sqlmap -u <url> --batch
GOAL: Detect and exploit SQL vulnerabilities.
  `,
  "httpx": `
TOOL: httpx (HTTP Prober)
USE: httpx -u <url> -status-code -title
GOAL: Confirm web servers and check status.
  `,
  "subfinder": `
TOOL: subfinder (Subdomain Discovery)
USE: subfinder -d <domain>
GOAL: Map the subdomain attack surface.
  `,
  "ls": `
TOOL: ls (File Lister)
USE: ls -la
GOAL: See local filesystem structure.
  `,
  "curl": `
TOOL: curl (Web Client)
USE: curl -I <url>
GOAL: Inspect HTTP headers and server info.
  `
};

export const AVAILABLE_TOOLS_LIST = "nmap, ffuf, sqlmap, httpx, subfinder, ls, curl, shell, setg, loot, workspace";
