/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  Atom, 
  Stethoscope, 
  Scale, 
  FileCheck, 
  DollarSign, 
  HeartHandshake, 
  ExternalLink,
  BookOpen,
  Check,
  AlertTriangle
} from "lucide-react";
import { AgentReport } from "../types";

interface BentoAgentCardsProps {
  science: AgentReport;
  clinical: AgentReport;
  patent: AgentReport;
  regulatory: AgentReport;
  market: AgentReport;
  safety: AgentReport;
}

export function BentoAgentCards({ science, clinical, patent, regulatory, market, safety }: BentoAgentCardsProps) {
  
  const getScoreTheme = (score: number, mode: "text" | "bg" | "bar" | "pill" | "badge" | "border") => {
    if (score >= 80) {
      if (mode === "text") return "text-cyan-400";
      if (mode === "bg") return "bg-slate-900";
      if (mode === "bar") return "bg-cyan-450 shadow-[0_0_15px_rgba(34,211,238,0.3)]";
      if (mode === "badge") return "bg-cyan-950/40 text-cyan-400 border-cyan-500/20";
      return "border-slate-800 hover:border-cyan-500/30";
    } else if (score >= 60) {
      if (mode === "text") return "text-amber-400";
      if (mode === "bg") return "bg-slate-900";
      if (mode === "bar") return "bg-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.3)]";
      if (mode === "badge") return "bg-amber-950/40 text-amber-400 border-amber-500/20";
      return "border-slate-800 hover:border-amber-500/30";
    } else {
      if (mode === "text") return "text-rose-400";
      if (mode === "bg") return "bg-slate-900";
      if (mode === "bar") return "bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.3)]";
      if (mode === "badge") return "bg-rose-950/40 text-rose-400 border-rose-500/20";
      return "border-slate-800 hover:border-rose-500/30";
    }
  };

  const agentsList = [
    {
      id: "science",
      title: "Scientific Evidence Agent",
      score: science.score,
      status: science.status,
      reasoning: science.reasoning,
      evidence: science.evidence,
      icon: <Atom className="h-5 w-5 text-indigo-400" />,
      tagline: "Biological pathway and kinase validation",
      layoutSpan: "md:col-span-8", // Larger card
    },
    {
      id: "clinical",
      title: "Clinical Trials Agent",
      score: clinical.score,
      status: clinical.status,
      reasoning: clinical.reasoning,
      evidence: clinical.evidence,
      icon: <Stethoscope className="h-5 w-5 text-emerald-400" />,
      tagline: "Human trials and feasibility registries",
      layoutSpan: "md:col-span-4",
    },
    {
      id: "patent",
      title: "Patent & IP risk Agent",
      score: patent.score,
      status: patent.status,
      reasoning: patent.reasoning,
      evidence: patent.evidence,
      icon: <Scale className="h-5 w-5 text-amber-400" />,
      tagline: "Orange Book freedom-to-operate parameters",
      layoutSpan: "md:col-span-4",
    },
    {
      id: "regulatory",
      title: "Regulatory Intelligence Agent",
      score: regulatory.score,
      status: regulatory.status,
      reasoning: regulatory.reasoning,
      evidence: regulatory.evidence,
      icon: <FileCheck className="h-5 w-5 text-blue-400" />,
      tagline: "FDA 505(b)(2) hybrid path eligibility",
      layoutSpan: "md:col-span-4",
    },
    {
      id: "market",
      title: "Market & Commercial Agent",
      score: market.score,
      status: market.status,
      reasoning: market.reasoning,
      evidence: market.evidence,
      icon: <DollarSign className="h-5 w-5 text-cyan-400" />,
      tagline: "Epidemiological sizing and pricing models",
      layoutSpan: "md:col-span-4",
    },
    {
      id: "safety",
      title: "Safety & Risk Agent",
      score: safety.score,
      status: safety.status,
      reasoning: safety.reasoning,
      evidence: safety.evidence,
      icon: <HeartHandshake className="h-5 w-5 text-rose-400" />,
      tagline: "Toxicity parameters and FAERS database tracking",
      layoutSpan: "md:col-span-12", // Takes full width of the bottom block
    },
  ];

  return (
    <div className="space-y-4">
      {/* Bento Section Header */}
      <div className="flex items-center gap-2.5 border-l-4 border-cyan-500 pl-3">
        <h3 className="font-display font-bold text-lg text-white">
          Decentralized Multi-Agent Criteria Reports
        </h3>
        <span className="text-xs text-slate-500 font-mono italic">(Parallel outputs)</span>
      </div>

      {/* Bento Grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {agentsList.map((agent) => {
          const borderTheme = getScoreTheme(agent.score, "border");
          const bgTheme = getScoreTheme(agent.score, "bg");
          const textTheme = getScoreTheme(agent.score, "text");
          const barTheme = getScoreTheme(agent.score, "bar");
          const pillTheme = getScoreTheme(agent.score, "badge");

          return (
            <div
              key={agent.id}
              className={`border rounded-3xl p-5 sm:p-6 transition duration-200 flex flex-col justify-between space-y-4.5 shadow-2xl ${bgTheme} ${borderTheme} ${agent.layoutSpan}`}
            >
              {/* Header block inside Bento */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-slate-950 p-2.5 rounded-xl shadow-xs border border-slate-800/80 flex items-center justify-center">
                    {agent.icon}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-white text-sm">
                      {agent.title}
                    </h4>
                    <p className="text-[10px] text-slate-450 font-sans font-medium">
                      {agent.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-end text-right">
                  <div className="flex items-baseline gap-1">
                    <span className="font-display font-extrabold text-white text-xl">
                      {agent.score}
                    </span>
                    <span className="text-[10px] text-slate-500 font-semibold uppercase">/100</span>
                  </div>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-md border font-mono font-bold uppercase mt-1 ${pillTheme}`}>
                    {agent.status}
                  </span>
                </div>
              </div>

              {/* Progress track bar */}
              <div className="w-full bg-slate-950 border border-slate-900 h-2 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${barTheme}`}
                  style={{ width: `${agent.score}%` }}
                ></div>
              </div>

              {/* Reasoning Text Block */}
              <div className="flex-1">
                <p className="text-xs text-slate-300 leading-relaxed font-sans first-letter:capitalize">
                  {agent.reasoning}
                </p>
              </div>

              {/* Citations evidence list */}
              {agent.evidence && agent.evidence.length > 0 && (
                <div className="border-t border-slate-800/80 pt-3.5 mt-2 space-y-1.5">
                  <span className="text-[9px] uppercase font-bold text-slate-500 tracking-widest flex items-center gap-1 font-mono">
                    <BookOpen className="h-3 w-3 text-cyan-500" />
                    Source Verification Links
                  </span>
                  <div className="space-y-1 bg-slate-950 rounded-xl p-2.5 border border-slate-800/50">
                    {agent.evidence.map((cit, cIndex) => (
                      <div 
                        key={cIndex} 
                        className="text-[10px] text-slate-400 font-mono font-medium flex items-start gap-1.5 leading-relaxed truncate hover:text-cyan-400 transition"
                      >
                        <span className="text-cyan-500 text-xs leading-none select-none">&#8226;</span>
                        <span className="truncate flex-1">{cit}</span>
                        <ExternalLink className="h-2.5 w-2.5 text-slate-500 opacity-0 group-hover:opacity-100 flex-none self-center" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          );
        })}
      </div>
    </div>
  );
}
