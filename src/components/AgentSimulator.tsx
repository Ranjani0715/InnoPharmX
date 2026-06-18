/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Activity, 
  Search, 
  Scale, 
  HelpCircle, 
  AlertCircle, 
  LineChart, 
  ShieldCheck, 
  Server, 
  CheckCircle2, 
  ArrowRight 
} from "lucide-react";

interface AgentSimulatorProps {
  drugName: string;
  targetDisease: string;
}

interface AgentLog {
  id: string;
  agentName: string;
  stage: "pending" | "processing" | "done";
  message: string;
  icon: React.ReactNode;
  color: string;
}

export function AgentSimulator({ drugName, targetDisease }: AgentSimulatorProps) {
  const [logs, setLogs] = useState<AgentLog[]>([
    {
      id: "master",
      agentName: "Master Orchestrator Agent",
      stage: "processing",
      message: `Analyzing repurposing targets for ${drugName} in relation to ${targetDisease}...`,
      icon: <Activity className="h-4 w-4" />,
      color: "text-cyan-400",
    },
    {
      id: "science",
      agentName: "Scientific Evidence Agent",
      stage: "pending",
      message: "Awaiting molecular mapping pipeline request...",
      icon: <Search className="h-4 w-4" />,
      color: "text-indigo-400",
    },
    {
      id: "clinical",
      agentName: "Clinical Trials Agent",
      stage: "pending",
      message: "Checking Human clinical readiness indexes...",
      icon: <Activity className="h-4 w-4" />,
      color: "text-emerald-400",
    },
    {
      id: "patent",
      agentName: "Patent & IP Risk Agent",
      stage: "pending",
      message: "Awaiting FTO patent clearing checks...",
      icon: <Scale className="h-4 w-4" />,
      color: "text-amber-400",
    },
    {
      id: "regulatory",
      agentName: "Regulatory Intelligence Agent",
      stage: "pending",
      message: "Waiting for FDA 505(b)(2) applicability assessment...",
      icon: <ShieldCheck className="h-4 w-4" />,
      color: "text-blue-400",
    },
    {
      id: "market",
      agentName: "Market & Commercial Agent",
      stage: "pending",
      message: "Awaiting epidemiology and pricing models...",
      icon: <LineChart className="h-4 w-4" />,
      color: "text-cyan-400",
    },
    {
      id: "safety",
      agentName: "Safety & Risk Agent",
      stage: "pending",
      message: "Monitoring toxicological registry boundaries...",
      icon: <AlertCircle className="h-4 w-4" />,
      color: "text-rose-400",
    },
  ]);

  const [activeTerminalLog, setActiveTerminalLog] = useState<string>("[SYSTEM] Initiating Multi-Agent Evaluation Framework...");

  useEffect(() => {
    // Stage 1: Hand off from master to parallel agents
    const timer1 = setTimeout(() => {
      setLogs((prev) =>
        prev.map((log) => {
          if (log.id === "master") return { ...log, stage: "done", message: "Coordinating multi-agent criteria in parallel..." };
          if (log.id === "science" || log.id === "clinical") return { ...log, stage: "processing", message: "Accessing PubMed research libraries and ClinicalTrials.gov..." };
          return log;
        })
      );
      setActiveTerminalLog(`[ORCHESTRATOR] Dispatched agents in parallel. Researching molecular pathway mapping...`);
    }, 1200);

    // Stage 2: Involve Regulation and patent
    const timer2 = setTimeout(() => {
      setLogs((prev) =>
        prev.map((log) => {
          if (log.id === "science") return { ...log, stage: "done", message: "Mapped biological rationale. Kinase matching secure." };
          if (log.id === "clinical") return { ...log, stage: "processing", message: "Synthesizing trial phases and standard endpoints..." };
          if (log.id === "patent" || log.id === "regulatory") return { ...log, stage: "processing", message: "Scanning patent databases and hybrid FDA precedents..." };
          return log;
        })
      );
      setActiveTerminalLog(`[SCIENCE] Binding pathways matched. Confirmed over 24 valid biomedical links.`);
    }, 2800);

    // Stage 3: Involve safety & market
    const timer3 = setTimeout(() => {
      setLogs((prev) =>
        prev.map((log) => {
          if (log.id === "clinical") return { ...log, stage: "done", message: "Identified 8 key phase-readiness indicators." };
          if (log.id === "patent") return { ...log, stage: "done", message: "Generic FTO validated. Composition barriers evaluated." };
          if (log.id === "regulatory") return { ...log, stage: "done", message: "FDA 505(b)(2) hybrid pathway applicability confirmed." };
          if (log.id === "market" || log.id === "safety") return { ...log, stage: "processing", message: "Modeling patient segment size and drafting FAERS toxicities..." };
          return log;
        })
      );
      setActiveTerminalLog(`[REGULATORY] 505(b)(2) clinical eligibility confirms potential for expedited phase authorization.`);
    }, 4500);

    // Stage 4: Finishing up
    const timer4 = setTimeout(() => {
      setLogs((prev) =>
        prev.map((log) => {
          if (log.id === "market" || log.id === "safety") return { ...log, stage: "done", message: "Reconciled market indicators & safety boundaries." };
          return log;
        })
      );
      setActiveTerminalLog(`[SAFETY] Side-effect risk envelope calculated. High-risk profiles cataloged.`);
    }, 6200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [drugName, targetDisease]);

  return (
    <div className="bg-slate-900 text-slate-100 border border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-6 max-w-3xl mx-auto my-8 animate-fade-in text-slate-350">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="h-3 w-3 rounded-full bg-cyan-400 animate-pulse"></div>
          <div>
            <h3 className="font-display font-bold text-base text-white">
              Agentic Orchestration Grid
            </h3>
            <p className="text-xs text-slate-400 font-sans mt-1">
              Evaluating: <span className="text-cyan-400 font-mono font-semibold">{drugName}</span> for <span className="text-emerald-400 font-mono font-semibold">{targetDisease}</span>
            </p>
          </div>
        </div>
        <div className="text-[10px] text-slate-400 font-mono bg-slate-950 border border-slate-850 px-3 py-1 rounded-lg">
          <span>Active Pipeline</span>
        </div>
      </div>

      {/* Agents Status Pipeline */}
      <div className="space-y-3">
        {logs.map((log) => (
          <div 
            key={log.id} 
            className={`p-3.5 rounded-2xl flex items-center justify-between transition duration-300 border ${
              log.stage === "done" 
                ? "bg-slate-950/40 border-slate-800 text-slate-300"
                : log.stage === "processing"
                  ? "bg-cyan-950/20 border-cyan-500/20 text-white font-medium"
                  : "bg-slate-950/10 border-slate-800/40 text-slate-500"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl bg-slate-950 border border-slate-800 ${log.stage !== "pending" ? log.color : "text-slate-600"}`}>
                {log.icon}
              </div>
              <div>
                <span className={`text-xs font-bold block ${log.stage === "pending" ? "text-slate-500" : "text-white"}`}>{log.agentName}</span>
                <span className={`text-[11px] block truncate max-w-md mt-0.5 ${log.stage === "pending" ? "text-slate-650" : "text-slate-400"}`}>
                  {log.message}
                </span>
              </div>
            </div>

            <div className="flex items-center flex-none ml-2">
              {log.stage === "done" ? (
                <span className="text-[9px] text-emerald-400 bg-emerald-950/30 border border-emerald-500/20 px-2 py-0.5 rounded-md font-mono font-bold flex items-center gap-1 uppercase">
                  <CheckCircle2 className="h-3 w-3" />
                  COMPLETE
                </span>
              ) : log.stage === "processing" ? (
                <span className="text-[9px] text-cyan-400 bg-cyan-950/30 border border-cyan-500/20 px-2 py-0.5 rounded-md font-mono font-bold flex items-center gap-1.5 animate-pulse uppercase">
                  <span className="h-1.5 w-1.5 bg-cyan-400 rounded-full"></span>
                  ANALYZING
                </span>
              ) : (
                <span className="text-[9px] text-slate-500 bg-slate-950 border border-slate-850 px-2 py-0.5 rounded-md font-mono uppercase">
                  QUEUED
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Live Terminal Log footer */}
      <div className="bg-slate-950 rounded-2xl p-4 font-mono text-[11px] text-cyan-400 border border-slate-850 shadow-inner">
        <div className="flex items-center justify-between text-[10px] uppercase text-cyan-600 border-b border-slate-900 pb-2 mb-2.5 font-bold tracking-widest">
          <span>Orchestration Console Stream</span>
          <span className="animate-pulse text-cyan-450">● CONNECTED</span>
        </div>
        <div className="flex gap-2">
          <span className="text-cyan-600 select-none">&gt;&gt;</span>
          <span className="break-all text-slate-350">{activeTerminalLog}</span>
        </div>
      </div>
    </div>
  );
}
