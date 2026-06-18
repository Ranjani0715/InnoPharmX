/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AgentWeights {
  science: number;
  clinical: number;
  patent: number;
  regulatory: number;
  market: number;
  safety: number;
}

export type EntryMode = "drug" | "disease";

export interface DrugRepurposingQuery {
  drugName: string;
  targetDisease: string;
  entryMode: EntryMode;
  weights: AgentWeights;
  riskTolerance: "conservative" | "moderate" | "aggressive";
  therapeuticFocus: string;
  diseaseStage?: "Early" | "Moderate" | "Advanced" | "";
  ageGroup?: "Pediatric" | "Adult" | "Geriatric" | "";
  targetRegion?: "India" | "USA" | "Europe" | "Global" | "";
  targetMarket?: "India" | "USA" | "Europe" | "Global" | "";
  priority?: "Speed" | "Low Risk" | "High Revenue" | "Fast Approval" | "Maximum Revenue" | "Rare Disease Focus" | "";
  dosageForm?: "Tablet" | "Injection" | "Capsule" | "";
}

export interface AgentReport {
  score: number;
  status: "High Feasibility" | "Moderate Feasibility" | "Low Feasibility" | "High Risk" | "Moderate Risk" | "Low Risk";
  reasoning: string;
  evidence: string[];
}

export interface SafetyEnvelope {
  safeAgeGroups: string[];
  highRiskPopulations: string[];
  unsafeCombinations: string[];
  dosageSensitivity: string;
}

export interface EvaluationResult {
  id: string;
  drugName: string;
  targetDisease: string;
  overallScore: number;
  decision: "GO" | "EXPLORE" | "NO-GO";
  executiveSummary: string;
  repurposeRationale: string;
  timestamp: string;
  weights: AgentWeights;
  scienceAgent: AgentReport;
  clinicalAgent: AgentReport;
  patentAgent: AgentReport;
  regulatoryAgent: AgentReport;
  marketAgent: AgentReport;
  safetyAgent: AgentReport;
  safetyEnvelope: SafetyEnvelope;
  userFeedback?: {
    rating: number;
    overrideDecision?: "GO" | "EXPLORE" | "NO-GO" | "";
    comment?: string;
  };
}

export interface PipelineExample {
  title: string;
  drugName: string;
  targetDisease: string;
  description: string;
  weights: AgentWeights;
}
