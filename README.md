# SUTRA-X: Autonomous Cybersecurity Console

SUTRA-X is a next-generation, AI-driven interactive console designed for automated security research and penetration testing. It leverages the official Google Gemini infrastructure to provide high-level strategic reasoning while orchestrating industry-standard tools like Nmap and Metasploit.

## 🚀 Key Features

*   **Autonomous Agent Engine:** Simply define a goal, and the agent orchestrates the entire mission from reconnaissance to exploitation.
*   **Official Gemini Integration:** Uses the authentic Google Gemini CLI identity for high-performance, low-latency reasoning.
*   **Interactive REPL:** A powerful command-line interface with autocomplete, colorful feedback, and real-time mission monitoring.
*   **Zero-Config OAuth:** Seamless "Login with Google" flow that automatically captures credentials and provisions necessary APIs.
*   **Tool Orchestration:** Built-in support for Nmap, Metasploit, and custom Shell tools.

## 📋 Prerequisites

*   **Node.js:** v18.0.0 or higher.
*   **TypeScript:** Installed via npm.
*   **System Tools:** (Optional but recommended) `nmap`, `msfconsole`.

## 🛠️ Installation

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/your-repo/sutra-x.git
    cd sutra-x
    ```

2.  **Build and Install:**
    The project includes a robust Makefile for one-command installation.
    ```bash
    make install
    ```
    *This will install dependencies, compile the TypeScript source, and link the `sutra-x` command to your system path.*

## 🔐 Authentication

SUTRA-X supports two ways to connect to the Gemini brain:

### Option 1: Google OAuth (Recommended)
This uses the official Google Cloud infrastructure. No API key is required.
1. Run `sutra-x`.
2. Type `login google`.
3. Follow the browser prompt to authorize. The system will automatically capture your session.

### Option 2: API Key
If you prefer using a direct API Key from Google AI Studio:
```bash
export GEMINI_API_KEY=your_api_key_here
sutra-x
```

## 🎮 Usage

Start the console by simply typing:
```bash
sutra-x
```

### Common Commands

| Command | Description |
| :--- | :--- |
| `agent start "goal"` | Launch an autonomous mission (e.g., "scan 127.0.0.1 for vulnerabilities") |
| `login <provider>` | Authenticate with a provider (google, openai, etc.) |
| `show models` | List all available and authenticated AI models |
| `help` | Display all available terminal commands |

### Example Mission
```bash
┌──(sutra-x)
└─> agent start "identify open ports on 192.168.1.1 and check for outdated services"
```

## 📂 Project Structure

*   `src/core/`: The AI kernel and provider adapters.
*   `src/agents/`: specialized logic for Recon, Exploit, and Post-Exploitation.
*   `src/execution/`: low-level tool drivers (Nmap, Metasploit RPC).
*   `src/repl/`: The interactive console implementation.

## ⚖️ License

Copyright 2026 SUTRA-X. All rights reserved. For educational and authorized security testing purposes only.
# sutra-x
# sutra-x
