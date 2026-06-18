/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Sliders, 
  HelpCircle, 
  ChevronRight, 
  Sparkles, 
  RefreshCw, 
  TrendingUp, 
  Activity, 
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  MapPin,
  Clock,
  Briefcase,
  Layers,
  Search,
  Filter
} from "lucide-react";
import { EntryMode, DrugRepurposingQuery, AgentWeights } from "../types";

interface EvaluationControlsProps {
  query: DrugRepurposingQuery;
  setQuery: React.Dispatch<React.SetStateAction<DrugRepurposingQuery>>;
  onEvaluate: () => void;
  isLoading: boolean;
}

export const PRESET_PIPELINES = [
  {
    title: "Metformin in Oncology",
    drugName: "Metformin",
    targetDisease: "Pancreatic Ductal Adenocarcinoma",
    description: "Biguanide diabetes drug evaluated for AMPK-induced tumor mTOR inhibition.",
    weights: { science: 25, clinical: 20, patent: 10, regulatory: 15, market: 15, safety: 15 }
  },
  {
    title: "Sildenafil in Cardiology",
    drugName: "Sildenafil",
    targetDisease: "Pulmonary Arterial Hypertension",
    description: "Systemic vasodilator repurposed to selectively release pulmonary beds via PDE-5.",
    weights: { science: 20, clinical: 25, patent: 10, regulatory: 15, market: 15, safety: 15 }
  },
  {
    title: "Ketamine in Neuropsychiatry",
    drugName: "Ketamine",
    targetDisease: "Treatment-Resistant Depression",
    description: "Dissociative anesthetic delivering rapid dendritic synaptogenesis via NMDA block.",
    weights: { science: 15, clinical: 25, patent: 15, regulatory: 15, market: 15, safety: 15 }
  }
];

export function EvaluationControls({ query, setQuery, onEvaluate, isLoading }: EvaluationControlsProps) {
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);

  const handleWeightChange = (key: keyof AgentWeights, val: number) => {
    setQuery((prev) => ({
      ...prev,
      weights: {
        ...prev.weights,
        [key]: val,
      },
    }));
  };

  const loadPreset = (preset: typeof PRESET_PIPELINES[number]) => {
    setQuery({
      drugName: preset.drugName,
      targetDisease: preset.targetDisease,
      entryMode: "drug",
      weights: preset.weights,
      riskTolerance: "moderate",
      therapeuticFocus: "Systemic Pathways",
      diseaseStage: "Moderate",
      ageGroup: "Adult",
      targetRegion: "USA",
      targetMarket: "Global",
      priority: "Fast Approval",
      dosageForm: "Tablet",
    });
  };

  const setEntryModeAndReset = (mode: EntryMode) => {
    setQuery((prev) => ({
      ...prev,
      entryMode: mode,
      // Clear secondary fields to enable clean separate discovery directions
      drugName: mode === "disease" ? "" : (prev.drugName || "Metformin"),
      targetDisease: mode === "drug" ? "" : (prev.targetDisease || "Alzheimer's Disease"),
      // Set sensible defaults representing the options wanted
      diseaseStage: prev.diseaseStage || "Moderate",
      ageGroup: prev.ageGroup || "Geriatric",
      targetRegion: prev.targetRegion || "USA",
      targetMarket: prev.targetMarket || "Global",
      priority: mode === "disease" ? "Low Risk" : "Fast Approval",
      dosageForm: prev.dosageForm || "Tablet",
    }));
  };

  const totalWeights = Object.values(query.weights).reduce((a, b) => a + b, 0);

  const isFormValid = query.entryMode === "disease" 
    ? !!query.targetDisease.trim() 
    : !!query.drugName.trim();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden flex flex-col h-full text-slate-300 shadow-2xl">
      {/* Platform Title Bar */}
      <div className="p-4 border-b border-slate-800 bg-slate-950/60 flex justify-between items-center text-slate-200">
        <div className="flex items-center gap-2.5">
          <Sliders className="h-5 w-5 text-cyan-400" />
          <h2 className="font-display font-semibold text-white text-sm tracking-tight sm:text-base">
            Repurposing Query Console
          </h2>
        </div>
        <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest bg-slate-950/80 px-2 py-0.5 rounded border border-slate-800">
          Agent Strategy
        </span>
      </div>

      <div className="p-5 flex-1 overflow-y-auto space-y-6">
        
        {/* RECOMMENDED DEMO PRESETS */}
        <div>
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2.5">
            Select Live Presets (FDA Approved)
          </label>
          <div className="grid grid-cols-1 gap-2">
            {PRESET_PIPELINES.map((preset, index) => {
              const isActive = 
                query.drugName.toLowerCase() === preset.drugName.toLowerCase() &&
                query.targetDisease.toLowerCase() === preset.targetDisease.toLowerCase();

              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => loadPreset(preset)}
                  className={`text-left p-2.5 rounded-xl border text-xs transition duration-150 flex flex-col gap-1 focus:outline-hidden ${
                    isActive 
                      ? "border-cyan-500 bg-cyan-950/20 text-cyan-400" 
                      : "border-slate-800 hover:border-slate-700 bg-slate-950/20 text-slate-400 hover:text-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className={`font-semibold flex items-center gap-1 ${isActive ? "text-cyan-300" : "text-slate-300"}`}>
                      <Sparkles className="h-3 w-3 text-cyan-400 fill-cyan-400/20" />
                      {preset.title}
                    </span>
                    <span className="text-[9px] bg-slate-900 border border-slate-800 text-slate-400 px-1.5 py-0.2 rounded font-mono">
                      {preset.drugName}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 line-clamp-1">
                    {preset.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* SEARCH TYPE TOGGLE */}
        <div className="pt-2 border-t border-slate-800">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2.5">
            Search Type
          </label>
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 border border-slate-800 rounded-xl">
            <button
              onClick={() => setEntryModeAndReset("disease")}
              className={`py-2 text-[11px] font-bold rounded-lg transition duration-200 flex items-center justify-center gap-1 ${
                query.entryMode === "disease"
                  ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/15"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${query.entryMode === "disease" ? "bg-slate-950" : "border border-slate-600 bg-transparent"}`} />
              Disease → Drug Discovery
            </button>
            <button
              onClick={() => setEntryModeAndReset("drug")}
              className={`py-2 text-[11px] font-bold rounded-lg transition duration-200 flex items-center justify-center gap-1 ${
                query.entryMode === "drug"
                  ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/15"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/50"
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${query.entryMode === "drug" ? "bg-slate-950" : "border border-slate-600 bg-transparent"}`} />
              Drug → Disease Discovery
            </button>
          </div>
        </div>

        {/* ACTIVE FORM */}
        <div className="space-y-4 pt-1">
          {query.entryMode === "disease" ? (
            /* Option 1: Disease-Based Search Form */
            <div className="space-y-4">
              {/* Disease Name Mandate */}
              <div>
                <label htmlFor="diseaseInput" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Disease Name <span className="text-cyan-400 font-bold">*</span>
                </label>
                <input
                  id="diseaseInput"
                  type="text"
                  className="w-full text-xs bg-slate-950 border border-slate-800 text-white rounded-xl px-3 py-2.5 focus:outline-hidden focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 font-medium placeholder-slate-600"
                  placeholder="e.g., Alzheimer's Disease, Parkinson's Disease..."
                  value={query.targetDisease}
                  onChange={(e) => setQuery(prev => ({ ...prev, targetDisease: e.target.value }))}
                />
              </div>

              {/* Responsive Filter Grid */}
              <div className="grid grid-cols-2 gap-3">
                {/* Age group filter */}
                <div>
                  <label htmlFor="ageGroupSelect" className="block text-[10px] text-slate-450 font-medium mb-1">
                    Age Group
                  </label>
                  <select
                    id="ageGroupSelect"
                    className="w-full text-[11px] bg-slate-950 border border-slate-800 text-slate-300 rounded-lg p-2.5 focus:outline-hidden focus:border-cyan-500 cursor-pointer"
                    value={query.ageGroup || ""}
                    onChange={(e) => setQuery(prev => ({ ...prev, ageGroup: e.target.value as any }))}
                  >
                    <option value="Pediatric">Pediatric</option>
                    <option value="Adult">Adult</option>
                    <option value="Geriatric">Geriatric</option>
                  </select>
                </div>

                {/* Disease Stage filter */}
                <div>
                  <label htmlFor="stageSelect" className="block text-[10px] text-slate-450 font-medium mb-1">
                    Disease Stage
                  </label>
                  <select
                    id="stageSelect"
                    className="w-full text-[11px] bg-slate-950 border border-slate-800 text-slate-300 rounded-lg p-2.5 focus:outline-hidden focus:border-cyan-500 cursor-pointer"
                    value={query.diseaseStage || ""}
                    onChange={(e) => setQuery(prev => ({ ...prev, diseaseStage: e.target.value as any }))}
                  >
                    <option value="Early">Early</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>

                {/* Target Region filter */}
                <div>
                  <label htmlFor="regionSelect" className="block text-[10px] text-slate-450 font-medium mb-1">
                    Target Region
                  </label>
                  <select
                    id="regionSelect"
                    className="w-full text-[11px] bg-slate-950 border border-slate-800 text-slate-300 rounded-lg p-2.5 focus:outline-hidden focus:border-cyan-500 cursor-pointer"
                    value={query.targetRegion || ""}
                    onChange={(e) => setQuery(prev => ({ ...prev, targetRegion: e.target.value as any }))}
                  >
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="Europe">Europe</option>
                    <option value="Global">Global</option>
                  </select>
                </div>

                {/* Priority filter */}
                <div>
                  <label htmlFor="diseasePrioritySelect" className="block text-[10px] text-slate-450 font-medium mb-1">
                    Strategic Priority
                  </label>
                  <select
                    id="diseasePrioritySelect"
                    className="w-full text-[11px] bg-slate-950 border border-slate-800 text-slate-300 rounded-lg p-2.5 focus:outline-hidden focus:border-cyan-500 cursor-pointer"
                    value={query.priority || ""}
                    onChange={(e) => setQuery(prev => ({ ...prev, priority: e.target.value as any }))}
                  >
                    <option value="Speed">Speed</option>
                    <option value="Low Risk">Low Risk</option>
                    <option value="High Revenue">High Revenue</option>
                  </select>
                </div>
              </div>
            </div>
          ) : (
            /* Option 2: Drug-Based Search Form */
            <div className="space-y-4">
              {/* Drug Name Mandate */}
              <div>
                <label htmlFor="drugInput" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Drug Name <span className="text-cyan-400 font-bold">*</span>
                </label>
                <input
                  id="drugInput"
                  type="text"
                  className="w-full text-xs bg-slate-950 border border-slate-800 text-white rounded-xl px-3 py-2.5 focus:outline-hidden focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 font-medium placeholder-slate-600"
                  placeholder="e.g., Aspirin, Metformin, Sildenafil..."
                  value={query.drugName}
                  onChange={(e) => setQuery(prev => ({ ...prev, drugName: e.target.value }))}
                />
              </div>

              {/* Target market & dosage & priority selection */}
              <div className="grid grid-cols-2 gap-3">
                {/* Dosage Form */}
                <div>
                  <label htmlFor="dosageSelect" className="block text-[10px] text-slate-450 font-medium mb-1">
                    Dosage Form
                  </label>
                  <select
                    id="dosageSelect"
                    className="w-full text-[11px] bg-slate-950 border border-slate-800 text-slate-300 rounded-lg p-2.5 focus:outline-hidden focus:border-cyan-500 cursor-pointer"
                    value={query.dosageForm || ""}
                    onChange={(e) => setQuery(prev => ({ ...prev, dosageForm: e.target.value as any }))}
                  >
                    <option value="Tablet">Tablet</option>
                    <option value="Injection">Injection</option>
                    <option value="Capsule">Capsule</option>
                  </select>
                </div>

                {/* Target Geography */}
                <div>
                  <label htmlFor="marketSelect" className="block text-[10px] text-slate-450 font-medium mb-1">
                    Target Geography
                  </label>
                  <select
                    id="marketSelect"
                    className="w-full text-[11px] bg-slate-950 border border-slate-800 text-slate-300 rounded-lg p-2.5 focus:outline-hidden focus:border-cyan-500 cursor-pointer"
                    value={query.targetMarket || ""}
                    onChange={(e) => setQuery(prev => ({ ...prev, targetMarket: e.target.value as any }))}
                  >
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="Europe">Europe</option>
                    <option value="Global">Global</option>
                  </select>
                </div>

                {/* Strategic Priority */}
                <div className="col-span-2">
                  <label htmlFor="drugPrioritySelect" className="block text-[10px] text-slate-450 font-medium mb-1">
                    Company Strategy Focus
                  </label>
                  <select
                    id="drugPrioritySelect"
                    className="w-full text-[11px] bg-slate-950 border border-slate-800 text-slate-300 rounded-lg p-2.5 focus:outline-hidden focus:border-cyan-500 cursor-pointer"
                    value={query.priority || ""}
                    onChange={(e) => setQuery(prev => ({ ...prev, priority: e.target.value as any }))}
                  >
                    <option value="Fast Approval">Fast Approval</option>
                    <option value="Maximum Revenue">Maximum Revenue</option>
                    <option value="Rare Disease Focus">Rare Disease Focus</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ACCORDION COLLAPSIBLE WEIGHTS (MCDM) & RISK */}
        <div className="border-t border-slate-800 pt-3">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center justify-between w-full py-1 text-xs text-slate-400 hover:text-white transition font-medium focus:outline-hidden"
          >
            <span className="flex items-center gap-1.5">
              <Filter className="h-3.5 w-3.5 text-cyan-400" />
              Advanced Weights & Alignment Settings
            </span>
            {showAdvanced ? (
              <ChevronUp className="h-4 w-4 text-slate-500" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-500" />
            )}
          </button>

          {showAdvanced && (
            <div className="mt-4 space-y-4 animate-fadeIn">
              {/* Dynamic weighting panel */}
              <div className="p-3 bg-slate-950/40 rounded-xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-slate-450 uppercase tracking-widest">
                    MCDM Weights (Scale 5-30)
                  </span>
                  <span className="text-[9px] bg-cyan-950/60 text-cyan-400 px-1.5 py-0.2 rounded font-mono border border-cyan-950">
                    Total: {totalWeights}
                  </span>
                </div>

                <div className="space-y-3">
                  {(Object.keys(query.weights) as Array<keyof AgentWeights>).map((key) => (
                    <div key={key} className="space-y-1">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-slate-400 capitalize">
                          {key === "science" && "🧪 Bio-Science Evidence"}
                          {key === "clinical" && "🩺 Clinical Readiness"}
                          {key === "patent" && "⚖️ Patent & IP Risks"}
                          {key === "regulatory" && "📋 Regulatory Pathways"}
                          {key === "market" && "📈 Market Viability"}
                          {key === "safety" && "🛡️ Safety Envelope"}
                        </span>
                        <span className="font-mono text-cyan-400 font-bold">
                          {query.weights[key]}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="30"
                        step="5"
                        className="w-full h-1 bg-slate-900 border border-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                        value={query.weights[key]}
                        onChange={(e) => handleWeightChange(key, parseInt(e.target.value))}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* General inputs */}
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label htmlFor="riskSelect" className="block text-[10px] text-slate-450 font-semibold uppercase tracking-wider mb-1">
                    Risk Tolerance Thresholds
                  </label>
                  <select
                    id="riskSelect"
                    className="w-full text-xs bg-slate-950 border border-slate-800 text-slate-300 rounded-lg p-2.5 focus:outline-hidden focus:border-cyan-500 cursor-pointer"
                    value={query.riskTolerance}
                    onChange={(e) => setQuery(prev => ({ ...prev, riskTolerance: e.target.value as any }))}
                  >
                    <option value="conservative">Conservative (Safety / FTO Centered)</option>
                    <option value="moderate">Moderate Balanced</option>
                    <option value="aggressive">Aggressive (High Yield / Clinical Priority)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="focusInput" className="block text-[10px] text-slate-450 font-semibold uppercase tracking-wider mb-1">
                    Therapeutic Specialty Focus
                  </label>
                  <input
                    id="focusInput"
                    type="text"
                    className="w-full text-xs bg-slate-950 border border-slate-800 text-slate-300 rounded-lg px-2.5 py-2.5 focus:outline-hidden focus:border-cyan-500"
                    placeholder="e.g., Oncology, Neuropsychiatry, CNS..."
                    value={query.therapeuticFocus}
                    onChange={(e) => setQuery(prev => ({ ...prev, therapeuticFocus: e.target.value }))}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* ACTION TRIGGERS */}
      <div className="p-4 bg-slate-950 border-t border-slate-800">
        <button
          onClick={onEvaluate}
          disabled={isLoading || !isFormValid}
          className="w-full bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 disabled:from-slate-800 disabled:to-slate-850 disabled:cursor-not-allowed text-white font-bold text-xs py-3 rounded-xl transition duration-150 flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/5 cursor-pointer"
        >
          {isLoading ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin text-cyan-400" />
              Agent Core Running...
            </>
          ) : (
            <>
              <Search className="h-4 w-4 text-cyan-300" />
              Evaluate Discovery Feasibility
            </>
          )}
        </button>
      </div>
    </div>
  );
}
