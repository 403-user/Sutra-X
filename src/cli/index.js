"use strict";
/**
 * @license
 * Copyright 2026 SUTRA-X
 * SUTRA-X CLI Entry Point
 */
Object.defineProperty(exports, "__esModule", { value: true });
const toolEngine_1 = require("../execution/toolEngine");
const tools_1 = require("../execution/tools");
const metasploitTool_1 = require("../execution/metasploitTool");
const strategyEngine_1 = require("../core/strategyEngine");
const Orchestrator_1 = require("../core/Orchestrator");
const MemoryGraph_1 = require("../memory/MemoryGraph");
const ReconAgent_1 = require("../agents/ReconAgent");
const ExploitAgent_1 = require("../agents/ExploitAgent");
const PostAgent_1 = require("../agents/PostAgent");
const CredentialAgent_1 = require("../agents/CredentialAgent");
const NetworkAgent_1 = require("../agents/NetworkAgent");
const ExperimentSuite_1 = require("../core/ExperimentSuite");
async function bootstrap() {
    console.log('⚡ SUTRA-X: Autonomous Cybersecurity Research Platform');
    const toolEngine = new toolEngine_1.ToolEngine();
    toolEngine.register(new tools_1.ShellTool());
    toolEngine.register(new tools_1.NmapTool());
    toolEngine.register(new metasploitTool_1.MetasploitTool());
    const memory = new MemoryGraph_1.MemoryGraph();
    const strategy = new strategyEngine_1.StrategyEngine(process.argv[2] || 'Perform recon on target');
    // Register Specialized Agents
    const agents = {
        recon: new ReconAgent_1.ReconAgent(toolEngine, memory),
        exploit: new ExploitAgent_1.ExploitAgent(toolEngine, memory),
        post: new PostAgent_1.PostAgent(toolEngine, memory),
        credential: new CredentialAgent_1.CredentialAgent(toolEngine, memory),
        network: new NetworkAgent_1.NetworkAgent(toolEngine, memory)
    };
    const orchestrator = new Orchestrator_1.Orchestrator(strategy, agents, memory);
    const targetIp = process.argv[3] || '127.0.0.1';
    const mode = process.argv[4] || 'auto';
    if (mode === 'experiment') {
        const suite = new ExperimentSuite_1.ExperimentSuite(orchestrator);
        const result = await suite.runExperiment({
            name: "Strategy Benchmark: Path Simulation",
            strategy: "path_simulation",
            iterations: 2,
            environment: "Lab: 127.0.0.1"
        }, targetIp);
        console.log('--- SUTRA-X RESEARCH EXPERIMENT RESULT ---');
        console.log(JSON.stringify(result, null, 2));
    }
    else {
        orchestrator.setMode(mode);
        await orchestrator.run(targetIp, 6);
        const report = orchestrator.generateFinalReport();
        console.log('--- SUTRA-X FINAL MISSION REPORT ---');
        console.log(report.operatorSummary);
        console.log('\n🔬 [RESEARCH VIEW - FULL DUMP]');
        console.log(JSON.stringify(report.fullReport, null, 2));
    }
}
bootstrap().catch(err => {
    console.error('Fatal Error:', err);
});
//# sourceMappingURL=index.js.map