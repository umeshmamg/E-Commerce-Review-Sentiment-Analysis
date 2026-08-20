import React, { useState } from 'react';
import { EvaluationResult } from '../types';

interface PlaygroundViewProps {
  selectedModelName: string;
}

export const PlaygroundView: React.FC<PlaygroundViewProps> = ({ selectedModelName }) => {
  const [inputText, setInputText] = useState(
    'The build quality of this device is excellent! Fast shipping and very reliable customer service when I had questions. Highly recommended!'
  );
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(true);

  const [result, setResult] = useState<EvaluationResult>({
    modelName: selectedModelName,
    inputText: inputText,
    classification: 'CLEAN',
    confidence: 0.95,
    categoryScores: { FRAUD: 0.01, SUSPICIOUS: 0.02, FLAGGED: 0.02, CLEAN: 0.95 },
    semanticAnalysis: 'High positive sentiment driven by build quality and proactive support, low fraud anomaly probability.',
    latencyMs: 14.5,
    tokenLength: inputText.length,
    embeddingVectorSnippet: [0.12, -0.45, 0.78, -0.12, 0.04, 0.91, -0.22, 0.55],
    timestamp: new Date().toISOString()
  });

  const handleRunAnalysis = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/playground/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inputText,
          modelName: selectedModelName
        })
      });
      if (res.ok) {
        const json = await res.json();
        if (json) {
          setResult(json);
          setAnalyzed(true);
        }
      }
    } catch (err) {
      console.error("Evaluation error:", err);
    } finally {
      setLoading(false);
    }
  };

  const rawAspects = (result as any).aspects ? (result as any).aspects.map((asp: any) => {
    const isPos = asp.score >= 0;
    return {
      name: asp.name.toUpperCase(),
      score: (asp.score >= 0 ? '+' : '') + asp.score.toFixed(2),
      percent: Math.abs(Math.round(asp.score * 100)),
      border: isPos ? 'border-emerald-500/50' : 'border-rose-500/50',
      text: isPos ? 'text-emerald-400' : 'text-rose-400'
    };
  }) : [
    { name: 'QUALITY', score: '+0.92', percent: 92, border: 'border-emerald-500/50', text: 'text-emerald-400' },
    { name: 'PRICING', score: '+0.74', percent: 74, border: 'border-emerald-500/50', text: 'text-emerald-400' },
    { name: 'LOGISTICS', score: '-0.12', percent: 12, border: 'border-amber-500/50', text: 'text-amber-400' },
    { name: 'SERVICE', score: '+0.88', percent: 88, border: 'border-emerald-500/50', text: 'text-emerald-400' },
  ];

  const attributions = (result as any).wordAttributions ? (result as any).wordAttributions.map((wa: any) => {
    const scoreVal = wa.score;
    const isPos = scoreVal >= 0;
    const maxScore = Math.max(...(result as any).wordAttributions.map((x: any) => Math.abs(x.score))) || 1.0;
    const widthPct = Math.max(10, Math.min(100, Math.round((Math.abs(scoreVal) / maxScore) * 100))) + '%';
    
    return {
      token: wa.word.toUpperCase(),
      score: (scoreVal >= 0 ? '+' : '') + scoreVal.toFixed(2),
      width: widthPct,
      color: isPos ? 'bg-emerald-400' : 'bg-rose-400'
    };
  }) : [
    { token: 'EXCELLENT', score: '+0.42', width: '80%', color: 'bg-emerald-400' },
    { token: 'FAST', score: '+0.28', width: '55%', color: 'bg-emerald-400' },
    { token: 'RELIABLE', score: '+0.15', width: '35%', color: 'bg-emerald-400' },
    { token: 'WAIT', score: '-0.11', width: '25%', color: 'bg-rose-400' },
    { token: 'PACKAGING', score: '-0.05', width: '15%', color: 'bg-rose-400' },
  ];

  const isFraud = result.classification === 'FRAUD';
  const isSuspicious = result.classification === 'SUSPICIOUS';
  const isFlagged = result.classification === 'FLAGGED';
  
  let labelText = result.classification;
  let colorClass = 'text-emerald-400';
  let bgClass = 'bg-emerald-500/10 border-emerald-500/20';
  
  if (isFraud) {
    colorClass = 'text-red-500';
    bgClass = 'bg-red-500/10 border-red-500/20';
  } else if (isSuspicious) {
    colorClass = 'text-amber-400';
    bgClass = 'bg-amber-500/10 border-amber-500/20';
  } else if (isFlagged) {
    colorClass = 'text-rose-400';
    bgClass = 'bg-rose-500/10 border-rose-500/20';
  }

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Top Console Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest font-bold">
            REVIEW ANALYSIS
          </span>
          <h2 className="text-3xl font-bold text-white mt-1">Review Analysis Console</h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-neutral-900 border border-neutral-800 rounded-full py-1.5 px-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-sm text-neutral-400">search</span>
            <input
              type="text"
              placeholder="Search prompts..."
              className="bg-transparent text-xs font-mono text-white placeholder-neutral-500 focus:outline-none w-48"
            />
          </div>
          <button className="px-4 py-2 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300 hover:text-white">
            API Docs
          </button>
          <button className="px-4 py-2 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300 hover:text-white">
            History
          </button>
        </div>
      </div>

      {/* Top Bento Row: Code Editor + Sentiment & Risk Cards */}
      <div className="grid grid-cols-12 gap-4">
        {/* Left Bento Column (8 cols): Code Inference Editor */}
        <div className="col-span-12 lg:col-span-8 bento-card p-6 flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-neutral-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-mono text-neutral-400 ml-2">editor_inference.py</span>
            </div>

            <div className="flex items-center gap-2 font-mono text-[10px]">
              <span className="px-2.5 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-400 uppercase">
                {selectedModelName}
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
                LIVE
              </span>
            </div>
          </div>

          <div className="font-mono text-xs text-neutral-300 bg-neutral-950 p-4 rounded-2xl border border-neutral-800/80 min-h-[160px]">
            <textarea
              rows={6}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full bg-transparent focus:outline-none resize-none text-neutral-200"
            />
          </div>

          <div className="flex justify-between items-center pt-2">
            <div className="flex gap-3 text-neutral-400 text-sm">
              <button className="hover:text-white transition-all">
                <span className="material-symbols-outlined">attach_file</span>
              </button>
              <button className="hover:text-white transition-all">
                <span className="material-symbols-outlined">translate</span>
              </button>
              <button className="hover:text-white transition-all">
                <span className="material-symbols-outlined">format_align_left</span>
              </button>
            </div>

            <button
              onClick={handleRunAnalysis}
              disabled={loading}
              className="px-6 py-2.5 rounded-full bg-indigo-600 text-white font-mono font-bold text-xs hover:bg-indigo-500 transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/25 cursor-pointer"
            >
              {loading ? (
                <span>Running Inference...</span>
              ) : (
                <>
                  <span>Run Analysis</span>
                  <span className="material-symbols-outlined text-sm">play_arrow</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Bento Column (4 cols): Vibe Sentiment & Risk Matrix */}
        <div className="col-span-12 lg:col-span-4 space-y-4">
          {/* Vibe Sentiment Widget */}
          <div className="bento-card p-6 space-y-4 relative overflow-hidden">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono text-neutral-400 font-bold uppercase tracking-wider">
                VIBE SENTIMENT
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${bgClass} ${colorClass}`}>
                {(result.confidence * 100).toFixed(0)}% confidence
              </span>
            </div>

            <div>
              <div className={`text-4xl font-bold font-mono tracking-tight ${colorClass}`}>
                {labelText}
              </div>
              <p className="text-[11px] text-neutral-400 mt-1 line-clamp-2">
                {result.semanticAnalysis}
              </p>
            </div>

            <div className="space-y-1">
              <div className="w-full bg-neutral-800 h-2.5 rounded-full overflow-hidden flex">
                <div className="bg-red-600 h-full" style={{ width: `${result.categoryScores.FRAUD * 100}%` }} title="FRAUD" />
                <div className="bg-amber-500 h-full" style={{ width: `${result.categoryScores.SUSPICIOUS * 100}%` }} title="SUSPICIOUS" />
                <div className="bg-rose-400 h-full" style={{ width: `${result.categoryScores.FLAGGED * 100}%` }} title="FLAGGED" />
                <div className="bg-emerald-400 h-full" style={{ width: `${result.categoryScores.CLEAN * 100}%` }} title="CLEAN" />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-neutral-500 uppercase">
                <span>FRAUD</span>
                <span>SUSP</span>
                <span>FLAG</span>
                <span>CLEAN</span>
              </div>
            </div>
          </div>

          {/* Risk Matrix Widget */}
          <div className="bento-card p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono text-neutral-400 font-bold uppercase tracking-wider">
                RISK MATRIX
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                isFraud ? 'bg-red-500/10 text-red-500 border-red-500/20' : 
                isSuspicious ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 
                'bg-neutral-800 text-neutral-300 border-neutral-700'
              }`}>
                {isFraud ? 'Alert Triggered' : isSuspicious ? 'Review Queue' : 'Secure Node'}
              </span>
            </div>

            <div className="text-4xl font-bold text-white font-mono tracking-tight">
              {isFraud ? 'CRITICAL' : isSuspicious ? 'MEDIUM' : 'LOW'}
            </div>

            {/* Bar Visualizer */}
            <div className="flex items-end gap-1.5 h-10 pt-2">
              <div className={`w-full rounded-t h-[${(10 + result.categoryScores.FRAUD * 30).toFixed(0)}%] ${isFraud ? 'bg-red-500/40' : isSuspicious ? 'bg-amber-500/40' : 'bg-emerald-500/40'}`} />
              <div className={`w-full rounded-t h-[${(20 + result.categoryScores.FRAUD * 40).toFixed(0)}%] ${isFraud ? 'bg-red-500/60' : isSuspicious ? 'bg-amber-500/60' : 'bg-emerald-500/60'}`} />
              <div className={`w-full rounded-t h-[${(30 + result.categoryScores.FRAUD * 60).toFixed(0)}%] ${isFraud ? 'bg-red-500/80' : isSuspicious ? 'bg-amber-500/80' : 'bg-emerald-500/80'}`} />
              <div className={`w-full rounded-t h-[${(15 + result.categoryScores.FRAUD * 35).toFixed(0)}%] ${isFraud ? 'bg-red-500/30' : isSuspicious ? 'bg-amber-500/30' : 'bg-emerald-500/30'}`} />
              <div className={`w-full rounded-t h-[${(25 + result.categoryScores.FRAUD * 50).toFixed(0)}%] ${isFraud ? 'bg-red-500/50' : isSuspicious ? 'bg-amber-500/50' : 'bg-emerald-500/50'}`} />
              <div className={`w-full rounded-t h-[${(35 + result.categoryScores.FRAUD * 55).toFixed(0)}%] ${isFraud ? 'bg-red-500/70' : isSuspicious ? 'bg-amber-500/70' : 'bg-emerald-500/70'}`} />
            </div>
          </div>
        </div>
      </div>

      {/* Middle Bento Section: Aspect Extraction */}
      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight">Aspect Extraction</h3>
          <p className="text-xs text-neutral-400 mt-0.5">
            Multi-dimensional sentiment breakdown per category
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {rawAspects.map((asp: any) => (
            <div
              key={asp.name}
              className={`bento-card p-6 border-2 ${asp.border} relative overflow-hidden flex flex-col justify-between space-y-4`}
            >
              <div className="flex justify-between items-center">
                <span className="material-symbols-outlined text-neutral-400 text-lg">
                  folder_open
                </span>
                <span className="px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 font-mono text-[10px] font-bold">
                  {asp.percent}%
                </span>
              </div>

              <div>
                <p className="text-[10px] font-mono text-neutral-400 font-bold uppercase tracking-wider">
                  {asp.name}
                </p>
                <div className={`text-3xl font-bold font-mono tracking-tight mt-1 ${asp.text}`}>
                  {asp.score}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bento Section: Feature Attribution Engine */}
      <div className="bento-card p-8 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight">
              Feature Attribution Engine
            </h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              SHAP-based token contribution diagnostics
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
              ● POSITIVE VECTOR
            </span>
            <span className="px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 font-bold border border-rose-500/20">
              ● NEGATIVE VECTOR
            </span>
          </div>
        </div>

        <div className="space-y-4 font-mono text-xs">
          {attributions.map((fa: any) => (
            <div key={fa.token} className="grid grid-cols-12 items-center gap-4">
              <span className="col-span-3 sm:col-span-2 font-bold text-white">{fa.token}</span>
              <div className="col-span-7 sm:col-span-8 bg-neutral-900 h-2 rounded-full overflow-hidden">
                <div className={`h-full ${fa.color} rounded-full`} style={{ width: fa.width }} />
              </div>
              <span className={`col-span-2 text-right font-bold ${fa.score.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
                {fa.score}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Console Latency Status Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center font-mono text-xs text-neutral-500 pt-2 border-t border-neutral-800">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-sm">terminal</span>
          <span>v2.4.0-stable | Processing latency: {result.latencyMs}ms</span>
        </div>
        <div className="flex items-center gap-4 mt-2 sm:mt-0">
          <span>Helpful prediction?</span>
          <button className="hover:text-white font-bold">👍</button>
          <button className="hover:text-white font-bold">👎</button>
        </div>
      </div>
    </div>
  );
};
