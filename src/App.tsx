/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { AppBadge } from "./components/AppBadge";
import { EvaluationControls, PRESET_PIPELINES } from "./components/EvaluationControls";
import { AgentSimulator } from "./components/AgentSimulator";
import { DecisionDashboard } from "./components/DecisionDashboard";
import { BentoAgentCards } from "./components/BentoAgentCards";
import { SafetyEnvelopePanel } from "./components/SafetyEnvelopePanel";
import { LearningFeedbackLoop } from "./components/LearningFeedbackLoop";
import { DrugRepurposingQuery, EvaluationResult } from "./types";
import { 
  Sparkles, 
  HelpCircle, 
  AlertCircle, 
  FileCheck, 
  Layers, 
  Dna, 
  AlertOctagon,
  RefreshCw
} from "lucide-react";

export default function App() {
  // Query Console State
  const [query, setQuery] = useState<DrugRepurposingQuery>({
    drugName: "Metformin",
    targetDisease: "Pancreatic Ductal Adenocarcinoma",
    entryMode: "drug",
    weights: {
      science: 20,
      clinical: 20,
      patent: 15,
      regulatory: 15,
      market: 15,
      safety: 15,
    },
    riskTolerance: "moderate",
    therapeuticFocus: "Systemic Pathways",
    diseaseStage: "Moderate",
    ageGroup: "Geriatric",
    targetRegion: "USA",
    targetMarket: "Global",
    priority: "Low Risk",
    dosageForm: "Tablet",
  });

  const [activeEvaluation, setActiveEvaluation] = useState<EvaluationResult | null>(null);
  const [historyList, setHistoryList] = useState<EvaluationResult[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMess, setErrorMess] = useState<string | null>(null);

  // Sync historical evaluations with server and localStorage
  useEffect(() => {
    async function loadInitialData() {
      try {
        const response = await fetch("/api/history");
        if (response.ok) {
          const serverHistory: EvaluationResult[] = await response.json();
          if (serverHistory && serverHistory.length > 0) {
            setHistoryList(serverHistory);
            setActiveEvaluation(serverHistory[0]);
          } else {
            // No history on server yet. Check localStorage or trigger our Metformin preset
            const localHistoryStr = localStorage.getItem("innopharmx_history");
            if (localHistoryStr) {
              const localHistory: EvaluationResult[] = JSON.parse(localHistoryStr);
              if (localHistory.length > 0) {
                setHistoryList(localHistory);
                setActiveEvaluation(localHistory[0]);
                // Save to server for sync purposes
                for (const item of localHistory) {
                  await fetch("/api/history", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(item),
                  });
                }
                return;
              }
            }
            
            // Trigger loading Metformin on very first startup automatically
            triggerEvaluation("Metformin", "Pancreatic Ductal Adenocarcinoma", true);
          }
        }
      } catch (err) {
        console.warn("Could not synchronize history with the backend storage:", err);
        // Fallback to local storage if API server communication has glitch
        const localHistoryStr = localStorage.getItem("innopharmx_history");
        if (localHistoryStr) {
          const localHistory: EvaluationResult[] = JSON.parse(localHistoryStr);
          if (localHistory.length > 0) {
            setHistoryList(localHistory);
            setActiveEvaluation(localHistory[0]);
          }
        }
      }
    }
    loadInitialData();
  }, []);

  // Update local storage whenever history list changes
  useEffect(() => {
    if (historyList.length > 0) {
      localStorage.setItem("innopharmx_history", JSON.stringify(historyList));
    }
  }, [historyList]);

  const triggerEvaluation = async (dName?: string, tDisease?: string, isInitial = false) => {
    setIsLoading(true);
    setErrorMess(null);

    const activeDrug = dName || query.drugName;
    const activeDisease = tDisease || query.targetDisease;

    const requestPayload = {
      drugName: activeDrug,
      targetDisease: activeDisease,
      weights: query.weights,
      riskTolerance: query.riskTolerance,
      therapeuticFocus: query.therapeuticFocus,
      entryMode: query.entryMode,
      diseaseStage: query.diseaseStage,
      ageGroup: query.ageGroup,
      targetRegion: query.targetRegion,
      targetMarket: query.targetMarket,
      priority: query.priority,
    };

    try {
      const response = await fetch("/api/evaluate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestPayload),
      });

      if (!response.ok) {
        throw new Error("Feasibility analysis pipeline encountered an engine timeout.");
      }

      const result: EvaluationResult = await response.json();
      
      // Update states
      setActiveEvaluation(result);
      
      setHistoryList((prev) => {
        const filtered = prev.filter((item) => item.id !== result.id && !(item.drugName === result.drugName && item.targetDisease === result.targetDisease));
        return [result, ...filtered];
      });

    } catch (err: any) {
      console.error(err);
      setErrorMess(err.message || "Failed to trigger decision multi-agent core.");
    } finally {
      // Create a small aesthetic delay so the simulation logs can be enjoyed fully
      setTimeout(() => {
        setIsLoading(false);
      }, 3500);
    }
  };

  const handleUpdateFeedback = async (updatedEval: EvaluationResult) => {
    setActiveEvaluation(updatedEval);
    setHistoryList((prev) => prev.map((item) => (item.id === updatedEval.id ? updatedEval : item)));

    try {
      await fetch("/api/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedEval),
      });
    } catch (err) {
      console.warn("Could not push feedback override to backend:", err);
    }
  };

  const handleSelectHistorical = (histItem: EvaluationResult) => {
    setActiveEvaluation(histItem);
    setQuery({
      drugName: histItem.drugName,
      targetDisease: histItem.targetDisease,
      entryMode: "drug",
      weights: histItem.weights,
      riskTolerance: "moderate",
      therapeuticFocus: "Systemic Pathways",
      diseaseStage: "Moderate",
      ageGroup: "Geriatric",
      targetRegion: "USA",
      targetMarket: "Global",
      priority: "Low Risk",
      dosageForm: "Tablet",
    });
  };

  const handleClearHistoryItem = async (id: string) => {
    setHistoryList((prev) => prev.filter((item) => item.id !== id));
    if (activeEvaluation && activeEvaluation.id === id) {
      setActiveEvaluation((prev) => (historyList.length > 1 ? historyList.find((item) => item.id !== id) || null : null));
    }

    try {
      await fetch("/api/history/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
    } catch (err) {
      console.warn("Could not delete from backend history:", err);
    }
  };

  // Custom standard clean print stylesheet logic
  const handlePrintDocumentation = () => {
    if (!activeEvaluation) return;
    const printContent = `
      <html>
        <head>
          <title>InnoPharmX Dossier: ${activeEvaluation.drugName} to ${activeEvaluation.targetDisease}</title>
          <style>
            body { font-family: sans-serif; color: #1e293b; padding: 40px; line-height: 1.6; }
            h1 { font-family: display, sans-serif; font-size: 28px; margin-bottom: 2px; color: #0f172a; }
            h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.1em; color: #2563eb; margin-top: 0; }
            .score-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; display: inline-block; margin: 20px 0; }
            .score-val { font-size: 36px; font-weight: bold; color: #0284c7; }
            .badge { display: inline-block; padding: 6px 12px; border-radius: 6px; font-weight: bold; border: 1px solid; margin-left: 10px; }
            .GO { background-color: #f0fdf4; color: #166534; border-color: #bbf7d0; }
            .EXPLORE { background-color: #fefbeb; color: #854d0e; border-color: #fef08a; }
            .NO-GO { background-color: #fff1f2; color: #9f1239; border-color: #fecdd3; }
            .section { border-top: 2px solid #e2e8f0; margin-top: 30px; padding-top: 15px; }
            h3 { font-size: 18px; color: #0f172a; margin-bottom: 8px; }
            ul { padding-left: 20px; }
            .evidence { font-family: monospace; font-size: 11px; color: #64748b; background: #f8fafc; padding: 8px; border-radius: 4px; display: block; margin-top: 4px; }
          </style>
        </head>
        <body>
          <h2>InnoPharmX Regulatory Dossier</h2>
          <h1>Drug Repurposing Decision Feasibility Report</h1>
          <p>Generated: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()} (Standard Live Orchestrator 2.5)</p>
          
          <div class="score-box">
            <span>Overall Feasibility Index: </span>
            <span class="score-val">${activeEvaluation.overallScore}</span>
            <span class="badge ${activeEvaluation.decision}">${activeEvaluation.decision} RECOMMENDATION</span>
          </div>

          <div class="section">
            <h3>Executive Summary</h3>
            <p>${activeEvaluation.executiveSummary}</p>
          </div>

          <div class="section">
            <h3>Molecular Action and Rationale</h3>
            <p>${activeEvaluation.repurposeRationale}</p>
          </div>

          <div class="section">
            <h3>Science Agent Assessment</h3>
            <p>Score: ${activeEvaluation.scienceAgent.score}</p>
            <p>${activeEvaluation.scienceAgent.reasoning}</p>
            <div>Evidence Citations: ${activeEvaluation.scienceAgent.evidence.map(e => `<span class="evidence">${e}</span>`).join("")}</div>
          </div>

          <div class="section">
            <h3>Clinical Readiness Status</h3>
            <p>Score: ${activeEvaluation.clinicalAgent.score}</p>
            <p>${activeEvaluation.clinicalAgent.reasoning}</p>
            <div>Evidence Citations: ${activeEvaluation.clinicalAgent.evidence.map(e => `<span class="evidence">${e}</span>`).join("")}</div>
          </div>

          <div class="section">
            <h3>Safety Envelope Restrictions</h3>
            <p><strong>Dose Sensitivity Limitation:</strong> ${activeEvaluation.safetyEnvelope.dosageSensitivity}</p>
            <p><strong>Approved Safe Cohorts:</strong> ${activeEvaluation.safetyEnvelope.safeAgeGroups.join(", ")}</p>
            <p><strong>Absolute Unstable Combinations:</strong> ${activeEvaluation.safetyEnvelope.unsafeCombinations.join(", ")}</p>
            <p><strong>Contraindicated Groups:</strong> ${activeEvaluation.safetyEnvelope.highRiskPopulations.join(", ")}</p>
          </div>
          
          <p style="margin-top: 50px; text-align: center; font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 15px;">
            InnoPharmX &copy; 2026. Confidential pharmaceutical research data. FDA compliance audit ledger.
          </p>
          <script>window.print();</script>
        </body>
      </html>
    `;
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(printContent);
      printWindow.document.close();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col">
      {/* 1. App badge (minimal app name + logo) */}
      <AppBadge />

      {/* 2. Main content segment */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        
        {/* Error notification banner if any */}
        {errorMess && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-2xl p-4 flex items-start gap-3.5 shadow-xl">
            <AlertCircle className="h-5 w-5 text-rose-400 flex-none self-center animate-pulse" />
            <div className="flex-1">
              <span className="font-semibold block text-sm text-white">Decision pipeline encountered an anomaly</span>
              <p className="text-xs text-rose-400 font-sans mt-0.5">{errorMess}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls column (span 5) */}
          <div className="lg:col-span-4 h-full">
            <EvaluationControls 
              query={query}
              setQuery={setQuery}
              onEvaluate={() => triggerEvaluation()}
              isLoading={isLoading}
            />
          </div>

          {/* Results/Simulation dynamic layout (span 8) */}
          <div className="lg:col-span-8 space-y-8">
            {isLoading ? (
              <div className="min-h-[450px] flex items-center justify-center">
                <AgentSimulator 
                  drugName={query.drugName} 
                  targetDisease={query.targetDisease} 
                />
              </div>
            ) : activeEvaluation ? (
              <>
                {/* Score and Decision radial card */}
                <DecisionDashboard 
                  evaluation={activeEvaluation}
                  onPrintDocumentation={handlePrintDocumentation}
                />

                {/* Population Safety Envelope Panel */}
                <SafetyEnvelopePanel 
                  envelope={activeEvaluation.safetyEnvelope}
                />

                {/* Specialized Multi-Agent Bento Grid */}
                <BentoAgentCards 
                  science={activeEvaluation.scienceAgent}
                  clinical={activeEvaluation.clinicalAgent}
                  patent={activeEvaluation.patentAgent}
                  regulatory={activeEvaluation.regulatoryAgent}
                  market={activeEvaluation.marketAgent}
                  safety={activeEvaluation.safetyAgent}
                />

                {/* Continuous Learning console */}
                <LearningFeedbackLoop 
                  activeEvaluation={activeEvaluation}
                  history={historyList}
                  onUpdateFeedback={handleUpdateFeedback}
                  onSelectHistorical={handleSelectHistorical}
                  onClearHistoryItem={handleClearHistoryItem}
                />
              </>
            ) : (
              /* Landing idle card */
              <div className="bg-slate-905 border border-slate-800 rounded-3xl p-10 text-center flex flex-col items-center justify-center space-y-4 shadow-2xl">
                <div className="h-14 w-14 bg-slate-950 rounded-2xl flex items-center justify-center text-cyan-400 border border-slate-800 mb-2">
                  <Dna className="h-7 w-7 animate-pulse" />
                </div>
                <h3 className="font-display font-extrabold text-white text-lg">
                  Initiate Drug Repurposing Intelligence
                </h3>
                <p className="text-xs text-slate-450 max-w-md mx-auto leading-relaxed">
                  Enter an approved pharma drug and target unmet pathology on the left console or choose an oncology, cardiology or neuro-psychiatry preset pipeline to begin feasibility studies.
                </p>
              </div>
            )}
          </div>

        </div>

      </main>

      {/* Footer copyright */}
      <footer className="border-t border-slate-900 bg-slate-900/40 py-6 text-center text-xs text-slate-500 font-mono mt-20">
        <p>InnoPharmX &copy; 2026. Custom Clinical Decision Support System. Developed under FDA Hybrid Guidance.</p>
      </footer>
    </div>
  );
}
