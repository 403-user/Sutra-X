# SUTRA-X Dynamic Kali Tool Orchestration Spec (V1)

## 🎯 Objective
Design SUTRA-X so it can automatically discover installed Kali Linux tools, understand what they do by reading their native help output, and intelligently orchestrate them through AI-driven planning.

---

## 🏗️ Phase 1: The Master Knowledge Base
**File:** `/data/tools/master_tools.json`
- Stores a curated list of all possible Kali tools.
- Grouped by categories (Recon, Exploitation, Web, etc.).
- Includes static definitions and example usage.

## 📡 Phase 2: Installed Tool Discovery
**Component:** `ToolOrchestrator.ts`
- Scans `/usr/bin/` and system `$PATH` on startup.
- Matches local binaries against the Master Knowledge Base.
- Creates `installed_tools.json` dynamically for the current machine.

## 📖 Phase 3: Dynamic Help Extraction (Self-Learning)
**Logic:**
- For every installed tool, SUTRA-X runs `tool --help`.
- The first 50 lines are captured and cached in `/data/tools/tool_profiles/`.
- This ensures the AI sees **real flags** for the **exact version** of the tool you have installed.

## 🧠 Phase 4: AI Prompt Construction
**Component:** `DynamicBuilder.ts`
- Injects the "Toolbox" of installed tools into every Agent prompt.
- Includes the **Help Summary** so the AI doesn't have to guess syntax.
- Filters out any tools not found on the host system.

## 📋 Phase 5: Multi-Step Execution Planning
**Output Schema:**
```json
{
  "plan": [
    {
      "step": 1,
      "thought": "Reasoning for this action",
      "action": "full command with flags",
      "confidence": 0.95
    }
  ]
}
```

## 🔄 Phase 6: Adaptive Execution Loop
**Component:** `AgentEngine.ts`
- Executes the multi-step plan step-by-step.
- Feeds command output back into the AI immediately.
- The AI can "re-plan" or "pivot" if a command reveals new info.

---

## 🎮 Phase 8: New User Commands
- `show tools` - View detected Kali tools and categories.
- `tool help <name>` - View the cached help output SUTRA-X learned.
- `tool why <name>` - View the tool's definition and use cases.
- `refresh tools` - Force a rescan of the system binaries.

---

## ✅ Final Behavioral Result
SUTRA-X now behaves like an intelligent offensive-security operating system. It no longer "hallucinates" commands because it reads the actual manual of the tools installed on your specific machine.
