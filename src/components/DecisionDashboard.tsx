/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  CheckCircle, 
  HelpCircle, 
  XCircle, 
  ArrowRight, 
  FileText, 
  Calendar, 
  Settings, 
  Info,
  Layers,
  Dna
} from "lucide-react";
import { EvaluationResult } from "../types";

interface DecisionDashboardProps {
  evaluation: EvaluationResult;
  onPrintDocumentation: () => void;
}

export function DecisionDashboard({ evaluation, onPrintDocumentation }: DecisionDashboardProps) {
  const getDecisionBadge = (decision: "GO" | "EXPLORE" | "NO-GO") => {
    switch (decision) {
      case "GO":
        return {
          bg: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
          text: "GO / REPURPOSE FEASIBLE",
          desc: "Strong clinical/molecular pathway alignment. Low IP barrier and highly manageable safety profile. Enter preclinical validation phase.",
          icon: <CheckCircle className="h-6 w-6 text-emerald-400 animate-bounce" />,
          colorTheme: "emerald"
        };
      case "EXPLORE":
        return {
          bg: "bg-amber-500/10 border-amber-500/20 text-amber-400",
          text: "EXPLORE / HIGH POTENTIAL",
          desc: "Modest core indices but outstanding therapeutic merit. Requires focused combination formulation or clinical sub-group selection.",
          icon: <HelpCircle className="h-6 w-6 text-amber-400 animate-pulse" />,
          colorTheme: "amber"
        };
      case "NO-GO":
        return {
          bg: "bg-rose-500/10 border-rose-500/20 text-rose-400",
          text: "NO-GO / HIGH RISK DETECTED",
          desc: "Severe toxicological blocks, robust composition patent claims, or critical negative pathway overlap. Halted during preliminary filtering.",
          icon: <XCircle className="h-6 w-6 text-rose-400" />,
          colorTheme: "rose"
        };
      default:
        return {
          bg: "bg-slate-800/50 border-slate-700/50 text-slate-300",
          text: "PENDING EVALUATION",
          desc: "Multi-agent engine is idling.",
          icon: <Settings className="h-6 w-6 text-slate-400 animate-spin" />,
          colorTheme: "slate"
        };
    }
  };

  const badgeProps = getDecisionBadge(evaluation.decision);

  // Score circular indicator color mapping
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-cyan-400 stroke-cyan-400";
    if (score >= 60) return "text-amber-400 stroke-amber-400";
    return "text-rose-400 stroke-rose-400";
  };

  // Convert aggregate score to circle circumference (r = 52, perimeter = ~326)
  const strokeDashoffset = 326.7 * (1 - evaluation.overallScore / 100);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-7 animate-fade-in text-slate-300">
      
      {/* Title & Date Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono font-bold uppercase tracking-wider">
            <Layers className="h-3.5 w-3.5" />
            <span>Aggregate Feasibility Indices</span>
          </div>
          <h3 className="font-display font-bold text-2xl text-white mt-1">
            {evaluation.drugName} <span className="text-slate-500 font-sans text-xl">&rarr;</span> {evaluation.targetDisease}
          </h3>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400 font-mono bg-slate-950 border border-slate-800 px-3 py-2 rounded-xl w-fit">
          <Calendar className="h-3.5 w-3.5 text-cyan-400" />
          <span>{new Date(evaluation.timestamp).toLocaleString()}</span>
        </div>
      </div>

      {/* Main Score and Decision Segment */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        
        {/* Circle Gauge column */}
        <div className="md:col-span-4 flex flex-col items-center justify-center border-r border-slate-800 pr-2">
          <div className="relative h-32 w-32 flex items-center justify-center">
            {/* Background ring */}
            <svg className="absolute inset-0 transform -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="52"
                className="stroke-slate-950 fill-none"
                strokeWidth="8"
              />
              {/* Foreground progress path */}
              <circle
                cx="60"
                cy="60"
                r="52"
                className={`fill-none transition-all duration-1000 ease-out ${getScoreColor(evaluation.overallScore)}`}
                strokeWidth="8"
                strokeDasharray="326.7"
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            {/* Text inside */}
            <div className="text-center z-10">
              <span className="font-display font-extrabold text-4xl text-white leading-none">
                {evaluation.overallScore}<span className="text-lg text-cyan-400">%</span>
              </span>
              <span className="text-[9px] text-slate-500 uppercase tracking-widest block font-bold font-mono mt-1">
                Consensus
              </span>
            </div>
          </div>
          
          <span className="text-[10px] text-slate-500 font-mono mt-3.5 text-center bg-slate-950/50 border border-slate-800 px-2.5 py-0.5 rounded">
            Weighed MCDM Logic
          </span>
        </div>

        {/* Decision Badge and Action Description */}
        <div className="md:col-span-8 space-y-4">
          <div className={`border p-4.5 rounded-2xl flex flex-col sm:flex-row items-start gap-4 transition duration-300 ${badgeProps.bg}`}>
            <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 shadow-sm flex-none">
              {badgeProps.icon}
            </div>
            <div>
              <h4 className="font-display font-extrabold text-base tracking-wide uppercase text-white">
                {badgeProps.text}
              </h4>
              <p className="text-xs text-slate-300 font-sans mt-2 leading-relaxed">
                {badgeProps.desc}
              </p>
            </div>
          </div>

          <div className="flex gap-2 flex-wrap sm:flex-nowrap">
            <button
              onClick={onPrintDocumentation}
              className="flex-1 bg-slate-950 hover:bg-slate-800/80 text-white font-semibold text-xs px-4 py-3 rounded-xl flex items-center justify-center gap-2.5 transition duration-150 shadow-sm border border-slate-850 cursor-pointer"
            >
              <FileText className="h-4 w-4 text-cyan-400" />
              <span>Print FDA-Ready Dossier</span>
            </button>
          </div>
        </div>
      </div>

      {/* Explanatory Summaries details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-800">
        
        {/* Executive summary block */}
        <div className="bg-slate-950/60 rounded-2xl p-5 border border-slate-800">
          <h4 className="font-display font-semibold text-white text-sm flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400"></span>
            Management Executive Summary
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed font-sans mt-3">
            {evaluation.executiveSummary}
          </p>
        </div>

        {/* Scientific rationale block */}
        <div className="bg-slate-950/60 rounded-2xl p-5 border border-slate-800">
          <h4 className="font-display font-semibold text-white text-sm flex items-center gap-2">
            <Dna className="h-4 w-4 text-cyan-400 animate-pulse" />
            Molecular Pathway & Action Rationale
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed font-sans mt-3">
            {evaluation.repurposeRationale}
          </p>
        </div>
      </div>

    </div>
  );
}
