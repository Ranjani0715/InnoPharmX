/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  HeartHandshake, 
  Star, 
  Check, 
  Undo, 
  Trash2, 
  History, 
  ArrowRight,
  HelpCircle,
  MessageSquare
} from "lucide-react";
import { EvaluationResult } from "../types";

interface LearningFeedbackLoopProps {
  activeEvaluation: EvaluationResult;
  history: EvaluationResult[];
  onUpdateFeedback: (evaluation: EvaluationResult) => void;
  onSelectHistorical: (evaluation: EvaluationResult) => void;
  onClearHistoryItem: (id: string) => void;
}

export function LearningFeedbackLoop({
  activeEvaluation,
  history,
  onUpdateFeedback,
  onSelectHistorical,
  onClearHistoryItem
}: LearningFeedbackLoopProps) {
  const [rating, setRating] = useState<number>(activeEvaluation.userFeedback?.rating || 4);
  const [overrideDecision, setOverrideDecision] = useState<"GO" | "EXPLORE" | "NO-GO" | "">((activeEvaluation.userFeedback?.overrideDecision as any) || "");
  const [comment, setComment] = useState<string>(activeEvaluation.userFeedback?.comment || "");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedEval: EvaluationResult = {
      ...activeEvaluation,
      userFeedback: {
        rating,
        overrideDecision,
        comment
      },
      // Modify original decision if explicitly overrode
      decision: overrideDecision ? (overrideDecision as any) : activeEvaluation.decision
    };
    onUpdateFeedback(updatedEval);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      
      {/* Column 1: Learning Loop Input */}
      <div className="md:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col justify-between h-full text-slate-300">
        <div>
          <div className="flex items-center gap-2 border-l-4 border-cyan-500 pl-3 mb-4">
            <h3 className="font-display font-bold text-base text-white">
              Continuous Learning Feedback Loop
            </h3>
            <span className="text-[10px] text-cyan-400 font-mono tracking-wider">Self-Correcting AI</span>
          </div>

          <p className="text-xs text-slate-400 font-sans mb-4 leading-relaxed">
            Help calibrate our multi-agent scoring weight logic. Record real-world clinical metrics, market feedback, or submit a human-in-the-loop decision override.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Core Rating */}
            <div>
              <span className="block text-xs font-semibold text-slate-300 mb-1.5">
                Feasibility Confidence & Relevance Star-Rating
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="cursor-pointer transition hover:scale-110"
                  >
                    <Star 
                      className={`h-6 w-6 ${star <= rating ? "fill-amber-400 text-amber-500" : "text-slate-800 hover:text-slate-700"}`} 
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Decision Override */}
            <div>
              <label htmlFor="overrideDecisionSelect" className="block text-xs font-semibold text-slate-400 mb-1">
                Expert Override Decision Selection
              </label>
              <select
                id="overrideDecisionSelect"
                value={overrideDecision}
                onChange={(e) => setOverrideDecision(e.target.value as any)}
                className="w-full text-xs bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 focus:outline-hidden focus:ring-1 focus:ring-cyan-500 text-slate-300"
              >
                <option value="">Keep AI Recommendation ({activeEvaluation.decision})</option>
                <option value="GO">Override to GO</option>
                <option value="EXPLORE">Override to EXPLORE</option>
                <option value="NO-GO">Override to NO-GO</option>
              </select>
            </div>

            {/* Real World Comments feedback */}
            <div>
              <label htmlFor="clinicalNotesTextArea" className="block text-xs font-semibold text-slate-400 mb-1">
                Clinical Evidence / Commercial Notes
              </label>
              <textarea
                id="clinicalNotesTextArea"
                rows={3}
                placeholder="Enter pre-clinical, patent conflict notes or market reports to help train and calibrate future agent weight priorities..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full text-xs bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 focus:outline-hidden focus:ring-1 focus:ring-cyan-500 text-slate-300"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition duration-150 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-500/5"
            >
              {submitted ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  Feedback Logged & Saved!
                </>
              ) : (
                <>
                  <HeartHandshake className="h-4 w-4 text-cyan-300" />
                  Save Feedback & Recalibrate Model
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Column 2: History Log */}
      <div className="md:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col h-full text-slate-300">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3.5 mb-3.5">
          <div className="flex items-center gap-2 font-display font-semibold text-white text-sm">
            <History className="h-4 tracking-tight w-4 text-cyan-400 animate-pulse" />
            <span>Persistent Evaluation History Registry</span>
          </div>
          <span className="text-[10px] text-slate-500 bg-slate-950 border border-slate-850 px-2 py-0.5 rounded font-mono">
            {history.length} Saved Cases
          </span>
        </div>

        {history.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-slate-950/40 rounded-2xl border border-dashed border-slate-800">
            <p className="text-xs text-slate-500">
              No historical evaluations logged. Trigger a feasibility study or load a preset pipeline.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto max-h-[300px] space-y-2.5 pr-1">
            {history.map((item) => {
              const isActive = item.id === activeEvaluation.id;
              
              const getBadgeColors = (dec: "GO" | "EXPLORE" | "NO-GO") => {
                if (dec === "GO") return "bg-emerald-550/10 text-emerald-400 border-emerald-500/20";
                if (dec === "EXPLORE") return "bg-amber-550/10 text-amber-400 border-amber-500/20";
                return "bg-rose-550/10 text-rose-400 border-rose-500/20";
              };

              return (
                <div
                  key={item.id}
                  className={`p-3.5 rounded-2xl border transition duration-150 flex items-center justify-between gap-4 ${
                    isActive 
                      ? "border-cyan-500 bg-cyan-950/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]" 
                      : "border-slate-800 hover:border-slate-750 bg-slate-950/40"
                  }`}
                >
                  <button
                    onClick={() => onSelectHistorical(item)}
                    type="button"
                    className="flex-1 text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-display font-bold text-xs text-white">
                        {item.drugName}
                      </span>
                      <span className="text-slate-600 text-[10px] font-sans">&rarr;</span>
                      <span className="text-xs text-slate-350 truncate max-w-[150px] font-medium">
                        {item.targetDisease}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 mt-1">
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        Score: {item.overallScore}%
                      </span>
                      <span className="text-[10px] text-slate-700">|</span>
                      <span className="text-[9px] font-mono text-slate-500">
                        {new Date(item.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                      {item.userFeedback && (
                        <>
                          <span className="text-[10px] text-slate-700">|</span>
                          <span className="text-[9px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-1 py-0.2 rounded font-sans flex items-center gap-0.5 font-bold animate-pulse">
                            <Star className="h-2.5 w-2.5 fill-cyan-400" />
                            Calibrated
                          </span>
                        </>
                      )}
                    </div>
                  </button>

                  <div className="flex items-center gap-2 flex-none">
                    <span className={`text-[9px] px-2 py-0.5 rounded border font-mono font-bold ${getBadgeColors(item.decision)}`}>
                      {item.decision}
                    </span>
                    <button
                      onClick={() => onClearHistoryItem(item.id)}
                      className="text-slate-550 hover:text-rose-400 p-1.5 transition"
                      title="Delete log from registry"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
