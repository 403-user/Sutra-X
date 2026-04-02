# SUTRA-X Dynamic Kali Tool Orchestration Spec

## Objective
Enable SUTRA-X to automatically discover, learn, and orchestrate the full Kali Linux tool ecosystem. The system should identify installed binaries, extract their usage instructions from help menus, and provide this "Live Toolbox" to the AI for autonomous execution.

---

## Phase 1: The Master Tool DNA
**File:** `/data/tools/master_tools.json`
Create a master registry of all common Kali tools. Each entry must have:
- `name`: Binary name (e.g., "nmap").
- `group`: Category (Recon, Web, Exploit, Passwords, etc.).
- `definition`: A one-line description of what it does.
- `typical_use`: When should an agent choose this tool?

## Phase 2: System Discovery (The First Run)
**Logic:**
1. On first launch, SUTRA-X must iterate through the `master_tools.json`.
2. For every tool, run `which <name>`.
3. If found, copy the entry to `/data/tools/installed_tools.json`.
4. Add the local path (e.g., `/usr/bin/nmap`) to the entry.

## Phase 3: Dynamic Help Extraction (Self-Learning)
**Logic:**
1. For every tool in `installed_tools.json`, execute `<tool> --help` or `<tool> -h`.
2. Capture the first 50 lines of output.
3. Use AI or Regex to extract a "Flag Summary."
4. Save this to `/data/tools/tool_profiles/<tool>.json`.
*Why:* This ensures SUTRA-X knows the syntax for the EXACT version of the tool on the user's system.

## Phase 4: Dynamic Agent Prompting
**Prompt Construction:**
When a user gives a goal, the `PromptBuilder` must:
1. Identify the current Mission Phase.
2. Inject the relevant tools from the `installed_tools` list.
3. Include the "Help Summary" for the top 3 most relevant tools.
4. Provide a strict JSON schema for the response.

## Phase 5: Structured Execution Loop
**Agent Interpretation:**
The AI must respond with a "Mission Plan":
```json
{
  "plan": [
    {
      "step": 1,
      "tool": "nmap",
      "action": "nmap -sV <target>",
      "why": "Need to identify open ports first"
    }
  ]
}
```
The `AgentEngine` will execute these in order, capturing output and feeding it back to the AI to verify if Step 2 is still the best move.

---

## Phase 6: User Commands
- `show tools`: List all detected Kali tools.
- `refresh tools`: Re-scan system binaries and re-learn help menus.
- `tool help <name>`: Show the learned syntax for a specific tool.
