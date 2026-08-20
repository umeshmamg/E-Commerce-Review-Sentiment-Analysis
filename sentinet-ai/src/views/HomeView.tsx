import React from 'react';
import { ModelVersion } from '../types';

interface HomeViewProps {
  models: ModelVersion[];
  onNavigateTab: (tab: 'playground' | 'diagnostics' | 'explorer') => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ models, onNavigateTab }) => {
  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Top Banner Bento Header */}
      <div className="bento-card p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-mono text-xs font-bold border border-emerald-500/20 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              STATUS: FOCUSING & OPERATIONAL
            </span>
            <span className="text-xs font-mono text-neutral-400">US-East-1 Neural Cluster</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
            Executive Intelligence Dashboard
          </h1>
          <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
            Real-time multi-modal classification proxy, anomaly detector, and zero-trust latency diagnostic layer.
          </p>
        </div>

        <div className="flex gap-3 relative z-10">
          <button
            onClick={() => onNavigateTab('diagnostics')}
            className="px-5 py-2.5 rounded-full bg-indigo-600 text-white font-mono font-bold text-xs hover:bg-indigo-500 transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/25"
          >
            <span className="material-symbols-outlined text-sm">monitoring</span>
            Launch Diagnostics
          </button>
          <button
            onClick={() => onNavigateTab('playground')}
            className="px-5 py-2.5 rounded-full bg-neutral-800 border border-neutral-700 text-white font-mono font-bold text-xs hover:bg-neutral-700 transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">science</span>
            Sentiment Analysis
          </button>
        </div>
      </div>

      {/* Bento Grid Row 1: Top 4 Executive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Volume */}
        <div className="bento-card p-6 flex flex-col justify-between space-y-4 relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-neutral-500 text-[11px] font-mono font-bold uppercase tracking-wider">
                Total Volume
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-mono text-[10px] font-bold border border-emerald-500/20">
              98.2% CONF
            </span>
          </div>

          <div>
            <div className="text-4xl font-bold text-white font-mono tracking-tight">12,482</div>
            <p className="text-xs text-emerald-400 font-mono mt-2 flex items-center gap-1 font-semibold">
              <span>↗ +12.4%</span>
              <span className="text-neutral-500 font-normal">vs last period</span>
            </p>
          </div>

          <div className="w-full bg-neutral-800/80 h-2 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full w-[78%] rounded-full transition-all duration-1000 group-hover:w-[85%]" />
          </div>
        </div>

        {/* Card 2: Positive Ratio */}
        <div className="bento-card p-6 flex flex-col justify-between space-y-4 relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-neutral-500 text-[11px] font-mono font-bold uppercase tracking-wider">
                Positive / Clean Ratio
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400 font-mono text-[10px] font-bold border border-indigo-500/20">
              LIVE STREAM
            </span>
          </div>

          <div>
            <div className="text-4xl font-bold text-white font-mono tracking-tight">68.4%</div>
            <p className="text-xs text-neutral-400 font-mono mt-2 flex items-center gap-1">
              <span className="text-emerald-400 font-bold">✓ Stable</span>
              <span className="text-neutral-500">Baseline maintained</span>
            </p>
          </div>

          <div className="w-full bg-neutral-800/80 h-2 rounded-full overflow-hidden">
            <div className="bg-indigo-500 h-full w-[68%] rounded-full transition-all duration-1000" />
          </div>
        </div>

        {/* Card 3: Model Accuracy */}
        <div className="bento-card p-6 flex flex-col justify-between space-y-4 relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-neutral-500 text-[11px] font-mono font-bold uppercase tracking-wider">
                Model Accuracy
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 font-mono text-[10px] font-bold border border-amber-500/20">
              V2.4 ENGINE
            </span>
          </div>

          <div>
            <div className="text-4xl font-bold text-white font-mono tracking-tight">94.2%</div>
            <p className="text-xs text-amber-400 font-mono mt-2 flex items-center gap-1 font-semibold">
              <span>⚡ Peak Performance</span>
            </p>
          </div>

          <div className="w-full bg-neutral-800/80 h-2 rounded-full overflow-hidden">
            <div className="bg-amber-500 h-full w-[94.2%] rounded-full transition-all duration-1000" />
          </div>
        </div>

        {/* Card 4: Threat Vector */}
        <div className="bento-card p-6 flex flex-col justify-between space-y-4 relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-neutral-500 text-[11px] font-mono font-bold uppercase tracking-wider">
                Threat Vector
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-400 font-mono text-[10px] font-bold border border-rose-500/20">
              CRITICAL
            </span>
          </div>

          <div>
            <div className="text-4xl font-bold text-white font-mono tracking-tight">3.1%</div>
            <p className="text-xs text-rose-400 font-mono mt-2 flex items-center gap-1 font-semibold">
              <span>⚠ 1,240 Flagged anomalies</span>
            </p>
          </div>

          <div className="w-full bg-neutral-800/80 h-2 rounded-full overflow-hidden">
            <div className="bg-rose-500 h-full w-[31%] rounded-full transition-all duration-1000" />
          </div>
        </div>
      </div>

      {/* Bento Grid Row 2: Performance History + Sentiment Matrix */}
      <div className="grid grid-cols-12 gap-4">
        {/* Bento Column 1 (8 Cols): Inference Performance History Chart */}
        <div className="col-span-12 lg:col-span-8 bento-card p-8 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Inference Performance History
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                Benchmarking cross-model accuracy across production clusters
              </p>
            </div>

            <div className="flex items-center gap-4 bg-neutral-900 border border-neutral-800 p-1.5 rounded-full font-mono text-xs">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-800 text-indigo-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                Ensemble
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                R-Forest
              </span>
            </div>
          </div>

          {/* SVG Trend Curved Line Chart */}
          <div className="w-full h-56 relative my-4">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 600 180" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Grid Lines */}
              <line x1="0" y1="30" x2="600" y2="30" stroke="#262626" strokeDasharray="4" />
              <line x1="0" y1="80" x2="600" y2="80" stroke="#262626" strokeDasharray="4" />
              <line x1="0" y1="130" x2="600" y2="130" stroke="#262626" strokeDasharray="4" />

              {/* Gradient Area Fill */}
              <path
                d="M 0 130 C 100 120, 150 140, 250 85 C 350 30, 420 150, 500 20 C 550 80, 580 50, 600 40 L 600 180 L 0 180 Z"
                fill="url(#chartGradient)"
              />

              {/* Main Smooth Line */}
              <path
                d="M 0 130 C 100 120, 150 140, 250 85 C 350 30, 420 150, 500 20 C 550 80, 580 50, 600 40"
                fill="none"
                stroke="#818cf8"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Active Point Indicator */}
              <circle cx="500" cy="20" r="6" fill="#818cf8" stroke="#ffffff" strokeWidth="2" />
            </svg>
          </div>

          {/* Cross Model Accuracy Metrics Bar */}
          <div className="grid grid-cols-4 gap-2 pt-6 border-t border-neutral-800/80 font-mono text-center">
            <div className="bg-neutral-900/50 p-3 rounded-2xl border border-neutral-800/50">
              <p className="text-[10px] text-neutral-500 uppercase font-bold">Logistic Reg</p>
              <p className="text-lg font-bold text-white mt-1">91.8%</p>
            </div>
            <div className="bg-neutral-900/50 p-3 rounded-2xl border border-neutral-800/50">
              <p className="text-[10px] text-neutral-500 uppercase font-bold">Naive Bayes</p>
              <p className="text-lg font-bold text-white mt-1">88.2%</p>
            </div>
            <div className="bg-neutral-900/50 p-3 rounded-2xl border border-neutral-800/50">
              <p className="text-[10px] text-neutral-500 uppercase font-bold">Random Forest</p>
              <p className="text-lg font-bold text-emerald-400 mt-1">94.5%</p>
            </div>
            <div className="bg-neutral-900/50 p-3 rounded-2xl border border-indigo-500/30">
              <p className="text-[10px] text-indigo-400 uppercase font-bold">Ensemble v2.4</p>
              <p className="text-lg font-bold text-indigo-400 mt-1">96.1%</p>
            </div>
          </div>
        </div>

        {/* Bento Column 2 (4 Cols): Sentiment Matrix Donut */}
        <div className="col-span-12 lg:col-span-4 bento-card p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight">Sentiment Matrix</h3>
            <p className="text-xs text-neutral-400 mt-1">Global aggregated sentiment metrics</p>
          </div>

          {/* Donut Chart SVG */}
          <div className="my-6 flex items-center justify-center relative">
            <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 100 100">
              {/* Background Ring */}
              <circle cx="50" cy="50" r="38" stroke="#262626" strokeWidth="10" fill="none" />
              {/* High Satisfaction Segment */}
              <circle
                cx="50"
                cy="50"
                r="38"
                stroke="#10b981"
                strokeWidth="10"
                fill="none"
                strokeDasharray="238.7"
                strokeDashoffset="75"
                strokeLinecap="round"
              />
              {/* Neutral Segment */}
              <circle
                cx="50"
                cy="50"
                r="38"
                stroke="#6366f1"
                strokeWidth="10"
                fill="none"
                strokeDasharray="238.7"
                strokeDashoffset="190"
                strokeLinecap="round"
              />
              {/* Alerts Segment */}
              <circle
                cx="50"
                cy="50"
                r="38"
                stroke="#f43f5e"
                strokeWidth="10"
                fill="none"
                strokeDasharray="238.7"
                strokeDashoffset="220"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-bold font-mono text-white">68%</span>
              <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">
                Positive
              </span>
            </div>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center bg-neutral-900/60 p-3 rounded-2xl border border-neutral-800">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-neutral-300">High Satisfaction</span>
              </div>
              <span className="font-bold text-white">8.4k</span>
            </div>

            <div className="flex justify-between items-center bg-neutral-900/60 p-3 rounded-2xl border border-neutral-800">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                <span className="text-neutral-300">Neutral / Static</span>
              </div>
              <span className="font-bold text-white">2.1k</span>
            </div>

            <div className="flex justify-between items-center bg-neutral-900/60 p-3 rounded-2xl border border-neutral-800">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="text-neutral-300">System Alerts</span>
              </div>
              <span className="font-bold text-rose-400">1.9k</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bento Grid Row 3: Infrastructure Health */}
      <div className="bento-card p-8 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight">Infrastructure Health</h3>
            <p className="text-xs text-neutral-400 mt-0.5">
              Real-time latency and service status of neural clusters
            </p>
          </div>

          <button
            onClick={() => onNavigateTab('explorer')}
            className="px-4 py-2 rounded-full bg-neutral-800 text-neutral-300 border border-neutral-700 text-xs font-mono font-bold hover:text-white hover:bg-neutral-700 transition-all flex items-center gap-1.5"
          >
            <span>View Console</span>
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-3xl bg-neutral-900/70 border border-neutral-800 flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="material-symbols-outlined">insights</span>
            </div>
            <div>
              <p className="font-bold text-white text-sm">Preprocessing</p>
              <p className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                ACTIVE
              </p>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-neutral-900/70 border border-neutral-800 flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <span className="material-symbols-outlined">memory</span>
            </div>
            <div>
              <p className="font-bold text-white text-sm">Inference Engine</p>
              <p className="text-xs font-mono text-indigo-400 font-bold flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                12ms DELAY
              </p>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-neutral-900/70 border border-neutral-800 flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <span className="material-symbols-outlined">troubleshoot</span>
            </div>
            <div>
              <p className="font-bold text-white text-sm">Explainability</p>
              <p className="text-xs font-mono text-amber-400 font-bold flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                GEN: SHAP
              </p>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-neutral-900/70 border border-neutral-800 flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <span className="material-symbols-outlined">shield_lock</span>
            </div>
            <div>
              <p className="font-bold text-white text-sm">Fraud Defense</p>
              <p className="text-xs font-mono text-rose-400 font-bold flex items-center gap-1 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping" />
                THREAT MODE
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
