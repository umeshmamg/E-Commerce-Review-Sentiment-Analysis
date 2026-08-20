import { ModelVersion, ModelBenchmark, ConfusionMatrixCellData, LogEntry } from '../types';

export const initialModels: ModelVersion[] = [
  {
    id: 'v2.4-stable',
    name: 'Model v2.4-STABLE',
    tag: 'v2.4-STABLE',
    status: 'STABLE',
    p99Latency: '12.4ms',
    epochDivergence: 0.0034,
    fraudAccuracy: '98.2%',
    description: 'Production primary defense model with dual-attention Transformer architecture.'
  },
  {
    id: 'v2.5-rc',
    name: 'Model v2.5-RC (Beta)',
    tag: 'v2.5-RC',
    status: 'BETA',
    p99Latency: '9.8ms',
    epochDivergence: 0.0021,
    fraudAccuracy: '99.1%',
    description: 'Next-generation distilled Transformer with lower memory overhead.'
  },
  {
    id: 'sentinel-lite-v4',
    name: 'Sentinel-Lite v4',
    tag: 'SL-v4',
    status: 'STABLE',
    p99Latency: '4.2ms',
    epochDivergence: 0.0051,
    fraudAccuracy: '94.1%',
    description: 'High-speed edge classifier optimized for low-latency API proxying.'
  },
  {
    id: 'titan-xl',
    name: 'Titan-XL Transformer',
    tag: 'T-XL',
    status: 'STABLE',
    p99Latency: '24.1ms',
    epochDivergence: 0.0018,
    fraudAccuracy: '98.8%',
    description: 'Deep multi-modal analysis model for high-stakes fraud verification.'
  },
  {
    id: 'recursive-rnn',
    name: 'Recursive RNN-B',
    tag: 'RNN-B',
    status: 'STABLE',
    p99Latency: '16.5ms',
    epochDivergence: 0.0089,
    fraudAccuracy: '89.5%',
    description: 'Sequential time-series classifier for transaction velocity streams.'
  }
];

export const initialMatrixCells: ConfusionMatrixCellData[] = [
  // Row 1: Actual Fraud
  {
    id: 'fraud-fraud',
    actualCategory: 'Fraud',
    predictedCategory: 'Fraud',
    rawCount: 9820,
    normalizedPercentage: 98.2,
    highlightClass: 'bg-[#4d8eff] text-white shadow-[0_8px_24px_-8px_rgba(77,142,255,0.6)]',
    description: 'True Positives: Correctly detected fraudulent transaction attempts.',
    samplesCount: 9820
  },
  {
    id: 'fraud-suspicious',
    actualCategory: 'Fraud',
    predictedCategory: 'Suspicious',
    rawCount: 110,
    normalizedPercentage: 1.1,
    highlightClass: 'bg-[#4d8eff]/20 text-[#adc6ff] border border-[#adc6ff]/10',
    description: 'Mild Misclassification: Fraudulent activity tagged as suspicious.',
    samplesCount: 110
  },
  {
    id: 'fraud-flagged',
    actualCategory: 'Fraud',
    predictedCategory: 'Flagged',
    rawCount: 50,
    normalizedPercentage: 0.5,
    highlightClass: 'bg-white/5 text-[#c2c6d6]/50',
    description: 'Borderline Cases: Fraud payload caught under secondary review flag.',
    samplesCount: 50
  },
  {
    id: 'fraud-clean',
    actualCategory: 'Fraud',
    predictedCategory: 'Clean',
    rawCount: 20,
    normalizedPercentage: 0.2,
    highlightClass: 'bg-white/5 text-[#c2c6d6]/50',
    description: 'False Negatives: Highly critical false clean rating.',
    samplesCount: 20
  },

  // Row 2: Actual Suspicious
  {
    id: 'suspicious-fraud',
    actualCategory: 'Suspicious',
    predictedCategory: 'Fraud',
    rawCount: 240,
    normalizedPercentage: 2.4,
    highlightClass: 'bg-[#4d8eff]/30 text-[#adc6ff] border border-[#adc6ff]/10',
    description: 'Over-classification: Suspicious user tagged as explicit Fraud.',
    samplesCount: 240
  },
  {
    id: 'suspicious-suspicious',
    actualCategory: 'Suspicious',
    predictedCategory: 'Suspicious',
    rawCount: 8950,
    normalizedPercentage: 89.5,
    highlightClass: 'bg-[#4d8eff]/80 text-white shadow-[0_8px_20px_-8px_rgba(77,142,255,0.4)]',
    description: 'True Positives: Correctly escalated suspicious behaviors.',
    samplesCount: 8950
  },
  {
    id: 'suspicious-flagged',
    actualCategory: 'Suspicious',
    predictedCategory: 'Flagged',
    rawCount: 610,
    normalizedPercentage: 6.1,
    highlightClass: 'bg-[#4d8eff]/20 text-[#adc6ff] border border-[#adc6ff]/10',
    description: 'Moderate divergence: Flagged for asynchronous analyst verification.',
    samplesCount: 610
  },
  {
    id: 'suspicious-clean',
    actualCategory: 'Suspicious',
    predictedCategory: 'Clean',
    rawCount: 200,
    normalizedPercentage: 2.0,
    highlightClass: 'bg-white/5 text-[#c2c6d6]/50',
    description: 'False Negatives: Suspicious behavior passed as clean.',
    samplesCount: 200
  },

  // Row 3: Actual Flagged
  {
    id: 'flagged-fraud',
    actualCategory: 'Flagged',
    predictedCategory: 'Fraud',
    rawCount: 80,
    normalizedPercentage: 0.8,
    highlightClass: 'bg-white/5 text-[#c2c6d6]/50',
    description: 'Over-tight security rule: Flagged event pushed to fraud pipeline.',
    samplesCount: 80
  },
  {
    id: 'flagged-suspicious',
    actualCategory: 'Flagged',
    predictedCategory: 'Suspicious',
    rawCount: 420,
    normalizedPercentage: 4.2,
    highlightClass: 'bg-[#4d8eff]/25 text-[#adc6ff] border border-[#adc6ff]/10',
    description: 'Flagged payload identified as general suspicious vector.',
    samplesCount: 420
  },
  {
    id: 'flagged-flagged',
    actualCategory: 'Flagged',
    predictedCategory: 'Flagged',
    rawCount: 9210,
    normalizedPercentage: 92.1,
    highlightClass: 'bg-[#4d8eff]/90 text-white shadow-[0_8px_22px_-8px_rgba(77,142,255,0.5)]',
    description: 'True Positives: Accurately held in quarantine.',
    samplesCount: 9210
  },
  {
    id: 'flagged-clean',
    actualCategory: 'Flagged',
    predictedCategory: 'Clean',
    rawCount: 290,
    normalizedPercentage: 2.9,
    highlightClass: 'bg-white/10 text-[#c2c6d6]/60',
    description: 'Low severity false negative.',
    samplesCount: 290
  },

  // Row 4: Actual Clean
  {
    id: 'clean-fraud',
    actualCategory: 'Clean',
    predictedCategory: 'Fraud',
    rawCount: 10,
    normalizedPercentage: 0.1,
    highlightClass: 'bg-white/5 text-[#c2c6d6]/50',
    description: 'Rare false positive: Legitimate action blocked as fraud.',
    samplesCount: 10
  },
  {
    id: 'clean-suspicious',
    actualCategory: 'Clean',
    predictedCategory: 'Suspicious',
    rawCount: 40,
    normalizedPercentage: 0.4,
    highlightClass: 'bg-white/5 text-[#c2c6d6]/50',
    description: 'Low false positive rate.',
    samplesCount: 40
  },
  {
    id: 'clean-flagged',
    actualCategory: 'Clean',
    predictedCategory: 'Flagged',
    rawCount: 130,
    normalizedPercentage: 1.3,
    highlightClass: 'bg-white/10 text-[#c2c6d6]/60',
    description: 'Benign anomaly flagged by strict threshold.',
    samplesCount: 130
  },
  {
    id: 'clean-clean',
    actualCategory: 'Clean',
    predictedCategory: 'Clean',
    rawCount: 9820,
    normalizedPercentage: 98.2,
    highlightClass: 'bg-[#4d8eff] text-white shadow-[0_12px_32px_-12px_rgba(77,142,255,0.7)]',
    description: 'True Negatives: High-volume legitimate traffic cleared.',
    samplesCount: 9820
  }
];

export const initialBenchmarks: ModelBenchmark[] = [
  {
    id: 'titan-xl',
    name: 'Titan-XL Transformer',
    icon: 'hub',
    iconBg: 'bg-[#adc6ff]/20',
    iconColor: 'text-[#adc6ff]',
    precision: 0.982,
    recall: 0.961,
    score: 0.971,
    resourceLoad: 85,
    resourceGradient: 'from-[#adc6ff] to-[#adc6ff]/50'
  },
  {
    id: 'sentinel-lite-v4',
    name: 'Sentinel-Lite v4',
    icon: 'bolt',
    iconBg: 'bg-[#4edea3]/20',
    iconColor: 'text-[#4edea3]',
    precision: 0.941,
    recall: 0.938,
    score: 0.939,
    resourceLoad: 98,
    resourceGradient: 'from-[#4edea3] to-[#4edea3]/50'
  },
  {
    id: 'recursive-rnn',
    name: 'Recursive RNN-B',
    icon: 'history_edu',
    iconBg: 'bg-[#ffb95f]/20',
    iconColor: 'text-[#ffb95f]',
    precision: 0.895,
    recall: 0.912,
    score: 0.903,
    resourceLoad: 65,
    resourceGradient: 'from-[#ffb95f] to-[#ffb95f]/50'
  }
];

export const sampleLogEntries: LogEntry[] = [
  {
    id: 'LOG-8842',
    timestamp: '2026-07-24 23:32:01',
    payloadSnippet: 'POST /api/v2/auth/token { "grant_type": "refresh_token", "attempt": 12 }',
    category: 'Fraud',
    confidence: 0.982,
    latencyMs: 11.8,
    vectorId: 'vec_9a81f3',
    userContext: 'IP 185.220.101.5 (Tor Exit)'
  },
  {
    id: 'LOG-8843',
    timestamp: '2026-07-24 23:31:45',
    payloadSnippet: 'POST /api/v1/checkout { "amount": 14900, "currency": "USD", "card_bin": "411111" }',
    category: 'Clean',
    confidence: 0.991,
    latencyMs: 9.4,
    vectorId: 'vec_7c12e9',
    userContext: 'User #90421 (Verified US Household)'
  },
  {
    id: 'LOG-8844',
    timestamp: '2026-07-24 23:30:12',
    payloadSnippet: 'GET /user/profile?id=1029&override_signature=1',
    category: 'Suspicious',
    confidence: 0.895,
    latencyMs: 14.2,
    vectorId: 'vec_3b99a1',
    userContext: 'IP 194.26.29.11 (Known Proxy)'
  },
  {
    id: 'LOG-8845',
    timestamp: '2026-07-24 23:28:50',
    payloadSnippet: 'POST /api/v2/wire/transfer { "swift": "CHASUS33", "amount": 850000 }',
    category: 'Flagged',
    confidence: 0.921,
    latencyMs: 13.5,
    vectorId: 'vec_88d10c',
    userContext: 'Corporate Treasury Account #401'
  },
  {
    id: 'LOG-8846',
    timestamp: '2026-07-24 23:25:30',
    payloadSnippet: 'GET /assets/main.css',
    category: 'Clean',
    confidence: 0.999,
    latencyMs: 3.1,
    vectorId: 'vec_000100',
    userContext: 'CDN Edge Routing'
  }
];
