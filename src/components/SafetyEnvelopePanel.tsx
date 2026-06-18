/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  ShieldAlert, 
  Users, 
  AlertOctagon, 
  AlertTriangle, 
  Layers, 
  Sparkles,
  RefreshCcw,
  Zap
} from "lucide-react";
import { SafetyEnvelope } from "../types";

interface SafetyEnvelopePanelProps {
  envelope: SafetyEnvelope;
}

export function SafetyEnvelopePanel({ envelope }: SafetyEnvelopePanelProps) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-5 animate-fade-in text-slate-350">
      
      {/* Title Header */}
      <div className="flex items-center gap-2.5 border-l-4 border-rose-500 pl-3">
        <ShieldAlert className="h-5 w-5 text-rose-400" />
        <h3 className="font-display font-bold text-lg text-white">
          Population Safety Envelope & Risk Boundaries
        </h3>
        <span className="text-xs text-slate-500 font-mono italic">(Regulatory Warnings)</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Column 1: Safe Age Groups */}
        <div className="border border-slate-800 rounded-xl p-4 bg-slate-950/40">
          <div className="flex items-center gap-2 text-emerald-400 mb-2.5 font-semibold text-xs uppercase tracking-wider font-mono">
            <Users className="h-4 w-4 text-emerald-400" />
            <span>Target Safe Populations</span>
          </div>
          <ul className="space-y-1.5">
            {envelope.safeAgeGroups.map((group, index) => (
              <li key={index} className="text-xs text-slate-300 flex items-center gap-2 font-medium font-sans">
                <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full"></span>
                {group}
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2: Contraindicated Drugs */}
        <div className="border border-slate-800 rounded-xl p-4 bg-slate-950/40">
          <div className="flex items-center gap-2 text-amber-400 mb-2.5 font-semibold text-xs uppercase tracking-wider font-mono">
            <AlertOctagon className="h-4 w-4 text-amber-400" />
            <span>Unsafe Drug Combinations</span>
          </div>
          <ul className="space-y-1.5">
            {envelope.unsafeCombinations.map((combo, index) => (
              <li key={index} className="text-xs text-slate-300 flex items-center gap-2 font-medium font-sans">
                <span className="h-1.5 w-1.5 bg-amber-400 rounded-full animate-pulse"></span>
                {combo}
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: High Risk Patients */}
        <div className="border border-slate-800 rounded-xl p-4 bg-slate-950/40">
          <div className="flex items-center gap-2 text-rose-400 mb-2.5 font-semibold text-xs uppercase tracking-wider font-mono">
            <AlertTriangle className="h-4 w-4 text-rose-400" />
            <span>Severe High-Risk Segments</span>
          </div>
          <ul className="space-y-2">
            {envelope.highRiskPopulations.map((pop, index) => (
              <li key={index} className="text-xs text-slate-300 flex items-center gap-2 font-medium font-sans bg-rose-500/10 border border-rose-500/20 px-2 py-1 rounded">
                <span className="h-1.5 w-1.5 bg-rose-400 rounded-full"></span>
                {pop}
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Footer Section: dosage differences */}
      <div className="bg-slate-950 border border-slate-850 rounded-2xl p-4 flex gap-4 items-start">
        <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-rose-400 flex items-center justify-center shadow-xs flex-none">
          <Zap className="h-5 w-5 animate-pulse" />
        </div>
        <div>
          <h4 className="font-display font-bold text-white text-xs uppercase tracking-widest">
            Critical Dosage Sensitivity Alert
          </h4>
          <p className="text-xs text-slate-400 font-sans mt-1.5 leading-relaxed">
            {envelope.dosageSensitivity}
          </p>
        </div>
      </div>

    </div>
  );
}
