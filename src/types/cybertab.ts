export type LanguageCode =
  | "en"
  | "hi"
  | "te"
  | "ur"
  | "ta"
  | "kn"
  | "bn"
  | "gu"
  | "mr"
  | "ml"
  | "pa";

export type RiskLevel = "High Risk" | "Suspicious" | "Low Risk";

export interface ScamAnalysisResult {
  riskLevel: RiskLevel;
  scamCategory: string;
  summary: string;
  warningSigns: string[];
  safetyRecommendations: string[];
  disclaimerNote: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface EvidenceSnapshot {
  submittedText: string;
  imageFileName: string | null;
  analyzedAt: string;
  riskLevel: RiskLevel;
  scamCategory: string;
}

export interface ComplaintFormData {
  fullName: string;
  phoneNumber: string;
  email: string;
  cityState: string;
  incidentDate: string;
  incidentTime: string;
  channel: string;
  hasFinancialLoss: "yes" | "no";
  amountLostInr: string;
  transactionId: string;
  bankOrWallet: string;
  suspectIdentifier: string;
  incidentDescription: string;
  evidenceNotes: string;
}

export interface AgentStep {
  tool: string;
  label: string;
  summary: string;
  meta?: {
    host?: string;
    count?: number;
  };
}

export interface AgentResponse {
  reply: string;
  steps: AgentStep[];
  urgencyLevel: "Immediate Action" | "Caution" | "Guidance";
}
