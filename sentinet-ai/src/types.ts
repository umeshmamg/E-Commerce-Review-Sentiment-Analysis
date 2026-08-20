export type ActiveTab = 'home' | 'playground' | 'diagnostics' | 'explorer' | 'datahub' | 'settings';

export type MatrixMode = 'raw' | 'normalized';

export interface ConfusionMatrixCellData {
  id: string;
  actualCategory: 'Fraud' | 'Suspicious' | 'Flagged' | 'Clean';
  predictedCategory: 'Fraud' | 'Suspicious' | 'Flagged' | 'Clean';
  rawCount: number;
  normalizedPercentage: number;
  highlightClass: string;
  description: string;
  samplesCount: number;
}

export interface ModelBenchmark {
  id: string;
  name: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  precision: number;
  recall: number;
  score: number;
  resourceLoad: number;
  resourceGradient: string;
}

export interface ModelVersion {
  id: string;
  name: string;
  tag: string;
  status: 'STABLE' | 'BETA' | 'DEPRECATED' | 'TRAINING';
  p99Latency: string;
  epochDivergence: number;
  fraudAccuracy: string;
  description: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  payloadSnippet: string;
  category: 'Fraud' | 'Suspicious' | 'Flagged' | 'Clean';
  confidence: number;
  latencyMs: number;
  vectorId: string;
  userContext: string;
}

export interface EvaluationResult {
  modelName: string;
  inputText: string;
  classification: 'FRAUD' | 'SUSPICIOUS' | 'FLAGGED' | 'CLEAN';
  confidence: number;
  categoryScores: {
    FRAUD: number;
    SUSPICIOUS: number;
    FLAGGED: number;
    CLEAN: number;
  };
  semanticAnalysis: string;
  latencyMs: number;
  tokenLength: number;
  embeddingVectorSnippet: number[];
  timestamp: string;
}
